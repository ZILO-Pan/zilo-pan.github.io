'use strict';
const $ = (s,el=document) => el.querySelector(s);
const $$ = (s,el=document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const svg = (id, cls='') => '<svg class="'+cls+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
const num = n => String(n).padStart(2,'0');
const icons = [
 '<path d="M3 3v18h18M7 16v-5m5 5V5m5 11V9"/>',
 '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
 '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
 '<path d="M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10"/>',
 '<rect x="3" y="7" width="18" height="13" rx="4"/><path d="M12 7V3m-4 9v3m8-3v3"/>',
 '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z"/>',
 '<path d="M2 10v4m5-8v12m5-15v18m5-14v10m5-7v4"/>'
];
const grid = $('#grid');
const indexOfWork = w => num(works.indexOf(w)+1);
const titleLink = w => '#project/'+w.id;
let activeTag = -1;
const filters = $('.filters');
$('.tags').innerHTML=topics.map((t,i)=>'<button data-tag="'+i+'" title="查看相关项目"><svg viewBox="0 0 24 24">'+icons[i]+'</svg>'+t+'</button>').join('');
filters.innerHTML=['全部',...topics].map((t,i)=>'<button data-tag="'+(i-1)+'">'+t+'</button>').join('');
function renderWorks(i){
 activeTag=i;
 $$('[data-tag]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tag===i));
 const visible=works.filter(w=>i===-1 || w.tags.includes(i));
 $('#works sup').textContent=num(visible.length);
 grid.innerHTML=visible.map(w=>`
 <a class="work" href="${titleLink(w)}">
 <div class="art"><img loading="lazy" src="assets/${w.art}.webp" alt=""><small>${indexOfWork(w)} / 08</small></div>
 <div class="desc"><div><small>${w.org}</small><h3>${w.title}</h3><p>${w.summary}</p></div>${svg('arrow','ne')}</div>
 </a>`).join('');
 $$('.art').forEach(el=>el.addEventListener('pointerenter',effect));
}
renderWorks(-1);
$$('[data-tag]').forEach(b=>b.onclick=()=>{
 renderWorks(+b.dataset.tag);
 if(b.closest('.tags')) $('#works').scrollIntoView();
});
$$('.view button').forEach((b,i)=>b.onclick=()=>{
 grid.classList.toggle('list',!!i);
 $$('.view button').forEach(a=>a.setAttribute('aria-pressed',a===b));
});
function effect(e){
 const art=e.currentTarget,img=$('img',art);
 if(reduced.matches||e.pointerType!=='mouse'||grid.classList.contains('list')||!img.complete||!img.naturalWidth||$('canvas',art))return;
 const layer=document.createElement('canvas'),ctx=layer.getContext('2d'),step=6;
 const w=Math.ceil(art.offsetWidth/step),h=Math.ceil(art.offsetHeight/9);
 layer.width=w*step;layer.height=h*9;
 ctx.drawImage(img,0,0,w,h);
 let pixels;
 try{pixels=ctx.getImageData(0,0,w,h).data}catch{return}
 ctx.fillStyle='#fbfaf7';ctx.fillRect(0,0,layer.width,layer.height);
 ctx.font='9px monospace';
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=(j*w+i)*4, v=(pixels[k]+pixels[k+1]*2+pixels[k+2])/4;
  ctx.fillStyle='rgb('+pixels[k]*.7+','+pixels[k+1]*.7+','+pixels[k+2]*.7+')';
  ctx.fillText('@#MW82?+:. '[Math.floor(v/24)],i*step,j*9+8);
 }
 art.append(layer);
 const anim=layer.animate([{opacity:0},{opacity:.73,offset:.21},{opacity:0}],{duration:520});
 anim.onfinish=()=>layer.remove();
}

// The address of a project is shareable. Back restores the previous place.
const project=$('#case'),search=$('#search');
function openProject(w){
 if(search.open)search.close();
 const pool=works.filter(a=>activeTag===-1||a.tags.includes(activeTag));
 const next=pool.length>1&&pool.includes(w)?pool[(pool.indexOf(w)+1)%pool.length]:works[(works.indexOf(w)+1)%works.length];
 $('article',project).innerHTML=`
 <figure><img src="assets/${w.art}.webp" alt="${w.title}概念插画"><figcaption>AI 概念插画 · 非项目实拍</figcaption></figure>
 <section><small>${w.org}　/　${w.date}</small><h2 id="case-name">${w.title}</h2>
 <b>${w.role}</b><p class="lead">${w.lead}</p>
 <div class="facts">${w.facts.split(',').map(pair=>{const [v,label]=pair.split('|');return '<div><b>'+v+'</b><span>'+label+'</span></div>'}).join('')}</div>
 ${w.sections.map(([t,p])=>'<h3>'+t+'</h3><p>'+p+'</p>').join('')}
 ${w.url?'<a class="external" target="_blank" rel="noopener" href="'+w.url+'">在 GitHub 查看开源项目 ↗</a>':''}
 <a class="next-case" href="${titleLink(next)}">下一个项目 · ${next.title} ${svg('arrow')}</a></section>`;
 if(!project.open)project.showModal();
 project.scrollTop=0;
}
function route(){
 const w=works.find(a=>titleLink(a)===location.hash);
 if(w)openProject(w);
 else if(project.open) project.close();
}
function closeCase(){
 if(history.state?.fromProjectLink)history.back();
 else{history.replaceState(null,'','#works');project.close();$('#works').scrollIntoView()}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(a.hash.startsWith('#project/')){
  e.preventDefault();
  if(project.open)history.replaceState(history.state,'',a.hash);
  else history.pushState({fromProjectLink:true},'',a.hash);
  route();
 }else if(search.open)search.close();
});
window.addEventListener('hashchange',route);
route();
for(const d of [search,project]){
 const exit=d===project?closeCase:()=>d.close();
 $('.close',d).onclick=exit;
 d.oncancel=e=>{e.preventDefault();exit()};
 d.onclick=e=>{if(e.target===d && (e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))exit()};
}
const menu=$('#menu'),nav=$('#nav');
function showMenu(on){
 nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);
 menu.setAttribute('aria-label',on?'收起导航':'展开导航');
}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))showMenu(false);
 if(e.target.closest('a[href="#works"]')&&activeTag!==-1)renderWorks(-1);
});
const navLinks=$$('nav a');
function navState(){
 const here=navLinks.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.36).pop()||navLinks[0];
 navLinks.forEach(a=>a===here?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 $('.ask-float').hidden=$('.identity').getBoundingClientRect().bottom>80||$('footer').getBoundingClientRect().top<innerHeight-25;
}
addEventListener('scroll',navState,{passive:true});navState();

