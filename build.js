const fs=require('fs'),{execSync}=require('child_process');
fs.mkdirSync('dist',{recursive:true});
const parts=fs.readdirSync('data4').filter(f=>f.endsWith('.b64')).sort();
const b64=parts.map(f=>fs.readFileSync('data4/'+f,'utf8')).join('');
fs.writeFileSync('/tmp/assets.tgz',Buffer.from(b64,'base64'));
execSync('tar --no-same-owner -xzf /tmp/assets.tgz -C dist');
fs.copyFileSync('index.html','dist/index.html');
console.log('built',parts.length,'chunks');
