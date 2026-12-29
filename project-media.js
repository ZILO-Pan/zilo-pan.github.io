// Public illustrations of the project narratives. No private footage or evaluation logs.
const projectFilms = {
 physical: ['assembly','assembly','00:07','轴承组件的拆解与装配 · 三维示意，非评测原题'],
 cabin: ['cabin-film','display','00:16','Active Cabin OS · 界面设计、硬件原型与体验现场剪辑'],
 enterprise: ['routes','routes','00:07','任务的分流与汇合 · 协作过程示意，非内部数据'],
 vr: ['signal','signal','00:07','脑电交互概念动画 · 非实测波形']
};

// The visual sequence follows the original text in projects.js.
const imagePanel=(image,caption,fit='cover')=>({image,caption,fit});
const flowPanel=(left,branches,right,caption)=>({left,branches,right,caption});
const panels = {
 physical:[
  imagePanel('arm','工业装配场景 · AI 概念插画'),
  flowPanel('任务执行',['程序校验','轨迹评审'],'对比判分','两种验证方式如何互补'),
  flowPanel('仿真任务',['空间理解','动态预测','长程操作','多机协同'],'能力评测','具身仿真中的四个观察维度')
 ],
 cabin:[
  imagePanel('display','三联屏交互界面设计','contain'),
  flowPanel('服务计划',['导航','空调','座椅','氛围灯'],'车内反馈','一句话如何触发多个车内服务'),
  imagePanel('prototype','方向盘与座舱原型 · 实拍','contain'),
  imagePanel('driver','原型体验现场 · 实拍','contain')
 ],
 enterprise:[
  imagePanel('network','跨部门协作 · AI 概念插画'),
  flowPanel('主控 Agent',['规则检索','证据查询','数理计算'],'人工复核','任务分派与核验'),
  flowPanel('错误归因',['检索缺失','规则冲突','计算错误','调用失败'],'回归用例','部分错误类型与回归验证')
 ],
 research:[
  flowPanel('实验任务',['任务执行','过程观察'],'能力评测','实验类任务评测'),
  flowPanel('数据寻源',['训练语料','评测问题'],'检查重叠','训练与评测数据的边界')
 ],
 toyota:[
  flowPanel('用户状态',['脑电','视觉','语音'],'座舱助手','三种输入模态'),
  imagePanel('cabin','车载交互与视觉反馈 · AI 概念插画')
 ],
 lunar:[
  imagePanel('orbit','月面作业环境 · AI 概念插画'),
  flowPanel('手势输入',['骨骼数据','视觉理解','语境意图'],'融合识别','同一个手势的三层信息')
 ],
 vr:[
  imagePanel('vr','VR 脑电交互 · AI 概念插画'),
  flowPanel('用户测试',['行为埋点','可用性观察','NASA-TLX'],'调整映射','检查误触发与使用负荷')
 ],
 drone:[
  {clip:'field',caption:'航拍视角示意 · Pexels 素材，非系统录屏'},
  flowPanel('控制器',['输入映射','飞行控制'],'虚拟飞行','从控制器到仿真环境')
 ]
};

function diagram({left,branches,right,caption}){
 const count=branches.length;
 const path=(x1,y1,x2,y2)=>{
  const d='M'+x1+' '+y1+' C'+(x1+58)+' '+y1+' '+(x2-58)+' '+y2+' '+x2+' '+y2;
  return '<path class="track-line" d="'+d+'"/><path class="trace" d="'+d+'" pathLength="100"/>';
 };
 const node=(x,y,t,center)=>'<g transform="translate('+x+' '+y+')"><rect x="-73" y="-31" rx="31" width="146" height="62" class="'+(center?'source':'end-node')+'"/><text y="8" text-anchor="middle">'+t+'</text></g>';
 const rows=branches.map((label,i)=>[label,210+(i-(count-1)/2)*92]);
 return '<svg class="flow" viewBox="0 0 680 420" role="img" aria-label="'+caption+'，'+left+'，'+branches.join('、')+'，'+right+'">'+
  rows.map(([,y],i)=>'<g style="--delay:'+(-i*.37)+'s">'+path(161,210,267,y)+path(413,y,519,210)+'</g>').join('')+
  node(88,210,left)+node(592,210,right)+rows.map(([t,y])=>node(340,y,t,true)).join('')+'</svg>';
}
function chapterPanel(panel,i){
 let content;
 if(panel.image){
  content='<button class="enlarge" aria-label="放大图片，'+panel.caption+'"><img src="assets/'+panel.image+'.webp" style="object-fit:'+panel.fit+'" alt="'+panel.caption+'" loading="lazy"><span>＋</span></button>';
 }else if(panel.clip){
  content='<video data-src="assets/'+panel.clip+'.mp4" preload="none" muted playsinline loop controls poster="assets/'+panel.clip+'.webp" aria-label="'+panel.caption+'"></video>';
 }else content=diagram(panel);
 return '<figure class="panel" data-step="'+i+'"><div class="panel-inner">'+content+'</div><figcaption>'+panel.caption+(panel.branches?' · 流程示意':'')+'</figcaption></figure>';
}
function chapterMarkup(w){
 return '<div class="chapters" style="--count:'+w.sections.length+'">'+w.sections.map(([title,p],i)=>
  '<section class="chapter'+(!i?' current':'')+'" style="--row:'+(i+1)+'">'+
  '<div class="reading"><small>'+num(i+1)+' / '+num(w.sections.length)+'</small><h3>'+title+'</h3><p>'+p+'</p></div>'+
  chapterPanel(panels[w.id][i],i)+'</section>'
 ).join('')+'</div>';
}
