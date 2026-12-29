import http from 'node:http';
globalThis.caches={default:{match:async()=>null,put:async()=>{}}};
const {default:worker}=await import('./worker.mjs');
const port=process.env.PORT||3000;
http.createServer(async(req,res)=>{
 try{
  const url=`http://${req.headers.host||'localhost'}${req.url}`;
  const r=await worker.fetch(new Request(url,{method:req.method,headers:req.headers}),{});
  res.writeHead(r.status,Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
 }catch(e){res.writeHead(500,{'content-type':'text/plain'});res.end(String(e&&e.stack||e))}
}).listen(port,'0.0.0.0',()=>console.log('nov listening',port));
