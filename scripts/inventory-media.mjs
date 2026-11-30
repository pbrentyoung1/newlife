import fs from 'node:fs/promises';import path from 'node:path';
const root=path.resolve(process.argv[2]||'A:/Sermon Recordings');const files=[];
async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())await walk(p);else{const s=await fs.stat(p);files.push({relativePath:path.relative(root,p),bytes:s.size,modified:s.mtime.toISOString(),extension:path.extname(p).toLowerCase(),inProgress:/\.(crdownload|part|tmp)$/i.test(p)});}}}
try{await walk(root);}catch(e){console.error(`Media inventory unavailable: ${e.message}`);process.exit(1);}
await fs.mkdir('../media-inventory',{recursive:true});
await fs.writeFile('../media-inventory/files.json',JSON.stringify({root,capturedAt:new Date().toISOString(),files,totalBytes:files.reduce((a,f)=>a+f.bytes,0)},null,2));
console.log({files:files.length,totalGB:files.reduce((a,f)=>a+f.bytes,0)/1e9,inProgress:files.filter(f=>f.inProgress).length});
