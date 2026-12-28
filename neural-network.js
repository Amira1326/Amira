"use strict";
// Six clusters are the navigation; the buttons under the hero do the same by keyboard or touch
try{if(!window.THREE)throw new Error("Three.js unavailable");
const cv=$("net"),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(55,1,.1,100),G=new THREE.Group();S.add(G);C.position.z=13;
const names=["About","Research","Projects","Skills","Education","Contact"],col=[0x56D6E8,0x8068C9,0x397DCE],hit=[],cl=[],rnd=()=>Math.random()-.5;
const line=(pts,c,o)=>new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o}));
const centers=names.map((n,i)=>new THREE.Vector3(Math.cos(i*1.047)*4.6,Math.sin(i*1.047)*3.2,i%2?1.5:-1.5));
centers.forEach((c,i)=>{const g=new THREE.Group();g.position.copy(c);
const pts=[];for(let j=0;j<14;j++){const v=j?new THREE.Vector3(rnd(),rnd(),rnd()).multiplyScalar(2.2):new THREE.Vector3();
const m=new THREE.Mesh(new THREE.SphereGeometry(j?.05+Math.random()*.07:.25,10,10),new THREE.MeshBasicMaterial({color:col[i%3]}));m.position.copy(v);g.add(m);pts.push(v)}
const l=line(pts.slice(1).flatMap((v,j)=>[pts[0],v,v,pts[(j+2)%14]]),col[i%3],.25);g.add(l);
const h=new THREE.Mesh(new THREE.SphereGeometry(1.2,8,8),new THREE.MeshBasicMaterial({visible:false}));h.userData.i=i;g.add(h);hit.push(h);cl.push({g,l});G.add(g)});
const links=centers.flatMap((c,i)=>[[c,centers[(i+1)%6]],[c,centers[(i+2)%6]]]);G.add(line(links.flat(),0x397DCE,.18));
const flow=links.map(x=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.06,8,8),new THREE.MeshBasicMaterial({color:0xE9EDF5}));G.add(m);return[m,x,Math.random()]});
const dust=new Float32Array((innerWidth<600?180:innerWidth<1000?350:650)*3).map(()=>rnd()*30);
const dg=new THREE.BufferGeometry();dg.setAttribute("position",new THREE.BufferAttribute(dust,3));
const D=new THREE.Points(dg,new THREE.PointsMaterial({color:0x397DCE,size:.05}));S.add(D);
const ray=new THREE.Raycaster(),m=new THREE.Vector2(9,9);let over=-1,still=matchMedia("(prefers-reduced-motion: reduce)").matches,t=0;
const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);C.aspect=w/h;C.position.z=w<700?22:13;C.updateProjectionMatrix();G.position.y=w<700?3:1};size();onresize=size;
const pick=e=>{const r=cv.getBoundingClientRect();m.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(m,C);
const h=ray.intersectObjects(hit)[0];over=h?h.object.userData.i:-1;$("tip").style.cssText=over<0?"":`display:block;left:${e.clientX+12}px;top:${e.clientY+12}px`;if(over>=0)$("tip").textContent=names[over];cv.style.cursor=over<0?"":"pointer"};
cv.onpointermove=pick;cv.onpointerleave=()=>{over=-1;$("tip").style.display="none"};cv.onclick=e=>{pick(e);if(over>=0){$("tip").style.display="none";$(names[over].toLowerCase()).scrollIntoView()}};
(function loop(){requestAnimationFrame(loop);if(scrollY>innerHeight||document.hidden)return;
const act=over>=0?over:(window.activeCluster??-1);if(!still){t+=.004;D.rotation.y=t*.2}G.rotation.y+=((still?0:Math.sin(t)*.35)+(m.x<2?m.x*.15:0)-G.rotation.y)*.05;cl.forEach((c,i)=>{const s=i==act?1.3:1;c.g.scale.lerp({x:s,y:s,z:s},.12);c.l.material.opacity=i==act?.8:.25});flow.forEach(f=>{if(!still)f[2]=(f[2]+.003)%1;f[0].position.lerpVectors(f[1][0],f[1][1],f[2])});R.render(S,C)})()}catch(e){console.info("3D network disabled:",e.message);$("net").remove()}
