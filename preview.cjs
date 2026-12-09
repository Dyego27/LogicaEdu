const {createServer} = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'assets');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.wav':'audio/wav','.ttf':'font/ttf'};
createServer((req,res)=>{
  const name = req.url === '/' ? 'index.html' : req.url.slice(1);
  if(!/^[a-z0-9_.-]+$/i.test(name)){res.writeHead(404);res.end();return;}
  fs.readFile(path.join(root,name),(err,bytes)=>{
    if(err){res.writeHead(404);res.end();return;}
    res.writeHead(200,{'Content-Type':types[path.extname(name)]||'application/octet-stream'});
    res.end(bytes);
  });
}).listen(8765,'127.0.0.1',()=>process.stdout.write('ready'));
