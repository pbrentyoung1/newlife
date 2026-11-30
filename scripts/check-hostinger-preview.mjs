import fs from 'node:fs/promises';
import {parse} from 'ultrahtml';
import {querySelector,querySelectorAll} from 'ultrahtml/selector';

const base=new URL(process.argv[2]);
if(base.protocol!=='https:'||!base.hostname.endsWith('.hostingersite.com'))throw new Error('Supply the HTTPS Hostinger preview URL.');
const {origin}=JSON.parse(await fs.readFile('continuity/site.json','utf8'));
const pages=JSON.parse(await fs.readFile('continuity/src/data/pages.json','utf8'));
const checks=[],assets=new Set();
async function request(route,method='GET'){
 const response=await fetch(new URL(route,base),{method,redirect:'manual',signal:AbortSignal.timeout(30000)});
 return {response,body:method==='HEAD'?'':await response.text()};
}
let next=0;
await Promise.all(Array.from({length:4},async()=>{
 while(next<pages.length){const page=pages[next++];try{
  const {response,body}=await request(page.route);const dom=parse(body);
  const canonical=querySelector(dom,'link[rel="canonical"]')?.attributes.href;
  const robots=querySelector(dom,'meta[name="robots"]')?.attributes.content;
  const h1=querySelectorAll(dom,'h1').length;
  for(const n of [...querySelectorAll(dom,'[src]'),...querySelectorAll(dom,'link[rel="stylesheet"]')]){const url=n.attributes.src||n.attributes.href;if(url?.startsWith('/')&&!url.startsWith('//'))assets.add(url);}
  checks.push({route:page.route,status:response.status,canonical,robots,h1,pass:response.status===200&&canonical===origin+page.route&&robots==='noindex,nofollow'&&h1===1});
 }catch(error){checks.push({route:page.route,pass:false,error:error.message});}}
}));
const assetChecks=[];const urls=[...assets];next=0;
await Promise.all(Array.from({length:4},async()=>{
 while(next<urls.length){const route=urls[next++];try{const {response}=await request(route,'HEAD');assetChecks.push({route,status:response.status,type:response.headers.get('content-type'),pass:response.status===200});}catch(error){assetChecks.push({route,pass:false,error:error.message});}}
}));
const extras=[];
for(const route of ['/robots.txt','/sitemap.xml','/continuity-review-missing-page-20261129/','/about/']){
 const {response,body}=await request(route);
 const pass=route==='/robots.txt'?response.status===200&&body.includes('Disallow: /'):
 route==='/sitemap.xml'?response.status===200&&body.includes(origin)&&!body.includes('newlifespring.org'):
 route==='/about/'?response.status===301&&response.headers.get('location')===origin+'/who-we-are/':
 response.status===404&&body.includes('Page not found');
 extras.push({route,status:response.status,location:response.headers.get('location'),pass});
}
const report={base:base.origin,checkedAt:new Date().toISOString(),pages:checks.sort((a,b)=>a.route.localeCompare(b.route)),assets:assetChecks,extras};
await fs.mkdir('../evidence',{recursive:true});await fs.writeFile('../evidence/hostinger-preview-audit.json',JSON.stringify(report,null,2));
const failures=[...checks,...assetChecks,...extras].filter(c=>!c.pass);
console.log(JSON.stringify({pages:checks.length,assets:assetChecks.length,extras,failures},null,2));
if(failures.length)process.exitCode=1;
