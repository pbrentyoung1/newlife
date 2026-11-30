import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
const root = path.resolve('../capture');
await fs.mkdir(path.join(root,'pages'),{recursive:true});
await fs.mkdir(path.join(root,'assets'),{recursive:true});
const origin='https://www.newlifecrc.org';
const pages=[], assets=new Map(), queue=['/','/sitemap.xml','/robots.txt'];
const seen=new Set();
const decode=s=>s.replaceAll('&amp;','&').replaceAll('\\/','/');
function asset(raw,base){
 try {const u=new URL(decode(raw),base); if(!['http:','https:'].includes(u.protocol))return;
 const ext=path.extname(u.pathname); if(!/\.(?:jpe?g|png|webp|gif|svg|css|woff2?|ttf|eot|pdf|ico)$/i.test(ext))return;
 if(!assets.has(u.href))assets.set(u.href,{url:u.href,file:`assets/${crypto.createHash('sha256').update(u.href).digest('hex').slice(0,16)}${ext}`,status:'pending'});
 }catch{}
}
function scan(text,base){
 for(const m of text.matchAll(/(?:src|href|poster)=["']([^"']+)["']/gi))asset(m[1],base);
 for(const m of text.matchAll(/url\(\s*["']?([^\s)'"<>]+)["']?\s*\)/gi))asset(m[1],base);
 for(const m of text.matchAll(/data-background=["']([^"']+)["']/gi))try{const bg=JSON.parse(decodeURIComponent(m[1].replaceAll('+',' ')));if(bg.src)asset(bg.src,base);}catch{}
 for(const m of text.matchAll(/data-source=["']([^"']+)["']/gi))asset('https://storage1.snappages.site/'+m[1],base);
}
async function get(url){const res=await fetch(url,{signal:AbortSignal.timeout(30000)}); if(!res.ok)throw Error(`HTTP ${res.status}`);return res;}
while(queue.length && seen.size<350){
 const route=queue.shift();if(seen.has(route))continue;seen.add(route);
 try{const url=origin+route;const html=await(await get(url)).text();const file=`pages/${route==='/'?'home':route.replace(/^\//,'').replaceAll('/','__')}.html`;await fs.writeFile(path.join(root,file),html);
 pages.push({route,url,file,status:200});scan(html,url);
 for(const m of html.matchAll(/(?:href=["']([^"']+)["']|<loc>([^<]+)<\/loc>)/gi))try{const u=new URL(decode(m[1]||m[2]),url);if(u.hostname.replace(/^www\./,'')==='newlifecrc.org'&&!path.extname(u.pathname)&&!u.search)queue.push(u.pathname.replace(/\/$/,'')||'/');}catch{}
 console.log('Captured',route);
 }catch(e){pages.push({route,status:'error',error:e.message});console.log('FAILED',route,e.message);}
 await fs.writeFile(path.join(root,'pages.json'),JSON.stringify(pages,null,2));
}
let processed=new Set();
for(let pass=0;pass<4;pass++){
 const todo=[...assets.values()].filter(x=>!processed.has(x.url));if(!todo.length)break;
 let cursor=0;
 await Promise.all(Array.from({length:6},async()=>{while(cursor<todo.length){const a=todo[cursor++];processed.add(a.url);try{const bytes=Buffer.from(await(await get(a.url)).arrayBuffer());await fs.writeFile(path.join(root,a.file),bytes);a.status=200;a.bytes=bytes.length;a.sha256=crypto.createHash('sha256').update(bytes).digest('hex');if(a.file.endsWith('.css'))scan(bytes.toString(),a.url);}catch(e){a.status='error';a.error=e.message;}}}));
 await fs.writeFile(path.join(root,'assets.json'),JSON.stringify([...assets.values()],null,2));
 console.log('Assets captured',processed.size);
}
console.log(JSON.stringify({pages:pages.length,assets:assets.size,failedAssets:[...assets.values()].filter(a=>a.status!==200).length}));