// Local résumé retrieval; no network, no conversation storage.
const conversation=$('.conversation');
function message(t,cls=''){
 const p=document.createElement('p');p.className=cls;p.textContent=t;conversation.append(p);
 return p;
}
function suggest(list){
 const group=document.createElement('div');
 for(const q of list){
  const b=document.createElement('button');b.textContent=q;b.onclick=()=>ask(q);group.append(b);
 }
 conversation.append(group);
}
const welcome=['介绍一下自己','你在字节做什么？','奔驰的 Agent 怎么评测？','介绍一下智能座舱','有哪些获奖作品？','下载简历'];
function begin(){
 if(!search.open)search.showModal();
 if(!conversation.childElementCount){
  message('你好，我是子龙。这里可以查我的公开简历和项目，点一个问题，或输入你关心的关键词。');
  suggest(welcome);
 }
 $('input',search).focus({preventScroll:true});
}
function link(t,h){
 const a=document.createElement('a');a.href=h;a.textContent=t+' ↗';conversation.append(a);
}
const normal=s=>s.toLowerCase().replace(/[\s，。、？,.?!！]/g,'');
function ask(raw){
 begin();
 const q=normal(raw);if(!q)return;
 const first=message(raw,'question');
 let hits=[];
 if(/联系方式|联系你|邮箱|email|phone|电话|如何联系/.test(q)){
  message('可以邮件联系我，或到 GitHub 查看我公开的项目。');link('2052332756@qq.com','mailto:2052332756@qq.com');link('GitHub','https://github.com/ZILO-Pan');
 }else if(/下载|pdf|查看简历|简历在哪/.test(q)||q==='简历'){
  message('这是我的五页中文简历，包含经历、项目、技能、论文和获奖信息。');link('阅读完整简历','resume.pdf');
 }else if(/自我介绍|介绍一下自己|你是谁|个人简介|你叫什么|^你好$|^hi$|^hello$|介绍一下你自己/.test(q)){
  message('我是潘子龙，毕业于华南理工大学信息与交互设计专业。我在字节跳动做 Agent 与模型评测，曾在奔驰开发企业智能体、在清华大学未来实验室研究多模态交互。我的毕业设计是一套能感知路况的主动式智能座舱。');
  hits=['physical','enterprise','cabin'];
 }else if(/奖|比赛|竞赛/.test(q)){
  message('我的作品获得过广汽丰田全国汽车设计大赛总冠军和数字媒体科技作品竞赛全国三等奖。其他奖项包括 iGEM 全球铜奖、未来设计师省级二等奖和中国国际大学生创新大赛校赛银奖。');hits=['toyota','vr'];
 }else if(/学校|教育|哪.*毕业|专业|大学|学历|本科/.test(q)&&!q.includes('清华')){
  message('2022 年 9 月至 2026 年 6 月，我在华南理工大学读信息与交互设计本科，学习人机交互、深度学习、计算机视觉、嵌入式开发与虚拟现实。');hits=['cabin'];link('关于我','#about');
 }else if(/技能|技术栈|编程语言|工具栈|python|pytorch|javascript|编程/.test(q)){
  message('我的技术栈包括 Python、PyTorch 与 Harbor。智能座舱用到了 FastAPI、WebSocket 和 Three.js，仿真与硬件项目还涉及 CARLA、Unity、C# 和 OpenXR。');link('专业技能','#about');hits=['cabin','vr'];
 }else if(/字节|预训练|评测|数据策略|auto.?bench/.test(q)&&/数据策略|自动化|autobench|质检/.test(q)){
  message('自动化评测方面，我探索让多个 Agent 与行业专家配合，完成题目合成、治理、加难、质检与跑分。我还自建了三套在线质检工作台，把常见质量问题转化为验收标准。');link('工作经历','#experience');hits=['physical','research'];
 }else if(/工作经历|实习经历|工作过|在哪工作|履历/.test(q)){
  message('我在字节跳动负责 Agent 与模型评测，曾在奔驰中国总部实习开发 AI Agent，在清华大学未来实验室研究多模态交互，也在 WalkingRobot 工作室担任科创导师。');link('工作时间线','#experience');
 }else if(/字节|bytedance|seed/.test(q)&&!/数据|预训练|科学|ai4s|具身|工业|框架/.test(q)){
  message('在字节跳动 AI Data & Safety，我与 Seed Model 团队协作，负责工业制造高难 Benchmark 的四期迭代，牵头 CAE 与具身仿真评测，并参与科学任务评测和预训练数据建设。');hits=['physical','research'];link('工作经历','#experience');
 }else if(/奔驰|benz/.test(q)&&/评测|验证|验收/.test(q)){
  message('我把 70 多个合规检查点整理成有预期判断和证据位置的用例，用准确率、召回率、关键错误率、工具调用成功率和异常兜底率做回归验收，再针对检索、计算和调用失败等原因改进系统。');hits=['enterprise'];
 }else{
  const ranked=works.map(w=>{
   const words=[w.title,w.org,...w.keywords.split(' '),...w.tags.map(i=>topics[i])].map(normal);
   let score=words.reduce((n,k)=>n+(k.length>1&&q.includes(k)?k.length*k.length:0),0);
   if(q.length>=2&&normal([w.title,w.org,w.lead,...w.sections.flat()].join('')).includes(q))score+=8;
   return {w,score};
  }).filter(x=>x.score).sort((a,b)=>b.score-a.score);
  if(ranked.length){
   const top=ranked[0].w;
   const signal=normal(raw).replace(/能不能|怎么样|为什么|有哪些|是什么|怎么|如何|做了什么|介绍一下|介绍|你在|你的|关于|你|吗|呢|的/g,'');
   const section=top.sections.find(([t,p])=>signal.length>1 && normal(t+p).includes(signal));
   message(section?section[1]:top.lead);hits=ranked.filter(x=>x.score>=ranked[0].score*.3).slice(0,4).map(x=>x.w.id);
  }else{
   message('没有在公开简历里匹配到这个问题。可以试试下面这些问题，或按方向浏览全部项目。');suggest(welcome.slice(0,4));link('浏览全部项目','#works');
  }
 }
 hits.map(id=>works.find(w=>w.id===id)).forEach(w=>link(w.title,titleLink(w)));
 conversation.scrollTop+=first.getBoundingClientRect().top-conversation.getBoundingClientRect().top-14;
}
$$('form.ask').forEach(f=>f.onsubmit=e=>{e.preventDefault();const field=$('input',f),raw=field.value.trim();field.value='';ask(raw)});
$$('[data-q]').forEach(b=>b.onclick=()=>ask(b.dataset.q));
$('.ask-float').onclick=begin;
if(!/Mac|iPhone|iPad/.test(navigator.platform))$('kbd').textContent='Ctrl K';
addEventListener('keydown',e=>{
 if(e.key==='Escape')showMenu(false);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!project.open){e.preventDefault();begin()}
});

