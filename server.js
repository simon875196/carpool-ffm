const http=require("http"),fs=require("fs"),path=require("path");
const file=path.join(__dirname,"index.html");
http.createServer((req,res)=>{
  res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});
  res.end(fs.readFileSync(file,"utf8"));
}).listen(5173,()=>console.log("Carpool Ffm laeuft auf http://localhost:5173"));
