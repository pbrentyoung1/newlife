import fs from 'node:fs/promises';
import path from 'node:path';
export function youtubeId(value) {
 if(!value)return undefined;
 let url;try{url=new URL(value);}catch{throw new Error('Paste a full YouTube link.');}
 if(url.protocol!=='https:')throw new Error('YouTube links must start with https://');
 const host=url.hostname.replace(/^www\./,'');
 const id=host==='youtu.be'?url.pathname.slice(1):['youtube.com','m.youtube.com'].includes(host)?(url.pathname==='/watch'?url.searchParams.get('v'):url.pathname.match(/^\/(?:live|embed)\/([^/]+)$/)?.[1]):null;
 if(!/^[\w-]{11}$/.test(id||''))throw new Error('Use a link to one YouTube video, not a channel or playlist.');
 return id;
}
export function sheetDate(value){
 if(/^\d{4}-\d{2}-\d{2}T/.test(value))value=value.slice(0,10);
 if(/^\d+(?:\.\d+)?$/.test(value))value=new Date(Date.UTC(1899,11,30)+Math.floor(Number(value))*86400000).toISOString().slice(0,10);
 const us=value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(us)value=`${us[3]}-${us[1].padStart(2,'0')}-${us[2].padStart(2,'0')}`;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||Number.isNaN(Date.parse(value))||new Date(value).toISOString().slice(0,10)!==value)throw new Error('Use a real date such as 2026-12-06.');
 return value;
}
export async function importRows(rows,{dryRun=false}={}){
 const config=JSON.parse(await fs.readFile('continuity/integrations.json','utf8'));
 const existing=JSON.parse(await fs.readFile('continuity/src/data/media.json','utf8'));
 let additional=[];try{additional=JSON.parse(await fs.readFile('continuity/additional-sermons.json','utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
 const header=rows.find(r=>r.row===4)?.values;
 if(JSON.stringify(header)!==JSON.stringify(['Date','Title','YouTube link','Artwork','Hosted MP4','Standalone','ID (keep unchanged)']))throw new Error('Keep the seven column headings in row 4 unchanged.');
 const seen=new Set(),updates=[],errors=[];
 for(const row of rows.filter(r=>r.row>4)){
  const [dateRaw,title,yt,art,src,standalone,idRaw]=row.values.map(v=>String(v??'').trim());
  if(row.values.every(v=>!String(v??'').trim()))continue;
  try{
   const iso=sheetDate(dateRaw);if(!title)throw new Error('Enter a sermon title.');
   const id=idRaw||`sermon-${iso}`;
   if(!/^[a-zA-Z0-9_-]+$/.test(id))throw new Error('ID may contain only letters, numbers, hyphens and underscores.');
   if(seen.has(id))throw new Error('Duplicate sermon ID. Use one row per sermon.');seen.add(id);
   if(!['yes','no',''].includes(standalone.toLowerCase()))throw new Error('Standalone must be Yes or No.');
   const prior=existing.find(r=>r.id===id);
   if(idRaw&&!prior&&!additional.some(r=>r.id===id))throw new Error('Unknown ID. Leave ID blank for a new sermon; keep existing IDs unchanged.');
   const video=youtubeId(yt);
   if(src&&!/^\/recordings\/[A-Za-z0-9_./-]+\.mp4$/.test(src))throw new Error('Hosted MP4 must be /recordings/year/folder/video.mp4.');
   if(src?.split('/').includes('..'))throw new Error('Hosted path cannot include ..');
   if(!prior&&!video&&!src)throw new Error('New sermons need a YouTube link or hosted MP4 path.');
   let poster=prior?.poster||null,copy;
   if(art){
    if(art.startsWith('/')){
     if(!/^\/(?:legacy\/assets|sermon-artwork)\/[\w.-]+\.(?:jpg|jpeg|png|webp)$/i.test(art))throw new Error('Use an artwork filename from the Artwork folder.');
     await fs.access('continuity/public'+art);poster=art;
    }else{
     if(!/^[\w .-]+\.(?:jpg|jpeg|png|webp)$/i.test(art)||art.includes('..'))throw new Error('Artwork must be a JPG, PNG or WebP filename, without folders.');
     copy=path.join('Media Updates/Artwork',art);await fs.access(copy);
     poster='/sermon-artwork/'+id+path.extname(art).toLowerCase();
    }
   }
   const date=new Date(iso+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
   updates.push({id,copy,entry:{...config.media[id],title,date,poster,standalone:standalone.toLowerCase()==='yes'||(!prior&&!standalone),youtubeId:video,src:src||undefined},newRecord:!prior&&!additional.some(r=>r.id===id)});
  }catch(e){errors.push(`Row ${row.row}: ${e.code==='ENOENT'?'Artwork file not found. Check its filename and Artwork folder.':e.message}`);}
 }
 // Missing rows never delete published pages, but catch accidental removal before updates.
 for(const r of existing)if(!seen.has(r.id))errors.push(`Missing existing sermon ${r.id}. Restore its row; deleting rows does not delete sermons.`);
 if(errors.length)throw new Error(errors.join('\n'));
 if(dryRun)return updates;
 for(const u of updates){
  if(u.copy){await fs.mkdir('continuity/public/sermon-artwork',{recursive:true});await fs.copyFile(u.copy,'continuity/public'+u.entry.poster);}
  config.media[u.id]=u.entry;
  if(u.newRecord)additional.push({id:u.id,route:`/media/${u.id}/sermon/`});
 }
 await fs.writeFile('continuity/integrations.json',JSON.stringify(config,null,2)+'\n');
 await fs.writeFile('continuity/additional-sermons.json',JSON.stringify(additional,null,2)+'\n');
 return updates;
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(import.meta.filename)){
 try{const rows=JSON.parse((await fs.readFile(process.argv[2],'utf8')).replace(/^\uFEFF/,''));const updates=await importRows(rows,{dryRun:process.argv.includes('--check')});console.log(`Validated ${updates.length} sermons.`);}catch(e){console.error(e.message);process.exitCode=1;}
}
