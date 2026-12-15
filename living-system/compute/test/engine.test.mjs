import test from "node:test";
import assert from "node:assert/strict";
import {webcrypto} from "node:crypto";
if(!globalThis.crypto)globalThis.crypto=webcrypto;
import {CATALAN_C3,inorder,serializeTree,dyckEncoding,validateCatalanFamily,catalanRotationGraph,arxForward256,arxReverse256,formatARXState,createAffinePermutation,candidateAt,buildSegmentPlan,verifySegmentPlan,segmentCandidateIndexes,prioritizeSegments,createReceipt,verifyReceipt,KOOPMAN_EVIDENCE} from "../engine.mjs";
test("five unique Catalan trees preserve in-order [1,2,3]",()=>{const v=validateCatalanFamily();assert.equal(v.valid,true);assert.equal(v.count,5);assert.deepEqual(v.inorder,[1,2,3]);assert.equal(new Set(CATALAN_C3.map(x=>serializeTree(x.root))).size,5);assert.equal(new Set(CATALAN_C3.map(x=>dyckEncoding(x.root))).size,5);for(const t of CATALAN_C3)assert.deepEqual(inorder(t.root,[]),[1,2,3]);});
test("256-bit ARX forward and exact inverse round-trip",()=>{const x=[1n,2n,3n,4n];for(let n=0;n<=64;n++)assert.deepEqual(arxReverse256(arxForward256(x,n),n),x);assert.equal(formatARXState(arxForward256(x,12)).length,64);});
test("affine traversal is a complete finite permutation",()=>{for(let m=1n;m<=257n;m++){const p=createAffinePermutation(m,{offset:m-1n,stride:m===1n?0n:1n}),seen=new Set();for(let k=0n;k<m;k++)seen.add(candidateAt(p,k).toString());assert.equal(seen.size,Number(m));}});
test("five routes partition 1003 ordinals and candidate indexes exactly once",()=>{const m=1003n,p=createAffinePermutation(m,{offset:19n,stride:37n}),plan=buildSegmentPlan(m,41),proof=verifySegmentPlan(plan,m);assert.equal(proof.valid,true);assert.equal(proof.total,"1003");const seen=new Set();for(const r of plan)for(const s of r.segments)for(const x of segmentCandidateIndexes(p,s)){assert.ok(x<m);assert.ok(!seen.has(x.toString()));seen.add(x.toString());}assert.equal(seen.size,1003);});
test("Koopman ordering cannot discard segments",()=>{const plan=buildSegmentPlan(500n,25),count=plan.reduce((n,r)=>n+r.segments.length,0),first=plan.flatMap(r=>r.segments)[0],ordered=prioritizeSegments(plan,{[first.segmentId]:{expectedGain:1,confidence:1,cost:1}});assert.equal(ordered.segments.length,count);assert.equal(ordered.mode,"PREDICTION_ORDERED_COVERAGE_PRESERVED");assert.equal(KOOPMAN_EVIDENCE.highFidelity.windowsBeatingPersistence,3);assert.equal(KOOPMAN_EVIDENCE.compressed.windowsBeatingPersistence,0);});
test("receipt payload and chain verify",async()=>{const a=await createReceipt(1,"GENESIS",{jobId:"test",count:5}),b=await createReceipt(2,a.receiptHash,{jobId:"test",count:7});assert.equal(await verifyReceipt(a),true);assert.equal(await verifyReceipt(b),true);assert.equal(await verifyReceipt({...b,payload:{jobId:"tampered",count:7}}),false);});

test("Catalan rotation graph is the five-vertex associahedron pentagon",()=>{const g=catalanRotationGraph();assert.equal(g.nodes.length,5);assert.equal(g.edges.length,5);const degree=new Map(g.nodes.map(n=>[n.id,0]));for(const [a,b] of g.edges){degree.set(a,degree.get(a)+1);degree.set(b,degree.get(b)+1);}for(const d of degree.values())assert.equal(d,2);});

import {readFile} from "node:fs/promises";
import {Script} from "node:vm";
test("browser dashboard module script parses",async()=>{
 const html=await readFile(new URL("../index.html",import.meta.url),"utf8");
 const open="<script type=\"module\">",close="</script>";
 const start=html.indexOf(open),end=html.indexOf(close,start+open.length);
 assert.ok(start>=0&&end>start,"module script must exist");
 const source=html.slice(start+open.length,end).split("\n").filter(line=>!line.trimStart().startsWith("import ")).join("\n");
 assert.doesNotThrow(()=>new Script(source));
});
