const fs = require('node:fs');
fs.mkdirSync('dist', {recursive:true});
for (const f of ['index.html','reparar.html','VERSAO.json','404.html','app.js','security.js','cloud.js','v617-catalog.js','roster-balance.js','box-matrix.js','arena-audio24.js','arena-fx-signatures.js','style.css','manifest.webmanifest','service-worker.js','offline-assets.js','offline.js','offline.css','_headers','_routes.json','assets']) fs.cpSync(f,'dist/'+f,{recursive:true});
