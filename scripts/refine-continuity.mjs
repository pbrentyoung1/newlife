import {parse,renderSync} from 'ultrahtml';
import {querySelector as one,querySelectorAll as all} from 'ultrahtml/selector';
const text=n=>n?.type===2?n.value:(n?.children||[]).map(text).join(' ');
const clean=s=>s.replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fragment=s=>parse(s).children;
const replace=(n,s)=>Object.assign(n,fragment(s)[0]);
const inner=n=>(n?.children||[]).map(renderSync).join('');
const action=(url,label)=>`<a class="continuity-action" href="${esc(url)}">${label}</a>`;
const messageTitle=r=>r.title.replace(/^WATCH LIVE[-–:]?\s*/i,'');
const sections=main=>main.children.filter(n=>n.type===1&&n.name==='section');
const menu=[['About us',[['Who we are','/who-we-are/'],['Our leaders','/our-leaders/'],['Our team','/our-team/'],['Our partners','/our-partners/']]],['Connect',[['Events','/events/'],['Small groups','/small-groups/'],['Children','/children/'],['Youth','/youth/'],['Women','/women/'],['Preschool','/preschool/'],['Contact','/contact/']]],['Next steps',[['Church membership','/church-membership/'],['Discipleship','/discipleship/'],['Wondering about God?','/wondering-about-god/'],['Volunteer','/volunteer-signup/'],['Prayer requests','/prayer-request/']]],['Media',[['Latest message','/most-recent-sermon/'],['Message archive','/message-archive/'],['Watch live','/live-streaming/']]]];

