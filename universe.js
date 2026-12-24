// IDs are shared with the areas array on each entry in projects.js.
// Position pairs are percentages from left and top for desktop and phone.
const destinations=[
 {id:'full',name:'Full-stack development',body:'Spiral galaxy',pos:[90,16],mobile:[92,17],
  text:'Follow a feature from the browser through the application to the database. EntryLevelCoder brings all three layers together.',tools:['Java','Spring Boot','MySQL','JavaScript']},
 {id:'front',name:'Frontend development',body:'Blue planet',pos:[54,27],mobile:[18,27],
  text:'I build responsive layouts and interactions for browsing products, comparing options and finding a first job.',tools:['HTML','CSS','JavaScript','Bootstrap']},
 {id:'back',name:'Backend development',body:'Red planet',pos:[62,49],mobile:[26,47],
  text:'The server handles the work behind a job board, from managing accounts to retrieving job listings.',tools:['Java','Spring Boot','Thymeleaf']},
 {id:'data',name:'Databases',body:'Star cluster',pos:[84,38],mobile:[84,37],
  text:'A job board needs to keep profiles, employers and job listings organized as users make changes. Explore that workflow through EntryLevelCoder.',tools:['MySQL','SQL']},
 {id:'security',name:'Cybersecurity',body:'Black hole',pos:[53,62],mobile:[12,67],
  text:'My software security coursework covers Java applications and the risks introduced by their dependencies.',tools:['Java','Maven','OWASP']},
 {id:'ai',name:'Artificial intelligence',body:'Nebula',pos:[65,16],mobile:[38,15],
  text:'I want to explore how a model could explain a prediction and show where it is uncertain.',tools:[]},
 {id:'graphics',name:'Computer graphics',body:'Ringed planet',pos:[92,66],mobile:[85,69],
  text:'I use geometry, texture coordinates and lighting to turn simple shapes into a scene that you can move through.',tools:['C++','OpenGL','GLSL','GLM']},
 {id:'algorithms',name:'Data structures & algorithms',body:'Binary stars',pos:[62,66],mobile:[30,68],
  text:'See how a search tree organizes a course catalog and how game logic tracks the rooms and items in a dungeon.',tools:['C++','Python','Binary search trees']},
 {id:'api',name:'APIs & integrations',body:'Satellite',pos:[78,15],mobile:[59,19],
  text:'OpenGL is a graphics API. My desktop scene uses its rendering pipeline to draw meshes, apply textures and change the camera view.',tools:['OpenGL','GLFW','GLEW']},
 {id:'architecture',name:'Software architecture',body:'Space station',pos:[45,12],mobile:[9,12],
  text:'I want to document how I split a system into components, define their responsibilities and choose how they communicate.',tools:[]}
];
const world=$('#world'),journey=$('#journey'),viewport=$('.viewport');
const related=d=>projects.filter(p=>p.areas?.includes(d.id));
const icon=d=>'<span aria-hidden="true" class="body-icon '+d.id+'"><b></b></span>';
const points=new Map();
let current=null;
function openWorld(){
 if(!world.open)world.showModal();
 world.scrollTop=0;
 $('#returnSky').focus({preventScroll:true});
}
function zoom(d){
 current=d;
 const point=d&&points.get(d.id);
 viewport.classList.toggle('visiting',!!d);
 for(const btn of points.values())btn.classList.toggle('chosen',btn===point);
 if(!point||reduced.matches||sky.classList.contains('paused')){
  sky.style.transform='';return;
 }
 const x=viewport.clientWidth/2-point.offsetLeft;
 const y=viewport.clientHeight/2-point.offsetTop;
 sky.style.transform='scale(3.6) translate('+x+'px,'+y+'px)';
}
function showDirectory(){
 zoom(null);
 $('#directory').hidden=true;
 journey.innerHTML='<div class="label">Engineering universe</div><h2 id="heading">All destinations</h2><div class="routes"></div>';
 const routes=journey.querySelector('.routes');
 for(const d of destinations){
  const count=related(d).length;
  const row=document.createElement('button');
  row.innerHTML=icon(d)+'<div>'+d.name+'<small>'+(count?count+' project'+(count===1?'':'s'):'On the horizon')+'</small></div>';
  row.onclick=()=>visit(d);
  routes.append(row);
 }
 openWorld();
}
function visit(d){
 const list=related(d);
 $('#directory').hidden=false;
 journey.innerHTML=`<div class="worldtitle">${icon(d)}<div><div class="label">${d.body}</div><h2 id="heading">${d.name}</h2></div></div>
 <p>${d.text}</p>${tags({tags:d.tools})}
 <h3>${list.length?'Explore the work':'On the horizon'}</h3><div class="worklist"></div>`;
 const work=journey.querySelector('.worklist');
 if(!list.length)work.innerHTML='<p>Future projects in this area will appear here.</p>';
 for(const p of list){
  const card=document.createElement('button');
  card.innerHTML=`<img alt="" src="${picture(p.images[0])}"><div>${p.name}<small>${p.summary}</small></div><span aria-hidden="true">↗</span>`;
  card.onclick=()=>openProject(p);
  work.append(card);
 }
 zoom(d);
 openWorld();
}
for(const d of destinations){
 const point=document.createElement('button');
 const [x,y]=d.pos,[mx,my]=d.mobile;
 point.className='point'+(related(d).length?'':' future');
 point.style.cssText=`--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%`;
 point.dataset.align=x>80?'right':'center';
 point.dataset.phone=mx>66?'right':mx<36?'left':'center';
 point.setAttribute('aria-label',d.name);
 point.setAttribute('aria-haspopup','dialog');
 point.innerHTML=icon(d)+'<span class="tip">'+d.name+'</span>';
 point.onclick=()=>visit(d);
 $('#destinations').append(point);
 points.set(d.id,point);
}
$('#atlas').onclick=showDirectory;
$('#directory').onclick=showDirectory;
$('#returnSky').onclick=()=>world.close();
world.onclick=e=>{if(e.target===world)world.close()};
world.onclose=()=>zoom(null);
window.addEventListener('resize',()=>{if(current)zoom(current)});
