const $=s=>document.querySelector(s);
const modal=$('#project'),nav=$('nav');
const picture=i=>typeof i==='number'?'img/'+i+'.png':i;
const tags=p=>'<div class="tags">'+p.tags.map(x=>'<small>'+x+'</small>').join('')+'</div>';
function gallery(category){
 $('#grid').replaceChildren();
 for(const p of projects){
 if(category!=='All'&&p.category!==category)continue;
 const card=document.createElement('button');
 card.className='card';
 card.innerHTML=`<div class="art ${p.theme||''}"><img loading="lazy" class="${String(p.images[0]).endsWith('.svg')?'full':''}" src="${picture(p.images[0])}" alt=""></div><div class="content"><h3>${p.name} <span>↗</span></h3><p>${p.summary}</p>${tags(p)}</div>`;
 card.onclick=()=>openProject(p);
 $('#grid').append(card);
 }
}
for(const name of new Set(['All',...projects.map(p=>p.category)])){
 const filter=document.createElement('button');
 filter.textContent=name;
 filter.setAttribute('aria-pressed',name==='All');
 filter.onclick=()=>{
 for(const el of $('#filters').children)el.setAttribute('aria-pressed',el===filter);
 gallery(name);
 };
 $('#filters').append(filter);
}
gallery('All');
function openProject(p){
 let i=0;
 const n=p.images.length;
 $('#detail').innerHTML=`<h2 id="title">${p.name}</h2>${tags(p)}<p>${p.story}</p><img id="slide" alt="">${n>1?'<div class="controls"><button aria-label="Previous screenshot">←</button><output></output><button aria-label="Next screenshot">→</button></div>':''}${p.caption?'<p>'+p.caption+'</p>':''}${p.repo?'<a class="more" href="https://github.com/Michael-AngelCevallos/'+p.repo+'">View on GitHub ↗</a>':''}`;
 function show(delta){
 i=(i+delta+n)%n;
 $('#slide').src=picture(p.images[i]);
 $('#slide').alt=p.name+' — '+(p.caption||'Screenshot '+(i+1));
 if(n>1)$('output').textContent=(i+1)+' / '+n;
 }
 if(n>1){
 $('.controls button').onclick=()=>show(-1);
 $('.controls button:last-child').onclick=()=>show(1);
 }
 modal.onkeydown=e=>{if(e.key==='ArrowLeft')show(-1);if(e.key==='ArrowRight')show(1)};
 show(0);modal.showModal();modal.scrollTop=0;
}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function menu(open){nav.classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==$('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function highlight(){
 let active='#home';
 for(const a of nav.children)if($(a.hash).getBoundingClientRect().top<(a.hash==='#skills'?120:innerHeight*.4))active=a.hash;
 for(const a of nav.children)a.classList.toggle('active',a.hash===active);
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
$('#year').textContent=new Date().getFullYear();
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('#email').href.slice(7));$('#copy').textContent='Copied!'}
 catch{const range=document.createRange();range.selectNodeContents($('#email'));range.setEnd($('#email').firstChild,$('#email').href.length-7);getSelection().removeAllRanges();getSelection().addRange(range);$('#copy').textContent='Email selected'}
 setTimeout(()=>$('#copy').textContent='Copy email',2400);
};

// Open the same project dialogs from either the sky or the gallery.
const sky=$('.sky');
for(let i=0;i<125;i++){
 const star=document.createElement('i');
 const size=.7+Math.random()*1.7;
 star.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*80+'%;width:'+size+'px;height:'+size+'px;animation-duration:'+(1.3+Math.random()*3)+'s;animation-delay:-'+Math.random()*5+'s';
 sky.append(star);
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function pauseStars(paused){
 sky.classList.toggle('paused',paused);
 $('#motion').textContent=paused?'▶':'Ⅱ';
 $('#motion').setAttribute('aria-label',paused?'Play stars':'Pause stars');
}
pauseStars(reduced.matches);
reduced.onchange=()=>pauseStars(reduced.matches);
$('#motion').onclick=()=>pauseStars(!sky.classList.contains('paused'));
