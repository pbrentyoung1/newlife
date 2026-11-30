import {spawnSync} from 'node:child_process';
const args=process.argv.includes('--preview')?['preview','--config','continuity.config.mjs','--host','127.0.0.1']:['build','--config','continuity.config.mjs'];
const result=spawnSync(process.execPath,['node_modules/astro/bin/astro.mjs',...args],{stdio:'inherit',env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'}});process.exit(result.status??1);
