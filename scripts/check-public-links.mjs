import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const failures=[],pages=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){if(entry.name===".git"||entry.name==="node_modules")continue;const full=path.join(dir,entry.name);if(entry.isDirectory())walk(full);else if(full.endsWith(".html"))pages.push(full)}}
function attrs(html,name){const pattern=name+"\\s*=\\s*(['\\\"])(.*?)\\1";return [...html.matchAll(new RegExp(pattern,"gi"))].map(m=>m[2].trim())}
function ids(html){return new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m=>m[1]))}
function checkTarget(from,raw){
 if(!raw||/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw))return;
 const pathname=raw.split(/[?#]/)[0],hash=raw.includes("#")?decodeURIComponent(raw.slice(raw.indexOf("#")+1)):"";
 let target=pathname?path.resolve(path.dirname(from),decodeURIComponent(pathname)):from;
 if(pathname.startsWith("/"))target=path.resolve(ROOT,"."+pathname);
 if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,"index.html");
 if(!fs.existsSync(target)){failures.push(path.relative(ROOT,from)+" -> missing "+raw);return}
 if(hash&&target.endsWith(".html")){
  const content=fs.readFileSync(target,"utf8");
  if(!ids(content).has(hash))failures.push(path.relative(ROOT,from)+" -> missing fragment #"+hash+" in "+path.relative(ROOT,target));
 }
}
walk(ROOT);
for(const file of pages){
 const html=fs.readFileSync(file,"utf8");
 for(const attr of ["href","src","poster","data-manifest"])for(const link of attrs(html,attr))checkTarget(file,link);
 for(const m of html.matchAll(/\bfrom\s+["']([^"']+)["']/g))checkTarget(file,m[1]);
}
const manifestPath=path.join(ROOT,"data/mesh-manifest.json");
if(fs.existsSync(manifestPath)){
 const manifest=JSON.parse(fs.readFileSync(manifestPath,"utf8")),nodes=new Map(manifest.nodes.map(n=>[n.id,n]));
 for(const node of manifest.nodes)for(const edge of node.edges||[])if(!nodes.has(edge))failures.push("mesh node "+node.id+" -> missing edge "+edge);
 for(const node of manifest.nodes)if(node.url){try{new URL(node.url)}catch{failures.push("mesh node "+node.id+" has invalid URL "+node.url)}}
}
if(failures.length){console.error("PUBLIC LINK AUDIT FAILED");for(const f of failures)console.error(" - "+f);process.exitCode=1}
else console.log("PUBLIC LINK AUDIT PASSED · "+pages.length+" HTML pages · internal paths, fragments and mesh edges verified.");
