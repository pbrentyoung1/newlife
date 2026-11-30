import fs from 'node:fs/promises';import crypto from 'node:crypto';import path from 'node:path';
const root=path.resolve('../capture');const assets=JSON.parse(await fs.readFile(path.join(root,'assets.json'),'utf8'));
const fontUrl='https://fonts.googleapis.com/css?family=Montserrat:100,200,300,regular,500,600,700,800,900%7CRaleway:100,100italic,200,200italic,300,300italic,regular,italic,500,500italic,600,600italic,700,700italic,800,800italic,900,900italic%7CPlay:regular,700&display=swap';
const add=(url,ext)=>{let a=assets.find(a=>a.url===url);if(!a){a={url,file:`assets/${crypto.createHash('sha256').update(url).digest('hex').slice(0,16)}${ext}`,status:'pending'};assets.push(a);}return a;};
const fonts=add(fontUrl,'.css');
for(const a of assets.filter(a=>a.status!==200)){
 if(a.url.includes('storage1.snappages.site/https://'))continue;
 try{const r=await fetch(a.url,{signal:AbortSignal.timeout(20000),headers:{'User-Agent':'Mozilla/5.0'}});if(!r.ok)throw Error('HTTP '+r.status);const b=Buffer.from(await r.arrayBuffer());await fs.writeFile(path.join(root,a.file),b);a.status=200;a.bytes=b.length;a.sha256=crypto.createHash('sha256').update(b).digest('hex');delete a.error;if(a===fonts)for(const m of b.toString().matchAll(/url\((https[^)]+)\)/g))add(m[1],path.extname(new URL(m[1]).pathname)||'.woff2');}catch(e){a.error=e.message;}
}
for(const a of assets.filter(a=>a.status==='pending')){try{const r=await fetch(a.url,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);const b=Buffer.from(await r.arrayBuffer());await fs.writeFile(path.join(root,a.file),b);Object.assign(a,{status:200,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')});}catch(e){a.status='error';a.error=e.message;}}
await fs.writeFile(path.join(root,'assets.json'),JSON.stringify(assets,null,2));
await fs.writeFile('continuity/fonts.json',JSON.stringify({stylesheet:'/legacy/'+fonts.file}));
console.log({assets:assets.length,failed:assets.filter(a=>a.status!==200).map(a=>({url:a.url,error:a.error}))});