// Badge is suspended by the eyelet; the strap tracks the same moving point.
const badge=$('#badge'), rig=$('.lanyard');
function flip(){
 const state=badge.getAttribute('aria-pressed')!=='true';
 badge.setAttribute('aria-pressed',state);
 $('#turn').innerHTML=svg('rotate')+(state?'返回正面':'点击翻面 · 拖动工牌');
}
$('#turn').onclick=flip;
let isDrag=false,hold=null,x=0,y=0,angle=8,vx=0,vy=0,va=0,raf;
const limit=(a,v,b)=>Math.min(b,Math.max(a,v));
function pose(){
 rig.style.setProperty('--x',x+'px');rig.style.setProperty('--y',y+'px');
 rig.style.setProperty('--tilt',angle+'deg');
 rig.style.setProperty('--lean',Math.atan2(42-x,Math.max(38,rig.offsetHeight*.5-badge.offsetHeight*.42+y))*180/Math.PI+'deg');
}
function relax(){
 if(hold)return;
 vx=(vx-x*.06)*.82;vy=(vy-y*.09)*.78;va=(va+(8-angle)*.055)*.88;
 x+=vx;y+=vy;angle+=va;
 if(reduced.matches||Math.abs(vx)+Math.abs(vy)+Math.abs(va)+Math.abs(x)+Math.abs(y)+Math.abs(angle-8)<.05){x=y=vx=vy=va=0;angle=8;pose();return}
 pose();raf=requestAnimationFrame(relax);
}
badge.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 cancelAnimationFrame(raf);badge.setPointerCapture(e.pointerId);
 isDrag=false;hold={x:e.clientX-x,y:e.clientY-y,ox:e.clientX,oy:e.clientY};
};
badge.onpointermove=e=>{
 if(!hold||!e.isPrimary)return;
 if(!isDrag&&Math.hypot(e.clientX-hold.ox,e.clientY-hold.oy)<5)return;
 isDrag=true;
 const bound=Math.min(145,rig.offsetWidth*.28);
 x=limit(-bound,e.clientX-hold.x,bound);y=limit(-rig.offsetHeight*.078,e.clientY-hold.y,rig.offsetHeight*.11);
 angle=8-x*.12;pose();
};
badge.onlostpointercapture=()=>{hold=null;relax()};
badge.onclick=e=>{if(!isDrag||e.detail===0)flip();isDrag=false};
const landscapes=[['valley','山谷上空的轨道环与橙衣探索者'],['rail','穿过日落城市的列车'],['orbit','月面基地与地球']];
let sceneIndex=0;
function scene(dir){
 sceneIndex=(sceneIndex+dir+3)%3;
 const [file,alt]=landscapes[sceneIndex], img=$('.picture img');
 img.src='assets/'+file+'.webp';img.alt=alt;$('.edition').textContent='ZP – '+num(sceneIndex+1);
 if(badge.getAttribute('aria-pressed')==='true')flip();
 if(!reduced.matches){cancelAnimationFrame(raf);va=dir*1.6;relax()}
}
$('#next').onclick=()=>scene(1);$('#prev').onclick=()=>scene(-1);
addEventListener('resize',pose);
angle=reduced.matches?8:-10;relax();

