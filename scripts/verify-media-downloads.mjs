import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';

// Read-only verification: never modify, move, or remove downloaded files.
const root=path.resolve(process.argv[2]||'A:/Sermon Recordings/2024');
const output=path.resolve(process.argv[3]||'../media-inventory/verified-2024.json');
const captured=JSON.parse(await fs.readFile('continuity/src/data/media.json','utf8'));
const copies=[];
async function walk(dir){
 for(const entry of await fs.readdir(dir,{withFileTypes:true})){
  const file=path.join(dir,entry.name);
  if(entry.isDirectory())await walk(file);
  else if(entry.name==='item-metadata.json'){
   const metadata=JSON.parse(await fs.readFile(file,'utf8'));
   if(metadata.excluded)continue;
   const assets=[];
   for(const name of ['video.mp4','audio.mp3','artwork.jpg']){
    const asset=path.join(dir,name);
    try{
     const before=await fs.stat(asset),sidecar=JSON.parse(await fs.readFile(asset+'.part.json','utf8'));
     const hash=createHash('sha256');for await(const chunk of createReadStream(asset))hash.update(chunk);
     const sha256=hash.digest('hex'),after=await fs.stat(asset);
     const stable=before.size===after.size&&before.mtimeMs===after.mtimeMs;
     const expectedSizeMatches=sidecar.total_bytes==null||before.size===sidecar.total_bytes;
     const verified=stable&&sidecar.status==='complete'&&expectedSizeMatches&&before.size===sidecar.bytes&&sha256===sidecar.sha256;
     assets.push({name,relativePath:path.relative(root,asset),bytes:before.size,sha256,stable,verified});
    }catch(error){assets.push({name,verified:false,error:error.code||error.message});}
   }
   copies.push({id:metadata.id,shortId:metadata.short_id,title:metadata.title,date:metadata.date,series:metadata.series||null,directory:path.relative(root,dir),assets});
  }
 }
}
await walk(root);
const groups=new Map();for(const copy of copies){const group=groups.get(copy.id)||[];group.push(copy);groups.set(copy.id,group);}
const sermons=[...groups.values()].map(group=>{
 group.sort((a,b)=>a.directory.split(path.sep).length-b.directory.split(path.sep).length);
 const preferred=group[0],existing=captured.find(r=>r.id===preferred.shortId);
 const identical=group.every(copy=>copy.assets.every(a=>a.verified&&preferred.assets.find(b=>b.name===a.name)?.sha256===a.sha256));
 return {...preferred,capturedRoute:existing?.route||null,proposedMediaDirectory:`/recordings/2024/${preferred.shortId}/`,copies:group.map(c=>c.directory),copiesIdentical:identical};
}).sort((a,b)=>a.date.localeCompare(b.date));
const failures=copies.flatMap(c=>c.assets.filter(a=>!a.verified).map(a=>({directory:c.directory,...a})));
const report={root,verifiedAt:new Date().toISOString(),uniqueSermons:sermons.length,downloadCopies:copies.length,uniqueBytes:sermons.reduce((sum,s)=>sum+s.assets.reduce((n,a)=>n+(a.bytes||0),0),0),matchedPages:sermons.filter(s=>s.capturedRoute).length,failures,sermons};
await fs.mkdir(path.dirname(output),{recursive:true});await fs.writeFile(output,JSON.stringify(report,null,2));
console.log(JSON.stringify({output,uniqueSermons:report.uniqueSermons,downloadCopies:report.downloadCopies,uniqueGB:report.uniqueBytes/1e9,matchedPages:report.matchedPages,allCopiesIdentical:sermons.every(s=>s.copiesIdentical),failures:failures.length},null,2));
if(failures.length||sermons.some(s=>!s.copiesIdentical))process.exitCode=1;
