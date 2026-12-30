'use strict';
// 兼容仍缓存着旧目录或下载按钮的入口。
const oldEntry=document.querySelector('#people .downloads>a');
const oldPoster=document.querySelector('#honor-05 img[src="art/poster05.webp"]');
if(oldEntry) oldEntry.remove();
if(location.protocol==='https:' && (oldPoster || (oldEntry && !document.querySelector('#roll')))){
  const latest=new URL(location.href);
  if(latest.searchParams.get('v')!=='4'){
    latest.searchParams.set('v','4');
    location.replace(latest.href);
  }
}
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const menu=$('.menu');
function showMenu(on){menu.setAttribute('aria-expanded',on);$('nav').classList.toggle('open',on);menu.setAttribute('aria-label',on?'关闭目录':'展开目录')}
menu.onclick=()=>showMenu(!$('.open'));document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
let mi=11;
const num=n=>n.toLocaleString('zh-CN');
function calendar(n){
 mi=(n+12)%12;
 const [date,title,prose,main,hf]=monthData[mi];
 $$('#months [data-month]').forEach((b,i)=>b.setAttribute('aria-pressed',i===mi));
 $('#date').textContent=date;$('#amt').textContent=(mi+1)+' 月共 '+num(main+hf)+' 条';
 $('#monthtext').innerHTML='<h3>'+title+'</h3><p>'+prose+'</p>';
 $('#split').textContent='主群 '+num(main)+(hf?'  ·  合肥 '+num(hf):' 条');
}
$$('[data-month]').forEach((b,i)=>{b.onclick=()=>calendar(i);b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();calendar(mi+(e.key==='ArrowLeft'?-1:1));$$('[data-month]')[mi].focus()}}});
$$('[data-dir]').forEach(b=>b.onclick=()=>calendar(mi+Number(b.dataset.dir)));calendar(11);
let score=0;
function ask(i){
 const q=$('.question'),last=i===questions.length;
 if(i===0)score=0;
 const head='<div class="qtop">'+(last?'本轮答完':'第 '+(i+1)+' / '+questions.length+' 题　·　'+questions[i][0])+'<span>答对 '+score+' 题</span></div>';
 if(last){
  q.innerHTML=head+'<h3>四道题，答对了'+['零','一','两','三','四'][score]+'道。</h3><p>'+(score===4?'这回轮到你出题了。记得留个提示，别把大伙儿全难住了。':'见了老朋友，聊两句，说不定就想起来了。')+'</p><button class="primary">再答一回 ↻</button>';
  q.querySelector('button').onclick=()=>ask(0);return;
 }
 const [,text,answers,ok,note]=questions[i];
 q.innerHTML=head+'<h3>'+text+'</h3><div class="options">'+answers.map((a,k)=>'<button><i>'+('ABC'[k])+'</i>'+a+'</button>').join('')+'</div><div class="feedback"></div>';
 $$('.options button').forEach((b,k)=>b.onclick=()=>{
   if(k===ok)score++;
   $$('.options button').forEach((x,j)=>{x.disabled=true;if(j===ok)x.classList.add('correct');else if(j===k)x.classList.add('miss')});
   $('.qtop span').textContent='答对 '+score+' 题';
   $('.feedback').innerHTML='<p><strong>'+(ok===k?'答对了！':'当时的答案是'+answers[ok]+'。')+'</strong>'+note+'</p><button class="primary">'+(i===3?'看看成绩':'下一题')+' →</button>';
   $('.feedback button').onclick=()=>{ask(i+1); if(q.getBoundingClientRect().top<5)q.scrollIntoView({block:"start",behavior:"instant"})}
 });
}
ask(0);
const modal=$('#reader'),poster=$('.spread img');let pi=0;
function read(i){
 pi=(i+11)%11;const no=String(pi).padStart(2,'0');
 const path=pi?$('#honor-'+no+' img').src:'art/poster00-g.webp';
 $('#pn').textContent=pi?$('#who-'+no).textContent:'年度十大人物';
 poster.src=path;poster.alt=$('#pn').textContent+' · 海报';
 $('.pager a').href=pi?'#honor-'+no:'#roll';
 $('.pager a').textContent=pi?'读颁奖词':'人物目录';
 if(!modal.open){modal.showModal();document.body.classList.add('reading')}
 $('.spread').scrollTop=0;
}
$$('[data-id]').forEach(b=>b.onclick=()=>read(+b.dataset.id));
$('.pager a').onclick=()=>modal.close();
$('.x').onclick=()=>modal.close();modal.addEventListener('close',()=>document.body.classList.remove('reading'));
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
$('.prev').onclick=()=>read(pi-1);$('.next').onclick=()=>read(pi+1);
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false);if(!modal.open)return;if(e.key==='ArrowRight')read(pi+1);if(e.key==='ArrowLeft')read(pi-1)});
let t;$('.spread').addEventListener('touchstart',e=>{t=e.touches.length===1?e.touches[0]:null},{passive:true});
$('.spread').addEventListener('touchend',e=>{if(!t||e.touches.length)return;let x=e.changedTouches[0].clientX-t.clientX,y=e.changedTouches[0].clientY-t.clientY;if(Math.abs(x)>70&&Math.abs(x)>Math.abs(y)*2)read(pi+(x<0?1:-1));t=null},{passive:true});