// A quiet, pointer-responsive topography of glyphs. No animated loading gate.
const field=$('#field'),ctx=field.getContext('2d');
let fieldW,fieldH,mouseX=-500,mouseY=-500,clock=0,visible=true,prev=0;
function sizeField(){
 fieldW=field.clientWidth;fieldH=field.clientHeight;
 const dpr=Math.min(2,devicePixelRatio);
 field.width=fieldW*dpr;field.height=fieldH*dpr;ctx.scale(dpr,dpr);ctx.font='10px monospace';
}
function paint(t){
 ctx.clearRect(0,0,fieldW,fieldH);
 for(let i=-1;i<fieldW/8;i++){
  const u=i*8/fieldW;
  const height=fieldH*(.85+.086*Math.sin(u*10+t)+.068*Math.sin(u*19+t*.3)-.28*u*u);
  for(let j=0;j<fieldH/12+1;j++){
   const x=i*8,y=j*12;
   const diff=y-height,dist=Math.hypot(mouseX-x,mouseY-y);
   const glow=Math.max(0,1-dist/124);
   const v=Math.max(0,1-Math.abs(diff)/105);
   const z=Math.max(0,1-Math.abs(diff+Math.sin(u*11+t)*54+20)/70);
   const noise=.5+.5*Math.sin(i*341+j*1212);
   const level=v*.18+z*.081+glow*.42;
   if(level<.025)continue;
   ctx.fillStyle=glow>.2||u>.77?'#ee6024':'#5a5e56';
   ctx.globalAlpha=level*(.3+.7*noise);
   ctx.fillText('.:+=xo@'[Math.floor((v+z+glow)*2.08*noise)],x,y-glow*13);
  }
 }
 ctx.globalAlpha=1;
}
function tick(t){
 if(!visible||reduced.matches)return;
 if(t-prev>75){prev=t;paint(clock+=.019)}
 requestAnimationFrame(tick);
}
function resetField(){sizeField();paint(clock)}
resetField();addEventListener('resize',resetField);
new IntersectionObserver(([e])=>{
 visible=e.isIntersecting;if(visible)requestAnimationFrame(tick);
}).observe($('#home'));
reduced.addEventListener('change',()=>{if(!reduced.matches)requestAnimationFrame(tick)});
$('#home').onpointermove=e=>{const r=field.getBoundingClientRect();mouseX=e.clientX-r.left;mouseY=e.clientY-r.top};
$('#home').onpointerleave=()=>{mouseX=mouseY=-500};

