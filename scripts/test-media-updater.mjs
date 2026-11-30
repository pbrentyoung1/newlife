import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {importRows,youtubeId,sheetDate} from './import-sermon-sheet.mjs';
const files=['continuity/integrations.json','continuity/additional-sermons.json'];
const saved=await Promise.all(files.map(async f=>{try{return await fs.readFile(f);}catch(e){if(e.code==='ENOENT')return null;throw e;}}));
const dirs=(await fs.readdir('Media Updates/Backups')).sort();
const rows=JSON.parse((await fs.readFile(`Media Updates/Backups/${dirs.at(-1)}/rows.json`,'utf8')).replace(/^\uFEFF/,''));
try{
 assert.equal(youtubeId('https://youtu.be/ZT8mUERsq5Q?t=3'),'ZT8mUERsq5Q');
 assert.equal(youtubeId('https://www.youtube.com/live/LMVcJWU3Ync'),'LMVcJWU3Ync');
 assert.throws(()=>youtubeId('https://youtube.com.evil.test/watch?v=ZT8mUERsq5Q'));
 assert.throws(()=>sheetDate('2026-02-30'));
 assert.equal(sheetDate('46355'),'2026-11-29');
 const current=await importRows(rows,{dryRun:true});assert.equal(current.length,30);
 await assert.rejects(importRows([...rows,{row:201,values:rows.find(r=>r.row===5).values}],{dryRun:true}),/Duplicate/);
 const bad=structuredClone(rows);bad.find(r=>r.row===5).values[3]='missing-artwork.png';
 await assert.rejects(importRows(bad,{dryRun:true}),/Artwork file not found/);
 const before=JSON.parse(await fs.readFile('continuity/src/data/media.json'));
 const newRows=[...rows,{row:201,values:['2026-12-06','Updater test only','https://youtu.be/ZT8mUERsq5Q','','','Yes','']}];
 await importRows(newRows);
 const run=spawnSync(process.execPath,['scripts/prepare-continuity.mjs'],{encoding:'utf8'});assert.equal(run.status,0,run.stderr);
 const after=JSON.parse(await fs.readFile('continuity/src/data/media.json'));
 assert.equal(after.length,31);assert.equal(after[0].id,'sermon-2026-12-06');
 for(const prior of before)assert.equal(after.find(m=>m.id===prior.id).route,prior.route);
 const pages=JSON.parse(await fs.readFile('continuity/src/data/pages.json'));
 const added=pages.find(p=>p.route==='/media/sermon-2026-12-06/sermon/');
 assert(added.html.includes('youtube-nocookie.com/embed/ZT8mUERsq5Q'));
 assert(added.html.includes('Dec 6, 2026'));assert(!added.html.includes('Nov 29, 2026'));
 assert(pages.find(p=>p.route==='/').html.includes('Updater test only'));
 assert(pages.find(p=>p.route==='/most-recent-sermon/').html.includes('Updater test only'));
 assert((await fs.readFile('continuity/public/sitemap.xml','utf8')).includes(added.route));
 await importRows(newRows);assert.equal(JSON.parse(await fs.readFile('continuity/additional-sermons.json')).filter(r=>r.id==='sermon-2026-12-06').length,1);
 const localRows=structuredClone(newRows);const localRow=localRows.find(r=>r.row===201);localRow.values[2]='';localRow.values[4]='/recordings/2026/test/video.mp4';
 await importRows(localRows);
 const localRun=spawnSync(process.execPath,['scripts/prepare-continuity.mjs'],{encoding:'utf8'});assert.equal(localRun.status,0,localRun.stderr);
 const localPages=JSON.parse(await fs.readFile('continuity/src/data/pages.json'));
 const localPage=localPages.find(p=>p.route===added.route);
 assert(localPage.html.includes('src="/recordings/2026/test/video.mp4"'));
 assert(localPage.html.includes('href="/recordings/2026/test/video.mp4"'));
 assert(!localPage.html.includes('youtube-nocookie.com/embed/'));
 console.log('PASS: validation, new pages, latest/home/archive ordering, stable URLs, and repeat imports.');
}finally{
 for(let i=0;i<files.length;i++){if(saved[i])await fs.writeFile(files[i],saved[i]);else await fs.rm(files[i],{force:true});}
 const restored=spawnSync(process.execPath,['scripts/prepare-continuity.mjs'],{encoding:'utf8'});if(restored.status!==0)throw new Error(restored.stderr);
}
