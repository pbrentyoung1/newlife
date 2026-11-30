import fs from 'node:fs/promises';
const mappings=JSON.parse(await fs.readFile('continuity/redirect-map.json','utf8'));
const origin='https://www.newlifespring.org';
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const rules=[];
const seen=new Set();
for(const {from,to,status} of mappings){
 if(seen.has(from)||status!==301||!to.startsWith(origin+'/'))throw new Error(`Invalid mapping: ${from}`);
 seen.add(from);
 const route=new URL(to).pathname;
 await fs.access(`dist-continuity${route}index.html`);
 rules.push(`RewriteRule ^${escape(from.replace(/^\//,'').replace(/\/$/,''))}${from==='/'?'':'/?'}$ ${to} [R=301,L,NE]`);
}
await fs.mkdir('continuity/deployment',{recursive:true});
await fs.writeFile('continuity/deployment/old-domain.htaccess',[
 '# Install ONLY in the document root serving newlifecrc.org and www.newlifecrc.org.',
 '# Both old hostnames need valid TLS. Query strings are retained automatically.',
 'RewriteEngine On',...rules,
 '# Unknown URLs keep their path; the destination returns a real 404 when absent.',
 `RewriteRule ^ ${origin}%{REQUEST_URI} [R=301,L,NE]`,''
].join('\n'));
await fs.writeFile('dist-continuity/.htaccess',[
 'Options -Indexes','ErrorDocument 404 /404.html','RewriteEngine On',
 '# Canonical domain and HTTPS, only for the production hostnames.',
 'RewriteCond %{HTTP_HOST} ^(?:www\\.)?newlifespring\\.org$ [NC]',
 'RewriteCond %{HTTPS} !=on [OR]',
 'RewriteCond %{HTTP_HOST} !^www\\.newlifespring\\.org$ [NC]',
 `RewriteRule ^ ${origin}%{REQUEST_URI} [R=301,L,NE]`,
 ...mappings.filter(m=>new URL(m.to).pathname!==m.from).map(m=>`RewriteRule ^${escape(m.from.slice(1).replace(/\/$/,''))}/?$ ${m.to} [R=301,L,NE]`),''
].join('\n'));
console.log(`Validated ${mappings.length} redirect targets; wrote separate old-domain and destination configurations.`);
