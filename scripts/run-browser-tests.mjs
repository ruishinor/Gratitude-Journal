import { spawn } from 'node:child_process';
import { once } from 'node:events';
const server = spawn(process.execPath,['preview-server.mjs'],{env:{...process.env,PORT:'4173'},stdio:['ignore','pipe','inherit']});
try {
    await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(new Error('Preview did not start')),10000);
        server.once('error',error=>{clearTimeout(timer);reject(error);});
        server.once('exit',code=>{clearTimeout(timer);reject(new Error('Preview exited: '+code));});
        server.stdout.on('data',chunk=>{if(String(chunk).includes('Preview server running')){clearTimeout(timer);resolve();}});
    });
    const child=spawn(process.execPath,['verify-site.mjs','http://127.0.0.1:4173/'],{stdio:'inherit'});
    const [code]=await once(child,'exit');
    if(code!==0)process.exitCode=1;
} finally {server.kill();}