export function refine({main,wrapper,route,media,config,player}){
 const header=one(wrapper,'.continuity-header');const logo='/branding/new-life-dark.png';
 replace(header,`<header class="continuity-header"><a href="/" class="continuity-logo" aria-label="New Life Church home"><img src="${logo}" alt="New Life Church" width="100" height="100"></a><button class="continuity-menu" aria-expanded="false" aria-controls="legacy-nav">Menu</button><div id="legacy-nav"><nav id="sp-nav-links" aria-label="Main navigation"><ul><li><a href="/" ${route==='/'?'aria-current="page"':''}>Home</a></li>${menu.map(([label,items])=>`<li><details><summary>${label}</summary><ul>${items.map(([label,url])=>`<li><a href="${url}" ${url===route?'aria-current="page"':''}>${label}</a></li>`).join('')}</ul></details></li>`).join('')}<li><a href="/give/">Give</a></li><li><a href="/i-m-new/">I'm new</a></li></ul></nav></div></header>`);
 let footer=one(wrapper,'#sp-footer');
 if(!footer){footer=fragment('<footer id="sp-footer"></footer>')[0];wrapper.children.push(footer);}
 if(footer)replace(footer,`<footer id="sp-footer" class="continuity-footer"><div class="footer-grid"><div><a href="/" aria-label="New Life Church home"><img src="${logo}" alt="New Life Church" width="100" height="100"></a><p>Ordinary people serving an extraordinary God, making and multiplying disciples.</p>${action(route==='/i-m-new/'?'#visit-question':'/i-m-new/',route==='/i-m-new/'?'Have a question before you visit?':'Plan your visit')}</div><div><h2>Visit us</h2><p>Sunday worship · 10 a.m.</p><address>2050 FM 2920 Road<br>Spring, TX 77388</address><p><a href="https://www.google.com/maps/search/?api=1&query=2050+FM+2920+Spring+TX+77388">Get directions</a></p></div><div><h2>Contact</h2><p><a href="tel:+12813535935">(281) 353-5935</a><br><a href="mailto:office@newlifecrc.org">office@newlifecrc.org</a></p><p>Office: Tuesday–Friday<br>9 a.m.–2 p.m.</p><p>Mailing address:<br>PO Box 1448<br>Spring, TX 77383-1448</p></div><div><h2>Stay connected</h2><ul><li><a href="${config.churchCenter}">Church Center</a></li><li><a href="${config.calendar}">Church calendar</a></li><li><a href="https://www.facebook.com/newlifecrc">Facebook</a></li><li><a href="${config.live}">YouTube</a></li></ul></div></div></footer>`);
 main.attributes.class=`reviewed-page page-${route.split('/').filter(Boolean).join('-')||'home'}`;

 // Use one version of duplicated source sections on every screen size.
 const s=sections(main);
 if(route==='/who-we-are/'){
  main.children=main.children.filter(n=>n!==s[0]&&n!==s[2]);
  s[1].attributes.class=s[1].attributes.class.replace(/sp-hide-\w+/g,'');
 }
 if(route==='/small-groups/'){
  main.children=main.children.filter(n=>n!==s[1]);
  for(const n of [s[0],s[2]])n.attributes.class=n.attributes.class.replace(/sp-hide-\w+/g,'');
 }
 if(route==='/our-leaders/'){
  // Retain the source desktop roster pending the owner's factual review.
  main.children=main.children.filter(n=>n!==s[1]);s[0].attributes.class=s[0].attributes.class.replace(/sp-hide-\w+/g,'');
 }
 for(const n of all(main,'[style]'))n.attributes.style=n.attributes.style.replace(/(?:^|;)(?:color|font(?:-[\w-]+)?|line-height|letter-spacing|text-shadow)\s*:[^;]*/gi,'');
 for(const n of all(main,'h2,h3,h4'))if(clean(text(n)).length>145){n.name='div';n.attributes.class='continuity-prose';}
 for(const n of all(main,'.sp-section')){
  let dark=/sp-scheme-(0|3|6)\b/.test(n.attributes.class);
  const slide=one(n,'.sp-section-slide');const bg=slide?.attributes.style||'';
  const color=bg.match(/background-color:([^;]+)/)?.[1]?.trim();
  if(color&&color!=='transparent'&&color!=='undefined'){
   if(/#fff|255,\s*255,\s*255|#ecf0f1|#bdc3c7/i.test(color))dark=false;
   if(/#000|#111|0,\s*0,\s*0/.test(color))dark=true;
  }
  const photo=/background-image:.*url\('\/legacy/.test(bg);
  n.attributes.class+=photo?' continuity-photo':dark?' continuity-dark':' continuity-light';
  if(slide&&photo)slide.attributes.class+=' continuity-photo-background';
 }
 // Correct copy errors without changing ministry or theological content.
 const corrections=[['Joins us this Sunday!','Join us this Sunday!'],['2050 FM 290','2050 FM 2920'],['five step to becoming','five steps to becoming'],['The walked with him','They walked with him'],['simply mean student','simply means student'],['Faithewalking','Faithwalking'],['BIble Reading','Bible Reading'],['Fill out the form below to get started.','Use the contact option below to get started.'],['in the bible','in the Bible'],['planting new churches. and','planting new churches, and']];
 function correct(n){if(n.type===2){for(const [from,to]of corrections)n.value=n.value.replaceAll(from,to);}else for(const c of n.children||[])correct(c);}correct(main);
 for(const row of all(main,'.sp-row')){
  const cols=row.children.filter(n=>n.type===1&&n.attributes.class?.includes('sp-col'));
  if(cols.length>1&&cols.every(n=>one(n,'img')&&clean(text(n)).length<100))row.attributes.class+=' review-image-row';
 }
 for(const icon of all(main,'i'))icon.attributes['aria-hidden']='true';
 for(const n of all(main,'a')){
  const href=n.attributes.href||'';
  if(href.startsWith('tel:'))n.attributes.href='tel:'+href.slice(4).replace(/[^+\d]/g,'');
  if(href.startsWith('mailto:')&&href.endsWith('?subject='))n.attributes.href=href.slice(0,-9);
  if(n.attributes.target==='_blank')n.attributes.rel='noopener noreferrer';
 }

 function cards(items){return `<div class="review-cards">${items.map(r=>`<article class="message-card"><a href="${r.route}" class="message-image" aria-label="${esc(messageTitle(r))}${r.date?' — '+esc(r.date):''}">${r.poster?`<img src="${r.poster}" alt="" loading="lazy">`:'<span class="recording-art">New Life<br><small>Sunday worship</small></span>'}</a><div><h3><a href="${r.route}">${esc(messageTitle(r))}</a></h3>${r.date?`<p class="message-date">${esc(r.date)}</p>`:''}</div></article>`).join('')}</div>`;}
 const pageHeader=(heading,intro='')=>`<header class="review-page-header"><h1>${heading}</h1>${intro?`<p>${intro}</p>`:''}</header>`;
 const contactPanel=one(main,'.continuity-panel');
 if(route==='/who-we-are/'){
  const history=sections(main).find(n=>text(n).includes('Our Story'));
  if(history){
   const blocks=all(history,'.sp-block');const eras=[];let era=null;const heritage=[];let inHeritage=false;
   for(const b of blocks){const value=clean(text(b));if(!value||b.attributes['data-type']==='image')continue;
    if(value.startsWith('New Life in a Larger Story'))inHeritage=true;
    if(inHeritage){if(['text','heading'].includes(b.attributes['data-type']))heritage.push(inner(one(b,'.sp-block-content')));continue;}
    if(/^\d{4}\s*\|/.test(value)){era={title:value.replace(/^2023/,'2003'),parts:[]};eras.push(era);}
    else if(era&&one(b,'ul'))era.parts.push(renderSync(one(b,'ul')));
   }
   const photos=all(history,'img').map(n=>n.attributes.src);
   replace(history,`<section class="review-section review-history"><h2>Our story</h2><div class="history-photos">${photos.map(src=>`<img src="${src}" alt="" loading="lazy">`).join('')}</div>${eras.sort((a,b)=>a.title.localeCompare(b.title)).map(e=>`<article><h3>${e.title}</h3>${e.parts.join('')}</article>`).join('')}<div class="history-heritage">${heritage.join('')}</div></section>`);
  }
 }
 if(route==='/our-leaders/'){
  const roster=all(main,'.sp-row').find(n=>clean(text(n)).startsWith('Scott Schreiber'));
  if(roster){const members=[];let portrait=null,current=null;
   for(const b of all(roster,'.sp-block')){const type=b.attributes['data-type'],value=clean(text(b));
    if(type==='image'){portrait=one(b,'img')?.attributes.src;current=null;}
    else if(type==='heading'&&value){current={name:value,image:portrait,role:''};members.push(current);portrait=null;}
    else if(current&&type==='text'&&value)current.role=value;
   }
   replace(roster,`<div class="council-grid">${members.map(p=>`<article>${p.image?`<img src="${p.image}" alt="${esc(p.name)}" loading="lazy">`:''}<h3>${p.name}</h3><p>${p.role}</p></article>`).join('')}</div>`);
  }
 }
 if(route==='/preschool/'&&contactPanel)replace(contactPanel,`<div class="continuity-panel"><h2>Visit our school</h2><p>Contact New Life Community Christian School to schedule a tour.</p>${action('mailto:preschool@newlifecrc.org','Email the school')}<p><a href="tel:+12812887744">(281) 288-7744</a></p></div>`);
 const signup={
  '/connect-card/':['Connect with New Life',"Welcome to our church! We’re glad you’re here. Our team would love to serve you and help you get connected."],
  '/volunteer-signup/':['Volunteer','Volunteers are a vital part of our church community. God has given each of us unique gifts and abilities, and there are many different ways to serve. Contact us about the ministry you’d like to serve with.'],
  '/small-groups-less-than-20-groups/':['Join a small group','Small groups help people grow in their faith and build community. Contact us to find a group that’s right for you. We’d love to have you join us!'],
  '/small-groups-20-groups/':['Join a small group','Small groups help people grow in their faith and build community. Contact us to find a group that’s right for you. We’d love to have you join us!'],
  '/prayer-request/':['Prayer requests','We would be honored to pray for you or someone you know. Our team prays for the prayer requests we receive on a regular basis.'],
  '/bible-reading-group-signup/':['Bible reading groups','Reading groups meet once a week during the reading plan to offer encouragement, discuss what they’re reading, and provide accountability. Contact us to find a group that’s right for you.'],
  '/event-signup/':['Event registration','See the church calendar for current events and registration details.']
 }[route];
 if(signup)main.children=fragment(`${pageHeader(signup[0])}<section class="review-section review-recording"><p>${signup[1]}</p>${route==='/event-signup/'?action(config.calendar,'View church calendar'):action(config.forms[route.replace(/\/$/,'')]||'mailto:office@newlifecrc.org',config.forms[route.replace(/\/$/,'')]?'Open form':'Contact the office')}${route.includes('small-groups')?`<p><a href="/small-groups/">Explore small groups</a></p>`:''}</section>`);
 if(route==='/contact/')main.children=fragment(`${pageHeader('Contact us','We’d love to hear from you.')}<section class="review-section review-contact-grid"><article><h2>New Life Church</h2><p><a href="tel:+12813535935">(281) 353-5935</a><br><a href="mailto:office@newlifecrc.org">office@newlifecrc.org</a></p><h3>Office hours</h3><p>Tuesday–Friday, 9 a.m.–2 p.m.</p><h3>Visit us</h3><address>2050 FM 2920 Road<br>Spring, TX 77388</address>${action('https://www.google.com/maps/search/?api=1&query=2050+FM+2920+Spring+TX+77388','Get directions')}<h3>Mailing address</h3><address>PO Box 1448<br>Spring, TX 77383-1448</address></article><article><h2>New Life Community Christian School</h2><p><a href="tel:+12812887744">(281) 288-7744</a><br><a href="mailto:preschool@newlifecrc.org">preschool@newlifecrc.org</a></p><p>2050 FM 2920 Road<br>Spring, TX 77388</p>${action('/preschool/','About the preschool')}<p><a href="https://www.newlifeccs.org">Visit the school website</a></p></article></section>${contactPanel?`<section class="review-section">${renderSync(contactPanel)}</section>`:''}`);
 if(route==='/i-m-new/'){
  const form=config.forms['/i-m-new'];main.children=fragment(`${pageHeader('Welcome. You belong here.','Come as you are. There’s a place for you at New Life.')}<section class="review-section review-contact-grid"><div><h2>Plan your visit</h2><p>Sunday worship at 10 a.m.</p><address>2050 FM 2920 Road<br>Spring, TX 77388</address>${action('https://www.google.com/maps/search/?api=1&query=2050+FM+2920+Spring+TX+77388','Get directions')}<p><a href="#visit-question">Have a question before you visit?</a></p></div><div class="review-faq"><h2>What to expect</h2><h3>What is a service like?</h3><p>Join us for biblical teaching, community, and uplifting praise and worship music.</p><h3>Is children’s ministry available?</h3><p>Yes. Our children’s ministry helps kids know Jesus and grow in faith through fun, interactive experiences.</p><p><a href="/children/">Learn about children’s ministry</a></p><h3>Exploring faith?</h3><p><a href="/what-does-it-mean-to-be-a-christian/">What does it mean to be a Christian?</a></p></div></section><section id="visit-question" class="review-section review-connected"><h2>Have a question before you visit?</h2><p>Thinking about visiting New Life? Let us know, and we’ll help you know what to expect.</p>${action(form ? form+'?open-in-church-center-modal=true' : 'mailto:office@newlifecrc.org',form?'Contact New Life':'Email the office')}</section>`);
 }
 if(route==='/give/')main.children=fragment(`${pageHeader('Giving','“For where your treasure is, there your heart will be also.” — Matthew 6:21')}<section class="review-section review-recording"><h2>Why we give</h2><p>God is generous, and he calls us to be generous too. What we do with what God has given us shows where our hearts are and helps proclaim the gospel. We want to glorify God in every area of our lives, including our finances.</p></section><section class="review-section review-giving-grid"><article><h2>Give online</h2><p>Support the ministry of New Life through Church Center.</p>${action(config.giving,'Give online')}</article><article><h2>Give in person</h2><p>Join us for Sunday worship at 10 a.m.</p>${action('/i-m-new/','Plan your visit')}</article><article><h2>Mail a check</h2><address>New Life Church<br>PO Box 1448<br>Spring, TX 77383-1448</address></article></section><section class="review-section review-connected"><h2>Questions about giving?</h2>${action('mailto:office@newlifecrc.org','Contact the office')}</section>`);
 if(route==='/'){
  const photos=['9b0c5b2543ae3ebd.jpg','5d4e631402bfef24.jpg','c074beb644b02b20.jpg','022d1ad344fab4b1.jpg'];
  main.children=fragment(`<section class="review-home-hero"><div><h1>You belong here</h1><p>Join us for Sunday worship at 10 a.m.<br>2050 FM 2920 Road · Spring, Texas</p><div class="review-actions">${action('/i-m-new/','Plan a visit')}${action('/contact/','Contact us')}</div></div></section><section class="review-section review-mission"><p class="eyebrow">Our mission</p><h2>To help people know Jesus as<br>Friend, Savior, and Lord.</h2>${action('/who-we-are/','Get to know New Life')}</section><section class="review-section review-muted"><div class="review-section-heading"><div><p class="eyebrow">Messages</p><h2>Worship with us</h2></div>${action(config.live,'Watch live on YouTube')}</div>${cards(media.slice(0,3))}<p class="review-link"><a href="/message-archive/">Browse the message archive</a></p></section><section class="review-section review-visit"><div><p class="eyebrow">There’s a place for you</p><h2>Come as you are.</h2><p>Sunday worship at 10 a.m.<br>2050 FM 2920 Road, Spring, TX 77388</p>${action('https://www.google.com/maps/search/?api=1&query=2050+FM+2920+Spring+TX+77388','Get directions')}</div><div class="review-photo-grid">${photos.map(src=>`<img src="/legacy/assets/${src}" alt="New Life church community" loading="lazy">`).join('')}</div></section><section class="review-section review-connected"><h2>Life together, all week long.</h2><p>Find upcoming events and stay connected with our church community.</p><div class="review-actions">${action(config.calendar,'Church calendar')}${action(config.churchCenter,'Open Church Center')}</div></section>`);
 }
 if(route==='/our-team/'){
  const blocks=all(main,'.sp-block');const profiles=[];let current=null,pendingImage=null;
  for(const block of blocks){const type=block.attributes['data-type'];const value=clean(text(block));
   if(type==='image'){pendingImage=one(block,'img')?.attributes.src;current=null;}
   else if(type==='heading'&&pendingImage&&value.length<50){current={name:value,image:pendingImage,parts:[]};profiles.push(current);pendingImage=null;}
   else if(current&&['heading','text'].includes(type)&&value)current.parts.push(inner(one(block,'.sp-block-content')));
   else if(current&&type==='button')current.contact=one(block,'a')?.attributes.href;
  }
  const director = profiles.findIndex(profile => profile.name === 'Marisa Cedano');
  if (director !== -1) {
   profiles.splice(director, 1);
   profiles.splice(2, 0, {
    name: 'Kourtney Phillips',
    image: '/branding/kourtney-phillips-v4.webp',
    parts: ["Children's Director", "<p>Kourtney joined the New Life staff in fall 2026. She leads Children’s Ministry, where kids can get to know Jesus, ask questions, and grow in faith together. If you’re planning your first Sunday with us or wondering what to expect, Kourtney would love to hear from you.</p>"],
    contact: 'mailto:kourtney.phillips@newlifecrc.org',
   });
  }
  profiles.splice(2, 0, {
   name: "Brent Young",
   image: "/branding/brent-young.webp",
   parts: ["Creative &amp; Communications Director", "<p>Brent brings more than 20 years of experience in design, communications, and creative leadership to New Life. He tells the church’s story through words, images, and video, helping people get to know New Life before they walk through the doors.</p>"],
   contact: "mailto:brent.young@newlifecrc.org",
  });
  const cards = profiles.map(p => {
   const image = p.image
    ? `<img src="${p.image}" alt="${esc(p.name)}" loading="lazy">`
    : `<img src="/branding/image-coming-soon.png" alt="Image coming soon" loading="lazy">`;
   const bio = p.parts.length > 1 ? `<div class="profile-bio">${p.parts.slice(1).join('')}</div>` : '';
   const contact = p.contact ? action(p.contact, 'Contact ' + p.name.split(' ')[0]) : '';
   return `<article class="profile-card">${image}<div><h2>${p.name}</h2><div class="profile-role">${p.parts[0] || ''}</div>${bio}${contact}</div></article>`;
  }).join('');
  main.children=fragment(`${pageHeader('Our team','Meet the pastors and staff serving New Life.')}<section class="review-section profile-grid">${cards}</section>`);
 }
 if(route==='/message-archive/')main.children=fragment(`${pageHeader('Message archive','Messages and worship services from New Life Church.')}<section class="review-section">${cards(media)}</section>`);
 if(route.startsWith('/media/series/')){
  const seriesHeadings=all(main,'h1,h2,h3');const title=clean(text(seriesHeadings[0])),subtitle=clean(text(seriesHeadings[1])),poster=one(main,'img')?.attributes.src;
  const routes=new Set(all(main,'.continuity-media-links a').map(a=>a.attributes.href).filter(route=>!media.some(r=>r.route===route&&r.standalone)));
  main.children=fragment(`${pageHeader(esc(title),esc(subtitle))}<section class="review-section">${poster?`<img class="series-poster" src="${poster}" alt="" loading="lazy">`:''}${cards(media.filter(r=>routes.has(r.route)))}<p class="review-link"><a href="/message-archive/">Browse all messages</a></p></section>`);
 }
 if(route.startsWith('/media/')&&!route.startsWith('/media/series/')){
  const r=media.find(r=>r.route===route);if(r){const original=one(main,'.continuity-player')||one(main,'.continuity-panel');const paragraphs=r.customSermon?'':all(main,'[data-type="text"]').filter(n=>!one(n,'.sp-media-subtitle')).map(n=>renderSync(n)).join('');main.children=fragment(`${pageHeader(esc(messageTitle(r)),r.date?esc(r.date):'')}<section class="review-section review-recording">${original?renderSync(original):player(r.id)}${paragraphs}<p><a href="/message-archive/">Browse all messages</a></p></section>`);}
 }
 if(route==='/most-recent-sermon/'){
  const r=media[0];main.children=fragment(`${pageHeader('Latest message',esc(messageTitle(r)))}<section class="review-section review-recording"><p>${esc(r.date||'')}</p>${player(r.id)}<p><a href="${r.route}">Message details</a> · <a href="/message-archive/">All messages</a></p></section>`);
 }
 if(route==='/live-streaming/')main.children=fragment(`${pageHeader('Watch live','Sunday worship at 10 a.m. Central Time.')}<section class="review-section review-recording"><h2>Join us for worship</h2><p>Watch New Life Spring’s Sunday service on YouTube.</p>${action(config.live,'Watch on YouTube')}<p><a href="/message-archive/">Looking for a past service? Browse the archive.</a></p></section>`);
 if(route==='/events/')main.children=fragment(`${pageHeader('Upcoming events','Find opportunities to worship, grow, and connect.')}<section class="review-section review-recording"><h2>Church calendar</h2><p>See current events and details in Church Center.</p>${action(config.calendar,'View church calendar')}<h2>Stay connected</h2><p>Open Church Center for church announcements and community updates.</p>${action(config.churchCenter,'Open Church Center')}</section>`);
 if(route==='/youth-2/'||route==='/students/')main.children=fragment(`${pageHeader('Youth ministry','A place to connect and grow in faith.')}<section class="review-section review-recording"><p>Find information about New Life’s youth community, gatherings, and upcoming events.</p>${action('/youth/','Explore youth ministry')}${action(config.calendar,'Upcoming events')}</section>`);
 if(route==='/event-signup/')for(const n of all(main,'[data-type="text"]'))if(/\[EVENT NAME\]/.test(text(n)))n.children=fragment('<p>See the church calendar for current events and registration details.</p>');
 for(const n of all(main,'h1,h2,h3')){
  if(/^(Less than 20 groups|20\+ groups)$/.test(clean(text(n))))n.children=[];
  if(clean(text(n))==='Five things you need to know to become a Christian:')n.children=fragment('Becoming a Christian');
 }
 // Contact office hours were confirmed by the owner; school hours remain separate.
 if(route==='/contact/'){
  const blocks=all(main,'[data-type="text"]');for(const block of blocks){if(text(block).includes('(281) 353-5935')){const html=renderSync(block).replace('Open Monday - Friday','Open Tuesday - Friday').replace('9 a.m. - 3 p.m.','9 a.m. - 2 p.m.');replace(block,html);}}
 }
 for(const n of all(main,'h2,h3,h4')){
  const value=clean(text(n));
  if(!value){n.name='span';n.children=[];}
  else if(/^(We believe |We model |Our church planters are |We.d love |Academic Hours:|Address:)/.test(value)){n.name='div';n.attributes.class='continuity-prose';}
 }
 for(const n of all(main,'.sp-block-content')){
  if(route==='/church-membership/'&&text(n).includes('For a New Life Membership Brochure'))n.children=fragment(inner(n).replace(/For a New Life Membership Brochure please\s*<a([^>]*)>.*?<\/a>/i,'Read our <a$1>membership brochure (PDF)</a>'));
 }
 if(route==='/our-denomination/'){
  for(const n of all(main,'.sp-block-content'))if(text(n).includes('For all of these blessings'))n.children=fragment(inner(n).replace(/For all of these blessings[^<]*ministry shares\.<br><br>/,''));
 }
 const finalCorrections=[['Would like to know more','Would you like to know more'],['loved accepted by God','loved and accepted by God'],['have seen see the elimination','have seen the elimination'],['supported by resourced by','supported and resourced by'],['Vida Neuva','Vida Nueva'],['Pastor Krisha','Pastor Krishna'],['provide pastoral care and exercise admonition and discipline.','and provide pastoral care.'],['Children Ministry','Children’s Ministry']];
 function finalCopy(n){if(n.type===2){for(const [from,to]of finalCorrections)n.value=n.value.replaceAll(from,to);}else for(const c of n.children||[])finalCopy(c);}finalCopy(main);
 return {cards};
}
