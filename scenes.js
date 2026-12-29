// Native scroll controls two films, two camera views, and the data map.
(()=>{
'use strict';
const root=$('#home'),stage=$('.stage'),hero=$('.hero'),copy=$('.cover-copy');
const night=$('.night'),scope=$('.scope'),thermal=$('.heat'),flash=$('.amber');
const atlas=$('.atlas'),relief=$('.relief'),ground=$('.ground'),network=$('#network');
const stories=$$('.scene'),motion=$('#motion'),explore=$('#explore');
const films=[$('#highland'),$('#field')],length=7.36;
let paused=reduced.matches||!!navigator.connection?.saveData, narrow, visible, now=0, goal=0, last=-1;
let frame=0,previous=0,span=1,clock=0,updated=true,timer;
const clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,v)=>a+(b-a)*v;
function ramp(a,b,p=now){
 const v=clamp((p-a)/(b-a));return v*v*(3-2*v);
}
function layer(el,alpha){
 el.style.opacity=alpha;
 el.style.visibility=alpha>.001?'visible':'hidden';
}
function runFilm(f,playing){
 const play=playing&&!paused;
 if(!!f.running===play)return;
 f.running=play;
 if(!play){f.pause();return}
 if(!f.hasAttribute('src'))f.src='assets/'+f.id+'.mp4';
 f.muted=true;
 f.play().catch(()=>{ /* Poster remains visible if autoplay is disabled. */ });
}
function toggle(on){
 paused=on;
 motionPolicy(on);
 motion.textContent=on?'开启动效':'暂停动效';
 measure();
}
motion.onclick=()=>toggle(!paused);
reduced.addEventListener('change',e=>toggle(e.matches));
explore.onclick=()=>scrollTo({top:root.offsetTop+span/length,behavior:paused?'instant':'smooth'});

// Annotations share the camera transform so the boxes stay on their subjects.
const objects=[
 [55.2,34.6,4.6,13.1,'PERSON',.65],[35,47.5,5.9,16.4,'PERSON',.78],
 [72.2,27.6,12.8,9,'UAV',.54],[41.5,4,3.3,32,'TREE',.87],
 [65,14,3.9,17,'TREE',1.04],[23,30,4,17,'TREE',1.15],
 [62,56,9,8,'ROCK',1.15],[52.4,20.3,3.1,13,'TREE',1.23]
].map(([x,y,w,h,label,t],i)=>{
 const el=document.createElement('span');el.className='track';
 el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
 el.innerHTML='<b>0'+(i+1)+' / '+label+'</b>';$('.tracking').append(el);return {el,t};
});
function optical(p,t){
 const a=ramp(.06,.68),b=ramp(2.17,2.74);
 layer(night,a*(1-b));
 if(!a||b===1)return;
 const lens=ramp(.44,1.39),heat=ramp(1.42,1.62)*(1-ramp(2.15,2.4));
 const zoom=1.28-.23*lens+.065*ramp(1.1,2.2)+.31*b;
 const drift=paused?0:Math.cos(t*.47);
 const x=narrow?mix(-71,-68,ramp(.56,1.94)):-53;
 scope.style.transform='translate('+(x+drift*.42)+'%,'+(-50-2*lens+1.2*drift)+'%) scale('+zoom+') rotate('+(7*(1-lens)-b*12)+'deg)';
 scope.style.filter='saturate('+(1-.94*(1-ramp(.54,1.05)))+') brightness('+(.85+.15*heat-.32*b)+')';
 layer(thermal,heat);
 layer(flash,.61*ramp(1.39,1.52)*(1-ramp(1.52,1.74))+.09*heat);
 objects.forEach(({el,t})=>{
  const v=ramp(t,t+.115)*(1-ramp(1.31,1.48));
  el.style.opacity=v;el.style.transform='scale('+(1+(1-v)*.5)+')';
 });
}

// Conceptual network only. No internal company data is used in these paths.
const g=network.getContext('2d');
const centers=[[.31,.31],[.69,.32],[.24,.65],[.59,.73],[.78,.55]];
const labels=['VOICE','SENSORS','ROUTE','VEHICLE','SCENE'];
const nodes=Array.from({length:25},(_,i)=>{
 const j=Math.floor(i/5),k=i%5,a=k*1.42+j*2.25,r=k?.063+Math.sin(i*4)*.018:0;
 return [centers[j][0]+r*Math.cos(a),centers[j][1]+r*Math.sin(a),j,k];
});
function line(x,y,x2,y2,alpha,color,phase){
 g.globalAlpha=alpha;g.strokeStyle=color;g.lineWidth=1.15;
 g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();
 if(phase===undefined)return;
 g.fillStyle=color;g.globalAlpha=Math.min(1,alpha*2.7);
 g.fillRect(mix(x,x2,phase)-1.5,mix(y,y2,phase)-1.5,3,3);
}
const mark=[[.315,.295],[.7,.295],[.31,.705],[.695,.705]];
function plot(t,risk,seal){
 if(!g)return;
 const w=940,h=810,into=ramp(2.39,2.99),mesh=ramp(4.18,4.85);
 g.setTransform(network.width/w,0,0,network.height/h,0,0);
 g.clearRect(0,0,w,h);
 const red='#ff675e',grey='#c7d2e8',blue='#676aff',tone=risk>.5?red:grey;
 const pts=nodes.map(([x,y,j,k],i)=>{
  const v=i/24*3,a=Math.min(Math.floor(v),2),b=v-a;
  return [mix(mix(.29+.105*k,x,into)+.008*Math.sin(t*.45+i),mix(mark[a][0],mark[a+1][0],b),seal)*w,
   mix(mix(.34+.08*j,y,into)+.012*Math.cos(i*7+t*.57),mix(mark[a][1],mark[a+1][1],b),seal)*h];
 });
 if(seal){
  g.globalAlpha=seal*.41;g.strokeStyle='#bbd6ff';g.lineWidth=49;g.lineJoin='bevel';g.beginPath();
  mark.forEach(([x,y])=>g.lineTo(x*w,y*h));g.stroke();
 }
 pts.forEach(([x,y],i)=>{
  const [,,j,k]=nodes[i],[u,v]=pts[j*5],phase=(t*.25+i*.06)%1;
  if(!k){
   line(x,y,470,409,(1-mesh)*(.66-risk*.34)*(1-seal),tone,phase);
   for(const offset of [5,10]){
    const [tx,ty]=pts[(i+offset)%25];line(x,y,tx,ty,mesh*.63*(1-seal),grey,phase);
   }
  }else line(x,y,u,v,(.62-.23*risk)*(1-seal),tone,phase);
  if(i<24&&seal)line(x,y,...pts[i+1],seal,'#fff');
  g.globalAlpha=.96;g.fillStyle=k&&risk<.5?'white':tone;
  g.save();g.translate(x,y);g.rotate(Math.PI/4);
  const r=k?4.3:7;g.fillRect(-r,-r,r*2,r*2);g.restore();
  g.font=(k?'11':'15')+'px Mono,monospace';g.fillStyle=tone;
  g.globalAlpha=(k?.76:.96)*(1-seal*.94);
  g.fillText(k?'0'+j+' / '+k:((risk>.6?'CHECK':mesh>.6?'EVAL':labels[j])+'_'+(j+1)),x+12,y-6);
  if(!k){
   g.globalAlpha=.68*(1-seal)*(1-phase);g.strokeStyle=tone;g.lineWidth=1.5;
   g.beginPath();g.arc(x,y,10+phase*42,0,2*Math.PI);g.stroke();
  }
 });
 g.globalAlpha=1-mesh;g.shadowColor=risk>.54?red:blue;g.shadowBlur=25;
 g.fillStyle=risk>.54?red:blue;g.beginPath();
 for(let i=0;i<6;i++)g.lineTo(470+20*Math.cos(i*Math.PI/3),409+20*Math.sin(i*Math.PI/3));
 g.closePath();g.fill();g.shadowBlur=0;g.fillStyle=risk>.54?'#190509':'#eef1ff';g.font='bold 19px Geist';g.fillText(risk>.54?'×':'+',464,416);
 g.globalAlpha=1;
}
function diagrams(p,t){
 const enter=ramp(2.26,2.68),leave=ramp(5.94,6.36);
 layer(atlas,enter*(1-leave));
 if(!enter||leave===1)return;
 const focus=ramp(2.53,3.04),risk=ramp(3.28,3.85)*(1-ramp(4.14,4.85)),seal=ramp(5.06,5.77);
 relief.style.transform='scale('+(1+2.36*(1-focus)+.03*Math.sin(t*.41)+.15*seal+2.65*leave)+') rotate('+(-9*(1-focus)+1.4*Math.sin(t*.32)+25*leave)+'deg)';
 atlas.style.background='radial-gradient(ellipse at center, rgb('+[15+55*risk,16-13*risk+12*seal,18+37*seal-15*risk].join(',')+'),rgb('+[6+22*risk,7-6*risk,8-5*risk+13*seal].join(',')+'))';
 relief.style.setProperty('--relief',.75-.41*risk);
 relief.style.setProperty('--tint','rgba('+[risk>.25?234:16,risk>.25?8:81,risk>.25?8:184,Math.max(risk,seal)*.92].join(',')+')');
 plot(t,risk,seal);
}
function edit(p,t){
 const leave=ramp(.08,.71);
 layer(hero,1-ramp(.35,.72));
 if(leave<1){
  copy.style.opacity=1-ramp(.06,.44);
  copy.style.transform='translateY('+(-4*leave)+'%)';
  const edge=(1-leave)*154-28;
  hero.style.maskImage=leave?'linear-gradient(145deg,#000 '+edge+'%,transparent '+(edge+23)+'%)':'none';
 }
 runFilm(films[0],p<.74);
 optical(p,t);diagrams(p,t);
 const field=ramp(5.94,6.36);
 layer(ground,field);
 if(field){
  ground.style.transform='scale('+(1+(1-field)*1.3+.23*ramp(6.31,7.24))+') rotate('+(14*(1-field)-4*ramp(6.31,7.2))+'deg)';
  ground.style.filter='brightness('+(1-.37*ramp(6.49,7.1))+')';
 }
 runFilm(films[1],p>5.79);
 const index=Math.min(stories.length,Math.round(p));
 if(last!==index){
  hero.inert=!!index;
  stories.forEach((e,i)=>{e.hidden=i+1!==index});last=index;
 }
 if(index){
  const text=stories[index-1],distance=p-index;
  const a=paused||p>7?1:.27+.73*ramp(.5,.27,Math.abs(distance));
  text.style.opacity=a;text.style.transform='translateY('+(-distance*3)+'%)';
  text.style.filter=a===1?'none':'blur('+((1-a)*3)+'px)';
 }
}
const reel=$('.reel'),columns=$$('.reel div').map((el,k)=>{
 const words=['Model Eval','Data Strategy','Physical AI','AI for Science','Agents','AI Hardware','Interaction'];
 return words.map((s,i)=>{
  const word=document.createElement('span');word.textContent=words[(i+k*3)%words.length];el.append(word);return word;
 });
});
function drum(){
 const r=reel.getBoundingClientRect(),dy=(r.top+r.height*.5)/innerHeight-.5;
 if(Math.abs(dy)>.9)return;
 columns.forEach((arr,k)=>arr.forEach((el,i)=>{
  const p=(i+(paused?0:dy*3.3*(k?1:-1))+10.5)%7-3.5;
  el.style.transform='translateY('+(-50+p*118)+'%) scaleY('+Math.max(.3,1-.088*p*p)+')';
  el.style.opacity=clamp(1-Math.abs(p)*.35);
 }));
}
function tick(ts){
 frame=0;
 if(!visible||document.hidden||$('dialog[open]')){films.forEach(f=>runFilm(f,false));return}
 const dt=Math.min(67,ts-previous);
 if(updated||dt>32){
  previous=ts;
  if(!paused)clock+=dt*.001;
  now+=paused?goal-now:(goal-now)*(1-Math.exp(-dt/88));
  if(Math.abs(goal-now)<.001)now=goal;
  edit(now,paused?0:clock);updated=false;
 }
 if(!paused&&(now!==goal||(now>.4&&now<6.36)))frame=requestAnimationFrame(tick);
}
function wake(){updated=true;if(!frame)frame=requestAnimationFrame(tick)}
function measure(){
 const rect=root.getBoundingClientRect(),inside=rect.bottom>0&&rect.top<innerHeight;
 const h=stage.offsetHeight;
 stage.style.setProperty('--exit-title',clamp(1-(h-rect.bottom)/(.072*h)));
 const value=clamp(-rect.top/span)*length,nearest=Math.round(value);
 goal=paused?nearest:value;
 clearTimeout(timer);
 // Finish a transition after a short swipe without moving the scrollbar.
 if(!paused&&inside&&Math.abs(value-nearest)>.17){
  timer=setTimeout(()=>{goal=nearest;wake()},220);
 }
 if(!inside||!visible||paused||Math.abs(goal-now)>1.74)now=goal;
 visible=inside;drum();wake();
}
function resize(){
 narrow=matchMedia('(max-aspect-ratio:1/1)').matches;
 span=Math.max(1,root.offsetHeight-stage.offsetHeight);
 const width=Math.min(1380,Math.round(relief.clientWidth*Math.min(2,devicePixelRatio)));
 if(network.width!==width){network.width=width;network.height=Math.round(width*relief.clientHeight/relief.clientWidth)}
 measure();
}
window.addEventListener('resize',resize);window.addEventListener('pageshow',resize);
window.addEventListener('scroll',measure,{passive:true});document.addEventListener('visibilitychange',measure);
const observer=new MutationObserver(measure);
$$('dialog').forEach(d=>observer.observe(d,{attributes:true,attributeFilter:['open']}));
resize();toggle(paused);
})();