// Sweep the name through a short type mosaic without changing text width.
function typeSweep(){
 const name=$('h1 .name');
 if(reduced.matches||$('canvas',name)||!visible||!name.animate)return;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const width=canvas.width=Math.ceil(name.getBoundingClientRect().width),height=canvas.height=name.offsetHeight;
 const style=getComputedStyle(name);
 ctx.font=style.fontWeight+' '+style.fontSize+' Geist';ctx.letterSpacing=style.letterSpacing;
 ctx.textBaseline='middle';ctx.fillText('Zilong Pan',0,height*.49);
 const mask=ctx.getImageData(0,0,width,height).data;
 ctx.clearRect(0,0,width,height);
 ctx.font='7px monospace';ctx.letterSpacing='0px';ctx.fillStyle='#262521';
 for(let y=3;y<height;y+=7)for(let x=1;x<width;x+=5){
  if(mask[(y*width+x)*4+3]>45)ctx.fillText('ZILO+×01'[Math.floor(Math.random()*8)],x,y)
 }
 name.append(canvas);
 const time={duration:660,easing:'cubic-bezier(.3,.7,.2,1)'};
 name.animate([{color:'#191a19'},{color:'transparent',offset:.18},{color:'#191a19'}],time);
 canvas.animate([{opacity:0},{opacity:1,offset:.18},{opacity:0}],time).onfinish=()=>canvas.remove();
}
document.fonts.ready.then(typeSweep);
$('h1 .name').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')typeSweep()});
