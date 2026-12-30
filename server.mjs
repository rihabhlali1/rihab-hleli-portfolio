import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const root = resolve("dist");
const types = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml",".webp":"image/webp"};
createServer(async (req,res) => {
  try {
    const path = resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname === "/" ? "/index.html" : new URL(req.url,"http://localhost").pathname));
    if (path !== root && !path.startsWith(root + sep)) {res.writeHead(403);return res.end("Forbidden");}
    const data=await readFile(path); res.writeHead(200,{"Content-Type":types[extname(path)] ?? "application/octet-stream","X-Content-Type-Options":"nosniff"});res.end(data);
  } catch {res.writeHead(404);res.end("Not found");}
}).listen(4173,"127.0.0.1",()=>console.log("Portfolio: http://localhost:4173"));
