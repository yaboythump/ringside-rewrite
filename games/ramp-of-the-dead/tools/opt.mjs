import {NodeIO,Document} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {quantize,meshopt,textureCompress,prune,reorder} from '@gltf-transform/functions';import {MeshoptEncoder,MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';
await MeshoptEncoder.ready;await MeshoptSimplifier.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
// LOD index buffers share one vertex buffer: [name, ratio, max error]
const LOD=[['lod1',.36,.01],['lod2',.13,.04]];
for(const spec of process.argv.slice(2)){const [n,sz]=spec.split(':');const doc=await io.read(`${process.env.RR_INPUT||"../out"}/${n}.glb`),root=doc.getRoot(),mesh=root.listMeshes()[0],buf=root.listBuffers()[0];
 const skin=root.listSkins()[0],node=root.listNodes().find(x=>x.getMesh());
 const names=mesh.listPrimitives().map(p=>p.getMaterial().getName());const log=[];
 for(const p of mesh.listPrimitives()){const mn=p.getMaterial().getName();if(mn==='hair')p.getMaterial().setRoughnessFactor(.88);const nm=['hair','belt','mantle'].includes(mn)?mn:'body';const m=doc.createMesh(nm);m.addPrimitive(p);const nd=doc.createNode(nm).setMesh(m).setSkin(skin);root.listScenes()[0].addChild(nd);
  const pos=p.getAttribute('POSITION').getArray(),nrm=p.getAttribute('NORMAL').getArray(),uv=p.getAttribute('TEXCOORD_0').getArray(),V=pos.length/3,ix=new Uint32Array(p.getIndices().getArray());log.push(nm+' '+ix.length/3);
  const at=new Float32Array(V*5);for(let i=0;i<V;i++){at.set(nrm.subarray(i*3,i*3+3),i*5);at.set(uv.subarray(i*2,i*2+2),i*5+3)}
  if(nm==='hair'){ // fewer shells at a distance
   const L={king:30,gold:15,jack:30,titan:16,volt:18}[n]||8;for(const [l,k] of [['lod1',2],['lod2',4]]){const per=ix.length/3/(L);const out=[];/* layers are stored in order; keep every k-th run of triangles */const run=Math.round(ix.length/3/L);for(let t=0;t<ix.length/3;t++)if(Math.floor(t/run)%k===k-1)out.push(ix[t*3],ix[t*3+1],ix[t*3+2]);mk(l,out)}continue}
  for(const [l,r,e] of LOD){const [out]=MeshoptSimplifier.simplifyWithAttributes(ix,pos,3,at,5,[.25,.25,.25,1.2,1.2],null,Math.floor(ix.length/3*r)*3,e,['Prune']);mk(l,out)}
  function mk(l,arr){const q=doc.createPrimitive().setMaterial(p.getMaterial()).setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(arr)).setBuffer(buf));for(const s of p.listSemantics())q.setAttribute(s,p.getAttribute(s));const mm=doc.createMesh(nm+'_'+l).addPrimitive(q);root.listScenes()[0].addChild(doc.createNode(nm+'_'+l).setMesh(mm).setSkin(skin));log.push(l+' '+arr.length/3)}}
 node.dispose();mesh.dispose();
 const S=+sz||2048;await doc.transform(prune(),quantize({quantizePosition:16,quantizeNormal:10,quantizeTexcoord:14,quantizeColor:8}),textureCompress({encoder:sharp,targetFormat:'webp',slots:/baseColor/,resize:[S,S],quality:86}),textureCompress({encoder:sharp,targetFormat:'webp',slots:/(normal|metallic|occlusion)/i,resize:[S/2,S/2],quality:88}),meshopt({encoder:MeshoptEncoder,level:'medium'}));
 const dst=`${process.env.RR_OUTPUT||"../slice/assets"}/${n}.glb`;await io.write(dst,doc);console.log(n,log.join(', '),(fs.statSync(dst).size/1e6).toFixed(2)+'MB')}
