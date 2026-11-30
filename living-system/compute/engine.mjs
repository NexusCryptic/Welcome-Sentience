/**
 * AE.GAIA.KOOPMAN.CATALAN.GRAPH — finite-work computation core
 * ES module; no third-party runtime dependencies.
 * Affine traversal is a reproducible complete permutation, not a secure PRP.
 */
export const ENGINE_VERSION = "1.0.0";
export const CATALAN_C3 = Object.freeze([
 {id:"C3-01",root:{key:1,left:null,right:{key:2,left:null,right:{key:3,left:null,right:null}}}},
 {id:"C3-02",root:{key:1,left:null,right:{key:3,left:{key:2,left:null,right:null},right:null}}},
 {id:"C3-03",root:{key:2,left:{key:1,left:null,right:null},right:{key:3,left:null,right:null}}},
 {id:"C3-04",root:{key:3,left:{key:1,left:null,right:{key:2,left:null,right:null}},right:null}},
 {id:"C3-05",root:{key:3,left:{key:2,left:{key:1,left:null,right:null},right:null},right:null}}
]);
export const KOOPMAN_EVIDENCE = Object.freeze({
 source:"GAIA_KOOPMAN_PROOF_MANIFEST_v1.json",windows:3,
 highFidelity:{rank:65,meanTestRMSE:0.03653884033333333,meanPersistenceRMSE:0.144816501,windowsBeatingPersistence:3},
 compressed:{rank:15,meanTestRMSE:0.2737938326666667,meanPersistenceRMSE:0.144816501,windowsBeatingPersistence:0},
 modelStatus:"EVIDENCE_ONLY",scope:"supplied analytic Fourier dataset; not mining telemetry"
});
const MASK64=(1n<<64n)-1n, mod=(x,m)=>((x%m)+m)%m;
export function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a;}
export function rotl64(x,n){x&=MASK64;const k=BigInt(n)%64n;return ((x<<k)|(x>>(64n-k)))&MASK64;}
export function rotr64(x,n){x&=MASK64;const k=BigInt(n)%64n;return ((x>>k)|(x<<(64n-k)))&MASK64;}
function state4(s){if(!Array.isArray(s)||s.length!==4)throw new TypeError("ARX state must contain four 64-bit words.");return s.map(x=>BigInt(x)&MASK64);}
export function arxRound256(input){
 let [a,b,c,d]=state4(input);
 const a1=rotl64((a+b)&MASK64,7)^c;
 const d1=rotl64((d+c)&MASK64,12)^a1;
 const b1=(b+a1)&MASK64;
 const c1=rotl64((c+b1)&MASK64,7)^d1;
 return [b1,c1,d1,a1];
}
export function arxRound256Inverse(input){
 const [b1,c1,d1,a1]=state4(input);
 const c0=(rotr64(c1^d1,7)-b1)&MASK64;
 const b0=(b1-a1)&MASK64;
 const d0=(rotr64(d1^a1,12)-c0)&MASK64;
 const a0=(rotr64(a1^c0,7)-b0)&MASK64;
 return [a0,b0,c0,d0];
}
export function arxForward256(state,rounds=1){
 if(!Number.isInteger(rounds)||rounds<0||rounds>100000)throw new RangeError("Invalid ARX round count.");
 let s=state4(state);for(let i=0;i<rounds;i++)s=arxRound256(s);return s;
}
export function arxReverse256(state,rounds=1){
 if(!Number.isInteger(rounds)||rounds<0||rounds>100000)throw new RangeError("Invalid ARX round count.");
 let s=state4(state);for(let i=0;i<rounds;i++)s=arxRound256Inverse(s);return s;
}
export function formatARXState(s){return state4(s).map(x=>x.toString(16).padStart(16,"0")).join("");}
export function inorder(t,out=[]){if(!t)return out;inorder(t.left,out);out.push(t.key);inorder(t.right,out);return out;}
export function serializeTree(t){return t?"("+serializeTree(t.left)+String(t.key)+serializeTree(t.right)+")":".";}
export function dyckEncoding(t){return t?"("+dyckEncoding(t.left)+")"+dyckEncoding(t.right):"";}
function oneRotationNeighbors(t){
 const out=[];
 if(t.left){const l=t.left;out.push({key:l.key,left:l.left,right:{key:t.key,left:l.right,right:t.right}});}
 if(t.right){const r=t.right;out.push({key:r.key,left:{key:t.key,left:t.left,right:r.left},right:r.right});}
 if(t.left)for(const child of oneRotationNeighbors(t.left))out.push({...t,left:child});
 if(t.right)for(const child of oneRotationNeighbors(t.right))out.push({...t,right:child});
 return out;
}
/** Build the associahedron K4 / Tamari rotation graph from actual tree rotations. */
export function catalanRotationGraph(trees=CATALAN_C3){
 const byEncoding=new Map(trees.map(t=>[serializeTree(t.root),t.id])),edgeSet=new Set();
 for(const item of trees)for(const neighbor of oneRotationNeighbors(item.root)){
  const target=byEncoding.get(serializeTree(neighbor));
  if(target&&target!==item.id){const pair=[item.id,target].sort();edgeSet.add(pair.join("|"));}
 }
 return {nodes:trees.map(t=>({id:t.id,encoding:serializeTree(t.root)})),edges:[...edgeSet].map(x=>x.split("|"))};
}
export function validateCatalanFamily(trees=CATALAN_C3){
 if(trees.length!==5)return {valid:false,reason:"C3 must contain exactly five trees."};
 const enc=new Set(),paths=new Set();
 for(const item of trees){if(inorder(item.root,[]).join(",")!=="1,2,3")return {valid:false,reason:item.id+" violates in-order invariant."};
 const e=serializeTree(item.root),p=dyckEncoding(item.root);if(enc.has(e)||paths.has(p))return {valid:false,reason:"Duplicate tree or Dyck encoding."};enc.add(e);paths.add(p);}
 return {valid:true,count:5,inorder:[1,2,3],encodings:[...enc],dyckPaths:[...paths]};
}
function randomBelow(limit){
 if(typeof crypto==="undefined"||!crypto.getRandomValues)throw new Error("Secure browser randomness unavailable.");
 if(limit<=0n)throw new RangeError("Limit must be positive.");if(limit===1n)return 0n;
 const bits=limit.toString(2).length,bytes=Math.ceil(bits/8),excess=bytes*8-bits,buf=new Uint8Array(bytes);
 for(;;){crypto.getRandomValues(buf);if(excess)buf[0]&=(0xff>>>excess);let v=0n;for(const b of buf)v=(v<<8n)|BigInt(b);if(v<limit)return v;}
}
export function createAffinePermutation(size,params={}){
 const m=BigInt(size);if(m<1n)throw new RangeError("Finite space size must be at least 1.");
 const offset=params.offset===undefined?randomBelow(m):mod(BigInt(params.offset),m);let stride;
 if(m===1n)stride=0n;else{stride=params.stride===undefined?randomBelow(m-1n)+1n:mod(BigInt(params.stride)-1n,m-1n)+1n;
 let attempts=0;while(gcd(stride,m)!==1n){stride=(stride%m)+1n;if(++attempts>1000000)throw new Error("Could not derive coprime stride.");}}
 return Object.freeze({size:m,offset,stride,kind:"affine-complete-permutation-v1"});
}
export function candidateAt(p,ordinal){const k=BigInt(ordinal),m=p.size;if(k<0n||k>=m)throw new RangeError("Ordinal outside finite work space.");return mod(p.offset+k*p.stride,m);}
export function buildSegmentPlan(size,segmentSize=256,trees=CATALAN_C3){
 const m=BigInt(size),chunk=BigInt(segmentSize);if(m<1n||chunk<1n)throw new RangeError("Size and segment size must be positive.");
 const family=validateCatalanFamily(trees);if(!family.valid)throw new Error(family.reason);
 return trees.map((tree,route)=>{const count=m<=BigInt(route)?0n:((m-1n-BigInt(route))/5n)+1n,segments=[];
 for(let start=0n,index=0n;start<count;start+=chunk,index++){const end=start+chunk<count?start+chunk:count,os=BigInt(route)+5n*start,oe=BigInt(route)+5n*(end-1n);
 segments.push({segmentId:tree.id+"-S"+String(index).padStart(5,"0"),routeIndex:route,treeId:tree.id,localStart:start.toString(),localEndExclusive:end.toString(),ordinalStart:os.toString(),ordinalEnd:oe.toString(),candidateCount:(end-start).toString(),treeEncoding:serializeTree(tree.root),dyckPath:dyckEncoding(tree.root)});}
 return {routeIndex:route,treeId:tree.id,treeEncoding:serializeTree(tree.root),dyckPath:dyckEncoding(tree.root),count:count.toString(),segments};});
}
export function segmentCandidateIndexes(p,s){const out=[];for(let k=BigInt(s.ordinalStart),end=BigInt(s.ordinalEnd);k<=end;k+=5n)out.push(candidateAt(p,k));return out;}
export function verifySegmentPlan(plan,size){
 const m=BigInt(size),seen=new Set();let total=0n;
 for(const route of plan)for(const s of route.segments)for(let k=BigInt(s.ordinalStart),end=BigInt(s.ordinalEnd);k<=end;k+=5n){
 if(k>=m||k%5n!==BigInt(route.routeIndex)||seen.has(k.toString()))return {valid:false,reason:"Overlapping or out-of-range route ordinal."};seen.add(k.toString());total++;}
 return {valid:total===m&&BigInt(seen.size)===m,total:total.toString(),expected:m.toString(),routes:plan.length};
}
export function prioritizeSegments(plan,forecasts={}){
 const all=plan.flatMap(r=>r.segments.map(s=>({...s,routeIndex:r.routeIndex})));
 const score=s=>{const f=forecasts[s.segmentId];if(!f)return null;const g=Number(f.expectedGain??0),c=Number(f.confidence??0),cost=Math.max(Number(f.cost??1),1e-9);return [g,c,cost].every(Number.isFinite)?Math.max(0,g)*Math.max(0,Math.min(1,c))/cost:null;};
 if(!all.some(s=>score(s)!==null))return {mode:"ROUND_ROBIN",segments:all};
 return {mode:"PREDICTION_ORDERED_COVERAGE_PRESERVED",segments:all.sort((a,b)=>(score(b)??-1)-(score(a)??-1))};
}
export async function sha256Hex(value){
 if(typeof crypto==="undefined"||!crypto.subtle)throw new Error("Web Crypto SHA-256 unavailable.");
 const bytes=new TextEncoder().encode(typeof value==="string"?value:canonicalJSON(value)),d=await crypto.subtle.digest("SHA-256",bytes);
 return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
export function canonicalJSON(v){
 if(typeof v==="bigint")return JSON.stringify(v.toString());if(v===null||typeof v!=="object")return JSON.stringify(v);
 if(Array.isArray(v))return "["+v.map(canonicalJSON).join(",")+"]";
 return "{"+Object.keys(v).sort().map(k=>JSON.stringify(k)+":"+canonicalJSON(v[k])).join(",")+"}";
}
export async function createReceipt(sequence,previousHash,payload){
 const payloadHash=await sha256Hex(payload),core={schema:"gaia.compute.receipt.v1",sequence:Number(sequence),previousHash:previousHash||"GENESIS",payload,payloadHash};
 return {...core,receiptHash:await sha256Hex(core)};
}
export async function verifyReceipt(receipt){
 const {receiptHash,...core}=receipt;return (await sha256Hex(core.payload))===core.payloadHash&&(await sha256Hex(core))===receiptHash;
}
