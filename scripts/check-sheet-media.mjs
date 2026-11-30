import fs from 'node:fs/promises';
const rows=JSON.parse((await fs.readFile(process.argv[2],'utf8')).replace(/^\uFEFF/,''));
const base=(await fs.readFile('Media Updates/hosting-url.txt','utf8')).trim();
if(!/^https:\/\/[a-z0-9.-]+\/?$/i.test(base))throw new Error('Invalid hosting URL in hosting-url.txt');
for(const r of rows.filter(r=>r.row>4&&r.values[4]&&!r.values[2])){
 const url=new URL(r.values[4],base);
 const response=await fetch(url,{headers:{Range:'bytes=0-0'},signal:AbortSignal.timeout(20000)});
 await response.body?.cancel();
 if(response.status!==206||!response.headers.get('content-type')?.startsWith('video/mp4'))throw new Error(`Row ${r.row}: MP4 must be uploaded and support seeking: ${url}`);
}
console.log('Hosted media checks passed (YouTube playback must be checked in your browser).');
