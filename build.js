const fs = require('fs');
const path = require('path');

const files = ['index.html','style.css','script.js','manifest.json','service-worker.js','icon.svg'];
const src = path.resolve(__dirname);
const destDir = path.resolve(__dirname,'www');

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir);

files.forEach((f)=>{
  const s = path.join(src,f);
  const d = path.join(destDir,f);
  if (fs.existsSync(s)){
    fs.copyFileSync(s,d);
    console.log('copied',f);
  } else {
    console.warn('missing',f);
  }
});

// copy README too
const readme = path.join(src,'README.md');
if (fs.existsSync(readme)) fs.copyFileSync(readme, path.join(destDir,'README.md'));

console.log('www build complete');
