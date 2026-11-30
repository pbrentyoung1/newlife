import fs from 'node:fs/promises';import path from 'node:path';
import {parse} from 'ultrahtml';import {querySelectorAll,querySelector} from 'ultrahtml/selector';
const root=path.resolve('dist-continuity');const errors=[];let checked=0;
const {origin}=JSON.parse(await fs.readFile('continuity/site.json','utf8'));
async function exists(p){try{await fs.access(p);return true;}catch{return false;}}
async function inspect(file){const html=await fs.readFile(file,'utf8');const dom=parse(html);checked++;
 if(querySelectorAll(dom,'h1').length!==1)errors.push({file,issue:'Expected one h1',count:querySelectorAll(dom,'h1').length});
 for(const n of querySelectorAll(dom,'[href],[src]')){
  const raw=n.attributes.src||n.attributes.href;if(!raw||raw.startsWith('#')||/^(mailto|tel|data):/.test(raw))continue;
  if(/^https?:/.test(raw)){if(/(?:snappages|subsplash)/.test(raw))errors.push({file,issue:'Legacy dependency',url:raw});continue;}
  const base='https://local/'+path.relative(root,path.dirname(file)).replaceAll('\\','/')+'/';const u=new URL(raw,base);let target=path.join(root,decodeURIComponent(u.pathname));if(!path.extname(target))target=path.join(target,'index.html');
  if(raw.startsWith('/recordings/'))continue; // Uploaded separately; updater verifies these against the host before packaging.
  if(!await exists(target))errors.push({file:path.relative(root,file),issue:'Missing local target',url:raw});
 }
 if(file!==path.join(root,'404.html')){const canonical=querySelector(dom,'link[rel="canonical"]')?.attributes.href;const route='/'+path.relative(root,file).replaceAll('\\','/').replace(/index\.html$/,'');if(canonical!==origin+route)errors.push({file,issue:'Invalid canonical',canonical,expected:origin+route});}
 for(const frame of querySelectorAll(dom,'iframe')){
  if(!/^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}$/.test(frame.attributes.src||'')||!frame.attributes.title)errors.push({file,issue:'Unexpected or inaccessible iframe'});
 }
 if(/<form\b|onload=|onclick=/i.test(html))errors.push({file,issue:'Unexpected legacy interaction'});
}
async function walk(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())await walk(p);else if(p.endsWith('.html'))await inspect(p);}}
await walk(root);
for(const name of ['.htaccess','robots.txt','sitemap.xml']){const value=await fs.readFile(path.join(root,name),'utf8');if(value.includes('newlifespring.org'))errors.push({file:name,issue:'Future domain leaked into continuity deployment'});}
const report={checked,errors};await fs.writeFile('continuity/audit.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(errors.length)process.exitCode=1;
