import fs from 'node:fs/promises';
const mappings=JSON.parse(await fs.readFile('continuity/redirect-map.json','utf8'));
const {origin}=JSON.parse(await fs.readFile('continuity/site.json','utf8'));
if(origin!=='https://www.newlifecrc.org')throw new Error('Continuity hosting must remain on www.newlifecrc.org until the domain migration is approved.');
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const seen=new Set();
for(const {from,to,status} of mappings){
 if(seen.has(from)||status!==301||new URL(to).origin!==origin)throw new Error(`Invalid mapping: ${from}`);
 seen.add(from);
 await fs.access(`dist-continuity${new URL(to).pathname}index.html`);
}
const aliases=mappings.filter(m=>new URL(m.to).pathname!==m.from);
const rules=[
 '# Continuity site ONLY: newlifecrc.org. No cross-domain migration redirects.',
 'Options -Indexes','ErrorDocument 404 /404.html','RewriteEngine On',
 '# Normalize HTTP/apex to HTTPS/www; leave preview hostnames alone.',
 'RewriteCond %{HTTP_HOST} ^(?:www\\.)?newlifecrc\\.org$ [NC]',
 'RewriteCond %{HTTPS} !=on [OR]',
 'RewriteCond %{HTTP_HOST} !^www\\.newlifecrc\\.org$ [NC]',
 `RewriteRule ^ ${origin}%{REQUEST_URI} [R=301,L,NE]`,
 ...aliases.map(m=>`RewriteRule ^${escape(m.from.slice(1).replace(/\/$/,''))}/?$ ${m.to} [R=301,L,NE]`),
 '# Existing page paths are served normally. Unknown paths return the real 404.', ''
].join('\n');
await fs.mkdir('continuity/deployment',{recursive:true});
await fs.writeFile('continuity/deployment/newlifecrc.htaccess',rules);
await fs.writeFile('dist-continuity/.htaccess',rules);
console.log(`Validated ${mappings.length} page mappings; generated ${aliases.length} same-domain aliases and HTTPS/www rules.`);
