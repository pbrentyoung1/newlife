import fs from 'node:fs/promises';
import path from 'node:path';
import { parse, renderSync } from 'ultrahtml';
import { querySelector, querySelectorAll } from 'ultrahtml/selector';
import { refine } from './refine-continuity.mjs';
const {origin}=JSON.parse(await fs.readFile('continuity/site.json','utf8'));

const capture=path.resolve('continuity/source-capture');
const publicDir=path.resolve('continuity/public');
const pages=JSON.parse(await fs.readFile(path.join(capture,'pages.json'),'utf8'));
const assets=JSON.parse(await fs.readFile(path.join(capture,'assets.json'),'utf8'));
const config=JSON.parse(await fs.readFile('continuity/integrations.json','utf8'));
let additional=[];
try{additional=JSON.parse(await fs.readFile('continuity/additional-sermons.json','utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
const sermonTemplate=pages.find(p=>p.route.startsWith('/media/')&&!p.route.startsWith('/media/series/')&&p.status===200);
for(const sermon of additional)pages.push({...sermonTemplate,route:sermon.route,customSermon:true});
const manifest=new Map(assets.map(a=>[a.url,a]));
const failures=[],forms=[],records=[];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text=n=>n?.type===2?n.value:(n?.children||[]).map(text).join('');
const fragment=s=>parse(s).children;
const normalize=p=>p==='/'?'/':p.replace(/\/$/,'')+'/';
function local(raw,base='https://www.newlifecrc.org/'){
 if(raw?.startsWith('/legacy/'))return raw;
 try{const u=new URL(raw.replaceAll('&amp;','&'),base);const a=manifest.get(u.href);return a?.status===200?'/legacy/'+a.file:null;}catch{return null;}
}
function styleUrls(s,base){return s.replace(/url\(\s*["']?([^\s)'"<>]+)["']?\s*\)/gi,(_,u)=>`url('${local(u,base)||'data:,'}')`);}
await fs.mkdir(path.join(publicDir,'legacy/assets'),{recursive:true});
for(const a of assets.filter(a=>a.status===200)){
 const dest=path.join(publicDir,'legacy',a.file);
 if(a.file.endsWith('.css')){
  let css=await fs.readFile(path.join(capture,a.file),'utf8');
  css=styleUrls(css,a.url).replace(/@import\s+["'][^"']+["'];?/gi,'');
  await fs.writeFile(dest,css);
 }else await fs.copyFile(path.join(capture,a.file),dest);
}
function panel(title,body,href,label='Learn more'){
 return `<div class="continuity-panel"><h2>${esc(title)}</h2><p>${body}</p>${href?`<a class="continuity-action" href="${esc(href)}">${esc(label)}</a>`:''}</div>`;
}
const mediaRecords=[];
for(const p of pages.filter(p=>p.status===200&&p.route.startsWith('/media/')&&!p.route.startsWith('/media/series/'))){
 const ast=parse(await fs.readFile(path.join(capture,p.file),'utf8'));
 const main=querySelector(ast,'#sp-content');
 const title=text(querySelector(main,'h1'))||text(querySelector(ast,'title')).split(' | ')[0]||p.route.split('/').at(-1).replaceAll('-',' ');
 const id=p.route.split('/')[2];
 const image=querySelector(ast,'meta[property="og:image"]')?.attributes.content;
 const date=text(main).match(/(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4}/)?.[0]||null;
 mediaRecords.push({id,title,route:normalize(p.route),date,poster:local(image||''),...(p.customSermon?{customSermon:true}:{}),...(config.media[id]||{})});
}
mediaRecords.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
function player(id){
 const record=mediaRecords.find(r=>r.id===id);
 const entry=config.media[id];
 if(entry?.youtubeId){
  if(!/^[A-Za-z0-9_-]{11}$/.test(entry.youtubeId))throw new Error(`Invalid YouTube video ID for ${id}`);
  return `<div class="continuity-player"><iframe src="https://www.youtube-nocookie.com/embed/${entry.youtubeId}" title="${esc(record?.title||'Sermon recording')} — ${esc(record?.date||'New Life Church')}" width="960" height="540" style="display:block;width:100%;height:auto;aspect-ratio:16/9;border:0" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><p><a href="https://www.youtube.com/watch?v=${entry.youtubeId}">Watch on YouTube</a></p></div>`;
 }
 if(entry?.src)return `<div class="continuity-player"><video controls playsinline preload="metadata" ${record?.poster?`poster="${esc(record.poster)}"`:''}><source src="${esc(entry.src)}" type="video/mp4">${entry.captions?`<track kind="captions" src="${esc(entry.captions)}" srclang="en" label="English">`:''}<p><a href="${esc(entry.src)}">Download recording</a></p></video></div>`;
 failures.push({kind:'media',id,reason:'Downloaded file has not yet been mapped and hosted'});
 return panel('Sermon recording','This recording is being restored to our archive. Please contact the church office for help.','mailto:office@newlifecrc.org','Contact the office');
}
function archive(){return `<div class="continuity-catalog">${mediaRecords.map(r=>`<article>${r.poster?`<a href="${r.route}"><img src="${r.poster}" loading="lazy" alt=""></a>`:''}<h3><a href="${r.route}">${esc(r.title)}</a></h3>${r.date?`<p>${esc(r.date)}</p>`:''}</article>`).join('')}</div>`;}
for(const p of pages.filter(p=>p.status===200&&!p.route.includes('.'))){
 const raw=await fs.readFile(path.join(capture,p.file),'utf8');
 const ast=parse(raw);
 const title=text(querySelector(ast,'title'));
 const wrapper=querySelector(ast,'#sp-wrapper'); if(!wrapper)continue;
 const originalStyles=querySelectorAll(ast,'link[rel="stylesheet"]').map(n=>local(n.attributes.href,p.url)).filter(Boolean);
 const formNodes=querySelectorAll(wrapper,'[data-type="form"], [data-type="subsplash_form"]');
 for(const n of formNodes)forms.push({route:p.route,type:n.attributes['data-type'],labels:querySelectorAll(n,'label').map(text),fields:querySelectorAll(n,'input,textarea,select').map(f=>({name:f.attributes.name,type:f.attributes.type||f.name,placeholder:f.attributes.placeholder,required:'required'in f.attributes}))});
 function replace(n,html){const f=fragment(html)[0];Object.assign(n,f);}
 function visit(n){
  if(n.type===3)return null;
  if(n.type!==1)return n;
  const a=n.attributes;
  if(n.name==='iframe')return Object.values(config.media).some(entry=>entry.youtubeId&&a.src===`https://www.youtube-nocookie.com/embed/${entry.youtubeId}`)?n:null;
  if(['script','noscript','object','embed'].includes(n.name))return null;
  if(a.id==='sp-footer-extra')return null;
  const type=a['data-type'];
  if(type==='subsplash_media'){
   const holder=querySelector(n,'[data-source]');let id=holder?.attributes['data-source'];
   if(p.customSermon)id=p.route.split('/')[2];
   else if(id==='*'||!id)id=mediaRecords[0]?.id;
   replace(n,p.route==='/live-streaming'?panel('Watch live','Join us Sundays at 10:00 a.m. Central Time.',config.live,'Watch on YouTube'):player(id));
  }else if(type==='subsplash_promo'){
   replace(n,panel('Stay connected','Find our church community on Church Center.',config.churchCenter,'Open Church Center'));
  }else if(type==='calendar'){
   replace(n,panel('Church calendar',config.calendar?'See upcoming events and opportunities to connect.':'Please contact the church office for upcoming events.',config.calendar||'mailto:office@newlifecrc.org',config.calendar?'View calendar':'Contact the office'));
   if(!config.calendar)failures.push({kind:'calendar',route:p.route});
  }else if(type==='subsplash_giving'){
   replace(n,panel('Give online',config.giving?'Support the ministry of New Life.':'For current giving options, please contact the church office.',config.giving||'mailto:office@newlifecrc.org',config.giving?'Give online':'Ask about giving'));
   if(!config.giving)failures.push({kind:'giving',route:p.route});
  }else if(type==='form'||type==='subsplash_form'){
   const url=config.forms[p.route];
   replace(n,panel('Connect with us',url?'Complete our form in Planning Center.':'We would love to hear from you. Contact our church office while our new forms are being prepared.',url||'mailto:office@newlifecrc.org',url?'Open form':'Email the office'));
   if(!url)failures.push({kind:'form',route:p.route});
  }else if(type==='map'){
   replace(n,panel('Visit New Life','2050 FM 2920 Road, Spring, TX 77388. Sunday worship at 10:00 a.m.','https://www.google.com/maps/search/?api=1&query=2050+FM+2920+Spring+TX+77388','Get directions'));
  }
  const attrs=n.attributes;
  if(attrs.class)attrs.class=attrs.class.replace(/\bsp-animate\b/g,'');
  for(const k of Object.keys(attrs))if(/^on/i.test(k))delete attrs[k];
  if(attrs['data-background']){
   try{const bg=JSON.parse(decodeURIComponent(attrs['data-background'].replaceAll('+',' ')));const url=local(bg.src||'');
    attrs.style=(attrs.style||'')+`;background-color:${attrs['data-background-color']||'transparent'};${url?`background-image:${bg.tint?`linear-gradient(${bg.tint},${bg.tint}),`:''}url('${url}');background-size:${bg.size||'cover'};background-position:${bg.position||'center'};background-repeat:no-repeat;`:''}`;
   }catch{}delete attrs['data-background'];
  }
  if(attrs.style)attrs.style=styleUrls(attrs.style,p.url).replaceAll('@color2','#27ae60');
  if(attrs['data-background-color']&&attrs['data-background-color']!=='undefined')attrs.style=(attrs.style||'')+`;background-color:${attrs['data-background-color']}`;
  if(n.name==='img'){
   const original=attrs.src;const src=local(original||'',p.url);if(!src){failures.push({kind:'image',route:p.route,url:original});return null;}
   attrs.src=src;attrs.loading='lazy';attrs.decoding='async';delete attrs.srcset;
   if(attrs.alt===undefined)attrs.alt='';
  }
  if(n.name==='a'&&attrs.href){
   try{const u=new URL(attrs.href.replaceAll('&amp;','&'),p.url);
    if(u.hostname.replace(/^www\./,'')==='newlifecrc.org')attrs.href=u.pathname.startsWith('/recordings/')?u.pathname+u.search+u.hash:local(u.href)||normalize(u.pathname)+u.search+u.hash;
    else if(/subsplash|snappages/.test(u.hostname)){attrs.href='/contact/';delete attrs.target;}
    if(attrs.href==='https://office@newlifecrc.org')attrs.href='mailto:office@newlifecrc.org';
   }catch{}
   if(attrs.target==='_blank')attrs.rel='noopener noreferrer';
  }
  if(n.name==='form')return null;
  if(type==='text'||type==='heading'){
   if(/Type your new text here\.|Lorem ipsum dolor sit amet/.test(text(n)))return null;
   if(text(n).includes('Never miss a thing! Download our church app'))n.children=fragment('<p>Stay connected with New Life through Church Center.</p>');
  }
  n.children=(n.children||[]).map(visit).filter(Boolean);
  return n;
 }
 visit(wrapper);
 const header=querySelector(wrapper,'#sp-header');
 const logo=querySelector(header,'#sp-logo img')?.attributes.src;
 const nav=querySelector(header,'#sp-nav-links');
 let navHtml=renderSync(nav);
 navHtml=navHtml.replaceAll('href="/about/"','href="/who-we-are/"').replaceAll('href="/connect/"','href="/contact/"').replaceAll('href="/next-step/"','href="/church-membership/"').replaceAll('href="/media-3/"','href="/message-archive/"');
 replace(header,`<header class="continuity-header"><a href="/" class="continuity-logo" aria-label="New Life Church home"><img src="${logo}" alt="New Life Church" width="130" height="130"></a><button class="continuity-menu" aria-expanded="false" aria-controls="legacy-nav">Menu</button><div id="legacy-nav">${navHtml}</div></header>`);
 const main=querySelector(wrapper,'#sp-content');
 if(p.route==='/'){
  // One responsive hero replaces the platform's duplicate desktop/mobile blocks.
  const sections=main.children.filter(n=>n.type===1&&n.attributes.class?.split(/\s+/).includes('sp-section'));
  const hero=sections[0],mobile=sections[1];
  if(hero&&mobile&&text(mobile).includes('You belong here')){
   hero.attributes.class=hero.attributes.class.replace('sp-hide-mobile','');
   main.children=main.children.filter(n=>n!==mobile);
  }
 }
 if(p.route==='/message-archive')main.children=fragment(`<section class="continuity-archive"><h1>Message archive</h1><p>Messages and worship services from New Life Church.</p>${archive()}</section>`);
 // Original carousel behavior depended on the retiring platform. Preserve its links as a grid.
 for(const n of querySelectorAll(wrapper,'[data-type="media_library"]')){
  const links=querySelectorAll(n,'a').filter(a=>a.attributes.href?.startsWith('/media/'));
  const unique=[...new Map(links.map(a=>[a.attributes.href,a])).values()];
  if(unique.length)replace(n,`<div class="continuity-media-links">${unique.map(a=>renderSync(a)).join('')}</div>`);
 }
 for(const n of querySelectorAll(wrapper,'[data-source]'))delete n.attributes['data-source'];
 refine({main,wrapper,route:normalize(p.route),media:mediaRecords,config,player});
 let headings=querySelectorAll(main,'h1');
 const responsiveHeadings=querySelectorAll(main,'[class]').filter(n=>/sp-hide-(mobile|tablet|desktop)/.test(n.attributes.class)).flatMap(n=>querySelectorAll(n,'h1'));
 if(headings[0]&&responsiveHeadings.includes(headings[0])){
  const label=text(headings[0]);
  for(const heading of headings)heading.name='h2';
  main.children.unshift(...fragment(`<h1 class="continuity-sr-only">${esc(label)}</h1>`));
  headings=querySelectorAll(main,'h1');
 }
 if(!headings.length)main.children.unshift(...fragment(`<h1 class="continuity-page-title">${esc(title.split(' - ').slice(1).join(' - ')||title)}</h1>`));
 for(const h of headings.slice(1))h.name='h2';
 if(p.route==='/')main.attributes.class+=' continuity-home';
 const html=renderSync(wrapper);
 const reviewTitle=title.replace('Chruch Planters','Church Planters').replace('Small Groups (Less than 20 groups)','Join a small group').replace('Small Groups (20+ groups)','Join a small group').replace('Youth 2','Youth ministry').replace(/^WATCH LIVE[-–:]?\s*/i,'');
 const titleOverride=config.media[p.route.split('/')[2]]?.title;
 records.push({route:normalize(p.route),title:titleOverride?`${titleOverride} | New Life Church | Spring, TX`:reviewTitle,styles:[...new Set(originalStyles)],html});
}
const aliases={'/about/':'/who-we-are/','/connect/':'/contact/','/next-step/':'/church-membership/','/media-3/':'/message-archive/'};
await fs.mkdir('continuity/src/data',{recursive:true});
await fs.writeFile('continuity/src/data/pages.json',JSON.stringify(records));
await fs.writeFile('continuity/src/data/media.json',JSON.stringify(mediaRecords,null,2));
await fs.writeFile('continuity/form-inventory.json',JSON.stringify(forms,null,2));
await fs.writeFile('continuity/readiness.json',JSON.stringify({generatedAt:new Date().toISOString(),pageCount:records.length,mediaCount:mediaRecords.length,issues:failures},null,2));
await fs.writeFile('continuity/redirect-map.json',JSON.stringify([...records.map(p=>({from:p.route,to:origin+p.route,status:301})),...Object.entries(aliases).map(([from,to])=>({from,to:origin+to,status:301}))],null,2));
await fs.writeFile(path.join(publicDir,'robots.txt'),config.launchApproved?'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n');
await fs.writeFile(path.join(publicDir,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${records.map(p=>`<url><loc>${origin}${esc(p.route)}</loc></url>`).join('')}</urlset>`);
console.log(JSON.stringify({pages:records.length,media:mediaRecords.length,forms:forms.length,issues:failures.length}));
