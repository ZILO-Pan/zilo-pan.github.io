/* ZILO — continuous, reversible chapters. Native scroll controls the camera.
   Each target is a 3D point field. Its 4th coordinate is signed radiance:
   negative for the warm signal, positive for the cool structure. */
(() => {
'use strict';
const root=document.querySelector('#home'), stage=root.querySelector('.stage');
const screen=root.querySelector('.scenery'), canvas=root.querySelector('canvas');
const img=document.getElementById('alpine');
const tabs=[...root.querySelectorAll('[data-step]')], slides=[...root.querySelectorAll('.chapter')];
const pause=document.querySelector('#motion'), last=tabs.length-1;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(x,max));
const {sin,cos,sqrt,exp,abs,PI}=Math, tau=PI*2;
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const low=matchMedia('(pointer:coarse)').matches || innerWidth<800;
let count=low?36000:78000;
let seed=33291;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const jitter=()=>rand()+rand()+rand()-1.5;
const put=(v,i,x,y,z,r)=>{v[i*4]=x;v[i*4+1]=y;v[i*4+2]=z;v[i*4+3]=r};
function sphere(r){
 const a=rand()*tau,y=rand()*2-1,b=sqrt(1-y*y);
 return [r*cos(a)*b,r*y,r*sin(a)*b];
}
function rings(a,b,rx,ry){
 const x=a*cos(b),z=a*sin(b),y=z*sin(rx);
 return [x*cos(ry)-y*sin(ry),x*sin(ry)+y*cos(ry),z*cos(rx)];
}
function moon(i){
 const t=i/count;
 if(t<.58){
  const [x,y,z]=sphere(1.04);
  const u=Math.atan2(z,x), v=Math.asin(y/1.04);
  const relief=sin(u*9+3*sin(v*7))*cos(v*11)+.45*sin(u*27+cos(v*22))*sin(v*22);
  const r=1+relief*.009;
  const light=clamp(.48-x*.58+y*.38+z*.12);
  const grid=(abs(sin(v*48))<.10||abs(sin(u*34))<.08);
  return [x*r,.17+y*r,z*r,(z<0?.048:.11+light*(.48+relief*.29))+(grid?.46:0)+.7*exp(-abs(z)*8)];
 }
 if(t<.765){
  const k=i%4, a=rand()*tau;
  const [x,y,z]=rings(1.3+.17*k+.004*jitter(),a,.07+k*.105,.38-k*.19);
  return [x,y+.17,z,(k===1?-1:1)*(rand()*.43+.1+exp(-70*(a-4.3)**2)*1.5)];
 }
 const x=rand()*7-3.5,z=rand()*3.3-.9;
 const b=.13*sin(4*x+z*3)+.08*sin(7*z+3*x)+.06*sin(11*x-z)+.16*cos(x-1);
 return [x,b-.92-.16*z,z,.10+rand()*.47];
}
// Compact procedural vehicle model. Sample the shaped cross sections, glass,
// roof pillars, wheel arches, wheels, two light bars and the lidar road plane.
function vehicle(i){
 const k=i/count,s=rand()<.5?-1:1;
 let x=rand()*4-2,y,z,l;const f=(a,b)=>smooth((x-a)/(b-a));
 const roof=f(-1.72,-.74)*(1-f(.27,1.35));
 const h=.89+.075*f(-2,-1.64)-.11*f(1,1.95)+.54*roof;
 const w=.842-.125*(1-f(-2,-1.77))-.16*f(1.66,2);
 const lip=.9+.05*roof-.12*f(1.1,1.99);
 const axle=abs(abs(x)-1.29);
 if(k<.43){
  const v=rand(),r=v<.8?v/.8:v<.87?.86:v<.94?.08:.67;
  y=.16+r*(lip-.16);
  z=s*(w+.035*sin(r*PI)-.02*sin(6*r)+.004*jitter());
  if(axle<.392&&y<sqrt(.392**2-axle**2)+.345)y=sqrt(.392**2-axle**2)+.345;
  l=(v>.8?.77:.09+rand()*.3)+.12*sin(r*9);
 }else if(k<.66){
  const v=rand(),pane=roof>.17&&roof<.95;
  if(v<.62){
   z=(rand()*2-1)*w*(1-.24*roof);
   y=h-.043*(z/w)**2;
   l=(pane?.095:.45)*(.5+rand())+((abs(z)<.02||abs(z)>.98*w)?.32:0);
  }else{
   const b=rand();
   z=s*w*(1-.24*b*roof);
   y=(lip-.02)*(1-b)+(h-.043)*b;
   l=(roof<.13||b<.055||b>.89||abs(x+.2)<.034||abs(x+.91)<.045)?.84:.065;
  }
 }else if(k<.845){
  const a=tau*rand(),choice=rand(),radius=choice<.42?.34+.022*jitter():choice<.62?.247+.007*jitter():choice<.74?.059:rand()*.23;
  const theta=choice>.74?Math.floor(a*10/tau)*tau/10+radius*.84:a;
  x=(rand()<.5?-1:1)*1.29+radius*cos(theta);
  y=.345+radius*sin(theta);z=s*(choice<.42?.78+rand()*.095:.858);
  l=choice<.42?.29:.71+rand()*.24;
 }else if(k<.925){
  const rear=rand()<.67;z=(rand()*2-1)*.75;
  x=(rear?-1:1)*(2.03-.3*z*z);
  const lamp=rand()<.42;
  y=lamp?.737+.019*jitter():.2+rand()*.66;
  l=lamp?(rear?-1.42:1.35):.23;
 }else{
  x=(rand()-.5)*10;z=(rand()-.5)*7;
  if(rand()<.37)z=s*1.54+.015*jitter();
  y=-.015;l=.18+rand()*.4;
 }
 return [x*.94,(y-.7)*.94,z*.94,l];
}
function buildNetwork(){
 const hubs=[[0,0,0]];
 for(let j=0;j<10;j++){
  const a=tau*j/10;
  hubs.push([cos(a)*1.53,sin(a)*1.08,sin(2*a+.3)*.77]);
 }
 return i=>{
  const j=1+i%10, q=hubs[j], core=i/count<.32;
  if(i/count<.64){
   const a=core?hubs[0]:q, radius=core?.49:.11+.052*(j%3);
   const [x,y,z]=sphere(radius*(1+.08*jitter()));
   return [x+a[0],y+a[1],z+a[2],(core||j===5?-1:1)*(.28+.76*exp(-abs(z/radius)*4))];
  }
  if(i/count<.925){
   const r=rand(), dest=rand()<.63?hubs[0]:hubs[1+(j+(i%3))%10],arc=sin(r*PI);
   return [q[0]*(1-r)+dest[0]*r+.029*arc*jitter(), q[1]*(1-r)+dest[1]*r+.22*arc+.012*jitter(), q[2]*(1-r)+dest[2]*r+.28*arc,(i%7===0?-.85:.65)*(.26+.74*rand())];
  }
  const [x,y,z]=rings(1.91+.07*jitter(),tau*rand(),.58,-.37);
  return [x,y,z,.13+rand()*.3];
 };
}
function paths(i){
 const a=i%94, v=a/93, t=rand(), phi=t*tau*1.14+v*PI*1.6;
 const radius=.16+sin(t*PI)*.88;
 const x=(t-.48)*5.45,y=sin(phi)*radius*(.58+.56*v)+.32*sin(t*7.5)-.1;
 const z=cos(phi)*radius*(.62+.88*v);
 const m=i/count<.87?.007:.2;
 return [x,y+m*jitter(),z+m*jitter(),(a>=37&&a<42?-1.2:.24+.48*(.5+.5*cos(v*21)))*(.6+rand()*.72)];
}
function fields(n){
 // The photographic opener is sampled only for the first lidar sweep.
 const sample=document.createElement('canvas');sample.width=840;sample.height=473;
 const ctx=sample.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0,840,473);
 const px=ctx.getImageData(0,0,840,473).data;
 const data=Array.from({length:5},()=>new Float32Array(n*4)),network=buildNetwork();
 for(let i=0;i<n;i++){
  let x=rand(),y=rand();
  if(i/n<.46){x=.51+.41*rand();y=.385+.355*rand()}
  if(i/n<.034){x=.526+rand()*.23;y=.516+.014*jitter()}
  const id=4*(Math.floor(y*473)*840+Math.floor(x*840));
  const red=px[id]>px[id+2]*1.32&&px[id]>90;
  const light=(px[id+2]+px[id+1])*.0025;
  const edge=abs(px[id+1]-(px[id+1+3360]||0))/160;
  put(data[0],i,x,y,(y-.5)*1.3+jitter()*.04,red?-.88:.05+light+edge);
  put(data[1],i,...moon(i));put(data[2],i,...vehicle(i));
  put(data[3],i,...network(i));put(data[4],i,...paths(i));
 }
 return data;
}
const vert=`
precision highp float;
attribute vec4 a,b;
uniform vec4 camera; // yaw, pitch, scale, aspect ratio
uniform vec4 clipBox;
uniform vec2 origin,look;
uniform float time,phase,travel,chapter,dotScale;
varying vec4 tint;
mat2 turn(float ang){float c=cos(ang),s=sin(ang);return mat2(c,s,-s,c);}
void main(){
 float id=fract(a.x*83.112+a.y*428.12+b.z*62.52);
 float seed=fract(b.x*64.712+a.z*25.19);
 float m=smoothstep(0.,1.,travel*1.38-id*.38);
 vec3 p=mix(a.xyz,b.xyz,m);
 float scatter=sin(m*3.141593);
 p+=vec3(seed-.55,id-.5,fract(seed*23.)-.45)*scatter*vec3(1.4,1.45,2.25);
 float r=mix(abs(a.w),abs(b.w),m);
 float warm=mix(step(a.w,0.),step(b.w,0.),m);
 float flow=0.;
 if(chapter>2.5){
   float wave=sin(p.x*2.7+time*.72);
   p.y+=.12*wave*smoothstep(3.15,4.,phase);
   p.z+=.075*cos(p.y*4.+time*.55)*smoothstep(3.05,3.85,phase);
 }
 float curve=abs(phase-3.);
 float pulse=fract(time*.21);
 float rad=length(p);
 p*=1.+.03*sin(time*2.-rad*3.)*(1.-smoothstep(.0,.85,curve));
 flow+=smoothstep(.91,1.,cos((rad-pulse*2.)*3.141593))*(1.-smoothstep(0.,.92,curve))*.84;
 flow+=smoothstep(.95,1.,cos(p.x*1.65-time*1.3))*smoothstep(3.,4.,phase)*.64;
 p.xz=turn(-camera.x-look.x)*p.xz;
 p.yz=turn(camera.y+look.y)*p.yz;
 p.y+=sin(time*.74)*.024;
 float k=camera.z*5.6/(5.6-p.z);
 vec2 position=origin+vec2(p.x/camera.w,p.y)*k;
 float range=clamp((p.z+2.)*.27,.12,1.0);
 float grain=.6+seed*.64;
 float opacity=(.54+.68*range)*grain;
 float glow=0.;
 if(chapter<.5){
   vec2 base=clipBox.xy+a.xy*clipBox.zw;
   float sweep=fract(time*.105);
   float front=abs(a.x+.06*sin(a.y*4.)-(1.35*sweep-.15));
   float scan=1.-smoothstep(.0,.048,front);
   float crawl=sin(time*.91+a.x*3.);
   vec2 push=vec2(.26+a.z*.67,.18*a.z)*phase;
   position=mix(base+push+look*a.z*.065,position,m);
   glow=(.11+.09*crawl+.88*scan)*smoothstep(.12,.59,a.x)*smoothstep(.15,.4,a.y);
   opacity=mix(max(.025,glow)+smoothstep(.0,.28,phase)*.97,opacity,m);
 }
 float accent=.5+.5*sin(time*1.7+id*12.56);
 float bright=clamp(r*(1.21+.28*accent)+flow,.02,1.4);
 vec3 ice=mix(vec3(.15,.48,.93),vec3(.85,.96,1.),clamp(bright*.96+.14*range,0.,1.));
 vec3 orange=mix(vec3(1.,.12,.018),vec3(1.,.71,.35),clamp(bright-.69,.0,1.));
 vec3 col=mix(ice,orange,warm);
 float fade=1.-smoothstep(1.1,2.3,abs(position.y));
 float dim=smoothstep(-.65,.25,position.x);
 if(abs(origin.x)<.1)dim=1.-smoothstep(-.16,.26,position.y);
 opacity*=mix(.22,1.,dim);
 float alpha=min(1.,bright*opacity*fade*(1.-scatter*.38));
 gl_Position=vec4(position,0.,1.);
 gl_PointSize=clamp((1.+range*.95+seed*.72+flow*1.25+scatter*1.25)*dotScale,1.,7.);
 tint=vec4(col,alpha);
}`;
const frag=`
precision mediump float;
varying vec4 tint;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 float w=max(0.,1.-dot(p,p));
 gl_FragColor=vec4(tint.rgb,tint.a*w*(.43+.57*w));
}`;
function initGL(gl,points){
 const program=gl.createProgram();
 function compile(type,code){
  const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);
 }
 compile(gl.VERTEX_SHADER,vert);compile(gl.FRAGMENT_SHADER,frag);gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const loc=Object.fromEntries(['camera','clipBox','origin','look','time','phase','travel','chapter','dotScale'].map(k=>[k,gl.getUniformLocation(program,k)]));
 const buffers=points.map(p=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,p,gl.STATIC_DRAW);return b});
 const attributes=['a','b'].map(name=>gl.getAttribLocation(program,name));
 gl.clearColor(0,0,0,0);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 return (i,s,t,p,v)=>{
  gl.viewport(0,0,canvas.width,canvas.height);
  gl.clear(gl.COLOR_BUFFER_BIT);
  for(let j=0;j<2;j++){
   gl.bindBuffer(gl.ARRAY_BUFFER,buffers[i+j]);gl.enableVertexAttribArray(attributes[j]);
   gl.vertexAttribPointer(attributes[j],4,gl.FLOAT,false,0,0);
  }
  gl.uniform4f(loc.camera,v.yaw,v.pitch,v.scale,v.ar);
  gl.uniform4fv(loc.clipBox,v.box);
  gl.uniform2f(loc.origin,v.cx,v.cy);gl.uniform2f(loc.look,lookX,lookY);
  gl.uniform1f(loc.time,t);gl.uniform1f(loc.travel,s);gl.uniform1f(loc.phase,p);
  gl.uniform1f(loc.chapter,i);gl.uniform1f(loc.dotScale,clamp(canvas.height/730,.92,1.72)*(low?1.07:1.01));
  gl.drawArrays(gl.POINTS,0,count);
 };
}
// A small CPU renderer keeps the camera journey on browsers without WebGL.
function initCanvas(ctx,points){
 return (i,s,t,p,v)=>{
  const w=canvas.width/2,h=canvas.height/2;
  ctx.clearRect(0,0,w*2,h*2);
  const c=cos(v.yaw+lookX),b=sin(v.yaw+lookX),u=cos(v.pitch+lookY),d=sin(v.pitch+lookY);
  const a=points[i],end=points[i+1],r=smooth(s),sw=(t*.13)%1;
  const size=clamp(canvas.height/570,1.2,2.8);
  const colors=['#4991de','#8fd1ff','#d8f1ff','#ff6b39'];
  for(let n=0;n<count*4;n+=4){
   const x=a[n]*(1-r)+end[n]*r;
   const y=a[n+1]*(1-r)+end[n+1]*r+.018*sin(t+x);
   const z=a[n+2]*(1-r)+end[n+2]*r;
   const depth=z*c-x*b, scale=v.scale*5.6/(5.6-depth*u-y*d);
   let X=v.cx+(x*c+z*b)*scale/v.ar,Y=v.cy+(y*u-depth*d)*scale;
   const l=r<.5?a[n+3]:end[n+3];
   let alpha=Math.min(1,abs(l)*(.72+depth*.21));
   if(!i){
    X=(v.box[0]+a[n]*v.box[2]+.12*p)*(1-r)+r*X;Y=(v.box[1]+a[n+1]*v.box[3])*(1-r)+r*Y;
    alpha*=clamp((abs(a[n]-sw)<.045?.65:.06)+p*4)
   }
   if(X< -1||X>1||Y< -1||Y>1||alpha<.027)continue;
   ctx.globalAlpha=clamp(alpha*(v.cx===0?clamp((.5-Y)*2):clamp(X+.83)));
   ctx.fillStyle=colors[l<0?3:l<.25?0:l<.6?1:2];
   ctx.fillRect((1+X)*w,(1-Y)*h,size,size);
  }
  ctx.globalAlpha=1;
 }
}
let renderer=null,width=1,height=1,box,portrait,step=0,progress=0,span=1,view=true;
let projected=0, target=0, settleTimer;
let lookX=0,lookY=0,destX=0,destY=0,frame=0,then=0,clock=0;
let stopped=reducedMotion.matches,dirty=true;
const ctxOpts={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'};
function prepare(){
 try{
  const gl=canvas.getContext('webgl',ctxOpts);
  if(!gl)count=low?14500:22600;
  const data=fields(count);
  renderer=gl?initGL(gl,data):initCanvas(canvas.getContext('2d'),data);
  canvas.dataset.engine=gl?'webgl':'canvas';
  screen.classList.remove('fallback');
 }catch(error){
  console.warn('Story graphics unavailable',error);
  renderer=null;screen.classList.add('fallback');
 }
 resize();
}
function camera(p,i,s){
 const ar=width/height;
 const mix=(a,b)=>a+(b-a)*s;
 const yaw=[-.82,.08,.55,-.2,-.32],pitch=[0,.06,.27,-.12,.16];
 const focus=portrait?[.7,.68,.395,.46,.51]:[.7,.61,.39,.476,.56];
 let rad=abs(p-2);
 const spin=sin(s*PI);
 return {
   yaw:mix(yaw[i],yaw[i+1])+.185*sin(clock*.33)+spin*.68+clamp(p-2,-.45,.45)*.52*(1-smooth(rad))+.096*cos(clock*.25)*smooth(1-rad),
   pitch:mix(pitch[i],pitch[i+1])+.06*sin(clock*.43)+spin*.36,
   scale:mix(focus[i],focus[i+1])*(portrait?ar*.90:Math.min(1,ar*.60))*(1+spin*.29),
   cx:portrait?0:.433,cy:portrait?-.329:.002,ar,box
 };
}
let lastPaint=-1;
function paint(){
 const p=stopped?step:projected, i=Math.min(last-1,Math.floor(p)),f=p-i;
 const s=i===0?smooth((f-.2)/.66):smooth((f-.16)/.68);
 const fade=smooth((p-.02)/.43);
 if(lastPaint!==p){
  screen.style.setProperty('--img',1-fade);
  screen.style.setProperty('--zoom',1+.15*clamp(p*1.9));
  lastPaint=p;
 }
 if(renderer)renderer(i,s,clock,p,camera(p,i,s));
}
function tick(now){
 frame=0;
 if(!view||document.hidden||document.querySelector('dialog[open]'))return;
 const diff=now-then;
 const updating=!stopped&&renderer;
 if(dirty||diff>=(canvas.dataset.engine==='canvas'?40:low?31:15)){
  if(updating){
   clock+=Math.min(diff,65)/1000;
   projected+=(target-projected)*(1-exp(-Math.min(diff,60)/90));
   if(abs(target-projected)<.0008)projected=target;
  }else projected=step;
  lookX+=(destX-lookX)*.085;lookY+=(destY-lookY)*.085;
  paint();dirty=false;then=now;
 }
 if(updating)frame=requestAnimationFrame(tick);
}
function wake(){
 dirty=true;
 if(!frame&&view)frame=requestAnimationFrame(tick);
}
function measure(){
 const rect=root.getBoundingClientRect();
 view=rect.top<=innerHeight&&rect.bottom>0;
 progress=clamp(-rect.top/span)*last;
 const current=Math.round(progress);
 target=progress;
 clearTimeout(settleTimer);
 if(!view||stopped||!renderer) projected=current;
 // Complete the formation even when the visitor stops halfway through a dissolve.
 if(abs(progress-current)>.006){
  settleTimer=setTimeout(()=>{target=step;wake()},180);
 }
 if(current!==step){
  step=current;screen.dataset.active=String(step);
  root.dataset.chapter=String(step);
  tabs.forEach((t,j)=>{
   if(j===step)t.setAttribute('aria-current','step');else t.removeAttribute('aria-current');
   slides[j].hidden=j!==step;
  });
  document.querySelector('#next').setAttribute('aria-label',step===last?'进入精选项目':'下一幕');
  document.querySelector('#prev').setAttribute('aria-label',step===0?'最后一幕':'上一幕');
 }
 wake();
}
function resize(){
 width=stage.clientWidth;height=stage.clientHeight;
 span=Math.max(1,root.offsetHeight-height);
 portrait=matchMedia('(max-aspect-ratio:1/1) and (min-height:505px)').matches;
 const fit=Math.max(width/1672,img.offsetHeight/941), w=1672*fit,h=941*fit;
 const anchor=parseFloat(getComputedStyle(screen).getPropertyValue('--center'))/100;
 box=[2*(width-w)*anchor/width-1,1-2*(img.offsetTop+(img.offsetHeight-h)*.54)/height,2*w/width,-2*h/height];
 const dpr=Math.min(devicePixelRatio||1,1.6,sqrt((low?820000:2150000)/(width*height)));
 const x=Math.round(width*dpr),y=Math.round(height*dpr);
 if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y}
 measure();
}
function go(j){
 if(j>last){document.getElementById('works').scrollIntoView({behavior:stopped?'instant':'smooth'});return}
 if(j<0)j=last;
 scrollTo({top:root.offsetTop+span*j/last,behavior:stopped?'instant':'smooth'});
}
tabs.forEach((b,j)=>b.onclick=()=>go(j));
document.getElementById('prev').onclick=()=>go(step-1);
document.getElementById('next').onclick=root.querySelector('.scroll-cue').onclick=()=>go(step+1);
function motion(value){
 stopped=value;
 stage.toggleAttribute('data-paused',value);
 pause.setAttribute('aria-label',value?'播放动效':'暂停动效');
 pause.querySelector('use').setAttribute('href',value?'#play':'#pause');
 if(stopped)destX=destY=lookX=lookY=0;
 wake();
}
pause.onclick=()=>motion(!stopped);
reducedMotion.addEventListener('change',e=>motion(e.matches));
stage.addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'&&!stopped){
  destX=(e.clientX/width-.5)*.26;destY=(e.clientY/height-.5)*.21;
 }
});
stage.addEventListener('pointerleave',()=>{destX=destY=0});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer=null;screen.classList.add('fallback');wake()});
canvas.addEventListener('webglcontextrestored',prepare);
addEventListener('scroll',measure,{passive:true});
addEventListener('resize',resize);
addEventListener('pageshow',resize);
document.addEventListener('visibilitychange',wake);
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',wake));
resize();motion(stopped);
img.decode().then(()=>requestAnimationFrame(prepare)).catch(()=>screen.classList.add('fallback'));
})();
