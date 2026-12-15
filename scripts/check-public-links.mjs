import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const failures=[],checked=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){if(entry.name===".git"||entry.name==="node_modules")continue;const full=path.join(dir,entry.name);if(entry.isDirectory())walk(full);else if(full.endsWith(".html"))checked.push(full)}}
function attrs(html,name){return [...html.matchAll(new RegExp(name+"\\\\s*=\\\\s*[\\"']([^\\"']+)[\\"']","gi"))].map(m=>m[1].trim())}
function ids(html){return new Set([...html.matchAll(/\\bid\\s*=\\s*["']([^"']+)["']/gi)].map(m=>m[1]))}
function checkTarget(from,raw){
 if(!raw||/^(?:[a-z][a-z0-9+.-]*:|\\/\\/)/i.test(raw))return;
 const clean=raw.split("?")[0],hash=raw.includes("#")?decodeURIComponent(raw.slice(raw.indexOf("#")+1)):"";
 const pathname=clean.split("#")[0];
 let target=pathname.startsWith("/")?path.resolve(ROOT,"."+pathname):path.resolve(path.dirname(from),decodeURIComponent(pathname||"."));
 if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,"index.html");
 if(!fs.existsSync(target)){failures.push(path.relative(ROOT,from)+" -> missing "+raw);return}
 if(hash&&target.endsWith(".html")){
  const content=fs.readFileSync(target,"utf8");
  if(!ids(content).has(hash))failures.push(path.relative(ROOT,from)+" -> missing fragment #"+hash+" in "+path.relative(ROOT,target));
 }
}
walk(ROOT);
for(const file of checked){
 const html=fs.readFileSync(file,"utf8");
 for(const attr of ["href","src","poster","data-manifest"])for(const link of attrs(html,attr))checkTarget(file,link);
}
const manifestPath=path.join(ROOT,"data/mesh-manifest.json");
if(fs.existsSync(manifestPath)){
 const manifest=JSON.parse(fs.readFileSync(manifestPath,"utf8")),nodes=new Map(manifest.nodes.map(n=>[n.id,n]));
 for(const node of manifest.nodes)for(const edge of node.edges||[])if(!nodes.has(edge))failures.push("mesh node "+node.id+" -> missing edge "+edge);
 for(const node of manifest.nodes)if(node.url){try{new URL(node.url)}catch{failures.push("mesh node "+node.id+" has invalid URL "+node.url)}}
}
if(failures.length){console.error("PUBLIC LINK AUDIT FAILED");for(const f of failures)console.error(" - "+f);process.exitCode=1}
else console.log("PUBLIC LINK AUDIT PASSED · "+checked.length+" HTML pages · internal paths, fragments and mesh edges verified.");
