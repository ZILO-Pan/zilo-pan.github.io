'use strict';
const $ = (s,el=document) => el.querySelector(s);
const $$ = (s,el=document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const svg = (id, cls='') => '<svg class="'+cls+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
const num = n => String(n).padStart(2,'0');
const grid = $('#grid');
const indexOfWork = w => num(works.indexOf(w)+1);
const titleLink = w => '#project/'+w.id;
let activeTag = -1;
const filters = $('.filters');
filters.innerHTML=['全部',...topics].map((t,i)=>'<button data-tag="'+(i-1)+'">'+t+'</button>').join('');
function renderWorks(i){
 activeTag=i;
 $$('[data-tag]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tag===i));
 const visible=works.filter(w=>i===-1 || w.tags.includes(i));
 $('#works sup').textContent=num(visible.length);
 grid.innerHTML=visible.map(w=>`
 <a class="work" href="${titleLink(w)}">
 <div class="art"><img loading="lazy" src="assets/${w.id==='cabin'?'display':w.art}.webp" alt=""><small>${indexOfWork(w)} / 08</small></div>
 <div class="desc"><div><small>${w.org}</small><h3>${w.title}</h3><p>${w.summary}</p></div>${svg('arrow','ne')}</div>
 </a>`).join('');
 $$('.art').forEach(el=>el.addEventListener('pointerenter',effect));
}
renderWorks(-1);
$$('[data-tag]').forEach(b=>b.onclick=()=>{
 renderWorks(+b.dataset.tag);
 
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
function caseMedia(w){
 if(w.id==='cabin')return `<figure class="case-cover"><video controls playsinline muted preload="metadata" src="assets/cabin-film.mp4" poster="assets/display.webp" aria-label="Active Cabin OS 静音短片"></video><figcaption>Active Cabin OS　/　项目原型、HMI 设计与现场照片剪辑 · 00:16</figcaption></figure>`;
 return `<figure class="case-cover"><img src="assets/${w.art}.webp" alt="${w.title}概念插画"><figcaption>AI 概念插画 · 非项目实拍</figcaption></figure>`;
}
function openProject(w){
 if(search.open)search.close();
 document.title=w.title+' — 潘子龙 Zilong Pan';
 const pool=works.filter(a=>activeTag===-1||a.tags.includes(activeTag));
 const list=pool.length>1&&pool.includes(w)?pool:works;
 const next=list[(list.indexOf(w)+1)%list.length];
 $('article',project).innerHTML=`
 <div class="case-intro"><div class="byline"><span>${w.org}</span><span>${w.date}</span></div>
 <h2 id="case-name">${w.title}</h2><p>${w.summary}</p><small>${w.role}</small></div>
 ${caseMedia(w)}
 <section class="case-body"><p class="lead">${w.lead}</p>
 <div class="facts">${w.facts.split(',').map(pair=>{const [v,label]=pair.split('|');return '<div><b>'+v+'</b><span>'+label+'</span></div>'}).join('')}</div>
 ${w.sections.map(([t,p])=>'<h3>'+t+'</h3><p>'+p+'</p>').join('')}
 ${w.id==='cabin'?'<div class="gallery">'+[['display','三联屏交互界面设计'],['prototype','座舱硬件原型 · 实拍'],['driver','方向盘与仿真环境 · 体验现场']].map(([img,caption])=>'<figure><img loading="lazy" src="assets/'+img+'.webp" alt="'+caption+'"><figcaption>'+caption+'</figcaption></figure>').join('')+'</div>':''}
 ${w.url?'<a class="external" target="_blank" rel="noopener" href="'+w.url+'">在 GitHub 查看开源项目 ↗</a>':''}
 <a class="next-case" href="${titleLink(next)}"><small>下一个项目</small>${next.title} ${svg('arrow')}</a></section>`;
 if(!project.open)project.showModal();
 project.scrollTo({top:0,behavior:'instant'});
}
const homeTitle=document.title;
project.addEventListener('close',()=>{
 document.title=homeTitle;
 $('video',project)?.pause();
});
const film=$('#film');
$$('[data-film]').forEach(el=>el.onclick=()=>{
 const video=$('video',film);
 if(!video.hasAttribute('src'))video.src='assets/cabin-film.mp4';
 film.showModal();video.currentTime=0;video.play().catch(()=>{});
});
film.onclose=()=>$('video',film).pause();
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
for(const d of [search,project,film]){
 const exit=d===project?closeCase:()=>d.close();
 $('.close',d).onclick=exit;
 d.oncancel=e=>{e.preventDefault();exit()};
 d.onclick=e=>{if(e.target===d && (e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))exit()};
}
const menu=$('#menu'),nav=$('#nav');
function showMenu(on){
 nav.inert=!on;nav.classList.toggle('open',on);menu.textContent=on?'Close':'Menu';menu.setAttribute('aria-expanded',on);
 menu.setAttribute('aria-label',on?'收起导航':'展开导航');
}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
 if(!menu.contains(e.target)&&nav.classList.contains('open'))showMenu(false);
 if(e.target.closest('a[href="#works"]')&&activeTag!==-1)renderWorks(-1);
});
const navLinks=$$('nav a[href^="#"]');
function navState(){
 const here=navLinks.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.36).pop()||navLinks[0];
 navLinks.forEach(a=>a===here?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 const atHome=$('#home').getBoundingClientRect().bottom>$('#mast').offsetHeight*.62;
 $('#mast').classList.toggle('paper',!atHome);
 $('.ask-float').hidden=atHome||$('footer').getBoundingClientRect().top<innerHeight-25;
}
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget)&&e.relatedTarget!==menu)showMenu(false)});
addEventListener('resize',navState);addEventListener('scroll',navState,{passive:true});navState();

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
$$('[data-ask]').forEach(el=>el.onclick=begin);
if(!/Mac|iPhone|iPad/.test(navigator.platform))$('kbd').textContent='Ctrl K';
addEventListener('keydown',e=>{
 if(e.key==='Escape')showMenu(false);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!project.open&&!film.open){e.preventDefault();begin()}
});

