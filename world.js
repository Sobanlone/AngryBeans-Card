(function(){
var $=function(i){return document.getElementById(i)};
var W={
lab:['laboratory','The floor hums. Benches stand in rows, each holding something half built. Follow the current from bench to bench.',[['Lontrec',18,62,'A local assistant still under construction, with a mission-control interface and proposals for new abilities.'],['Languages',48,28,'Python, JavaScript and C++, kept within arm’s reach. Each was picked up to make something work.'],['Tools',80,58,'Interfaces and utilities: the quiet parts that decide whether an idea can actually be used.']]],
play:['playground','Gravity is a suggestion here. Blocks drift past, and every path ends in another game.',[['Roblox',20,35,'Worlds built from blocks, where an afternoon goes in and a stranger idea comes out.'],['Game ideas',52,70,'Concepts waiting their turn. Some have rules already, others only a mood and a name.'],['Side quests',82,32,'Detours taken for no reason except that they looked fun.']]],
art:['atelier','Ink moves on its own in this room. Sketches lean against the walls and watch whoever walks in.',[['Paranomly',24,40,'The Archive’s reader. A wide hat, a blank mask, a red spiral, and opinions on everything.'],['Creatures',55,68,'Designs that began as a silhouette and refused to stay that simple.'],['Stories',80,30,'The lore that ties a drawing to a world.']]],
records:['records','A single long corridor. Each lamp lights a chapter, in the order it was lived.',[['Identity',15,50,'AngryBean: the name the work is signed with.'],['Lontrec',50,50,'A build still in progress, recorded as it grows.'],['Learning',85,50,'Lessons earned by making things, breaking them and trying again.']]],
unknown:['unknown','No map survives this room. Move slowly: things appear only when you are close.',[['?',22,30,'A note with no author.'],['??',68,66,'A door drawn on a wall. It was not there yesterday.'],['???',84,22,'You found the edge of the index. It continues.']]]};
var css=document.createElement('style');css.textContent=`
.paranom-presence,.world-reader,.world-content{display:none!important}
.map{position:relative;height:420px;margin-top:24px;border:1px solid #ffffff2a;overflow:hidden;background:#07060dcc}
.map svg{position:absolute;inset:0;width:100%;height:100%}
.map path{fill:none;stroke:var(--world-line);stroke-width:2;vector-effect:non-scaling-stroke;stroke-dasharray:8 8;animation:flow 1s linear infinite}
.node{position:absolute;translate:-50% -50%;padding:12px 14px;background:#140f22;color:#fff;border:1px solid var(--world-line);cursor:pointer;font:12px 'Courier Prime',monospace}
.map i{position:absolute;pointer-events:none}
.lab i{width:6px;height:6px;border-radius:50%;background:#b9a4ff;box-shadow:0 0 12px #b9a4ff;animation:spark 3s ease-in-out infinite}
.play i{width:18px;height:18px;border:2px solid #7fb6ee;animation:hop 2.4s ease-in-out infinite alternate}
.art i{width:70px;height:70px;border-radius:50%;background:#b84e9f55;filter:blur(14px);animation:hop 6s ease-in-out infinite alternate}
.records path{stroke-dasharray:1200;animation:draw 3s ease-out both}
.records i{width:2px;height:60px;background:linear-gradient(#e8cd8a,transparent);animation:spark 4s infinite}
.unknown .node{opacity:.04;transition:opacity .4s}.unknown .node:hover,.unknown .node:focus,.unknown .node.near{opacity:1}
.unknown path{opacity:.15}
.note{min-height:4.5em;margin-top:14px;max-width:62ch;line-height:1.7}
@keyframes flow{to{stroke-dashoffset:-16}}@keyframes draw{from{stroke-dashoffset:1200}}
@keyframes spark{50%{opacity:.15;transform:translateY(30px)}}@keyframes hop{to{transform:translate(24px,-40px) rotate(90deg)}}
#para{position:fixed;left:8px;bottom:0;width:130px;z-index:100000;background:none;border:0;cursor:pointer;animation:float 4s ease-in-out infinite}
#para .hat{transform-origin:100px 70px;transition:transform .5s}#para.talk .hat{transform:translateY(-9px) rotate(-8deg)}
#para .eye{transform-origin:center;transform-box:fill-box;animation:blink 5s infinite}
#para .spin{transform-origin:100px 45px;animation:turn 6s linear infinite}#para.talk .spin{animation-duration:.8s}
#para .hand{animation:float 3s ease-in-out infinite}
#bubble{position:fixed;left:140px;bottom:90px;z-index:100000;max-width:min(280px,55vw);padding:12px 14px;background:#f1ecfa;color:#181021;font:italic 13px/1.5 'Libre Baskerville',serif}
#bubble[hidden]{display:none}
@keyframes float{50%{translate:0 -8px}}@keyframes blink{96%{transform:scaleY(.1)}}@keyframes turn{to{rotate:360deg}}
@media(max-width:600px){#para{width:84px}#bubble{left:90px}}
@media(prefers-reduced-motion:reduce){.map *,#para,#para *{animation:none!important}}`;
document.head.appendChild(css);
var p=document.createElement('button');p.id='para';p.setAttribute('aria-label','Paranomly');
p.innerHTML='<svg viewBox="0 0 200 300"><path fill="#050308" stroke="#4d3a70" d="M70 115Q100 100 130 115L165 290L145 265L135 298L118 270L100 300L82 270L65 298L55 265L35 290Z"/><path class="hand" fill="#d9d2ea" d="M48 180l-16 34 9-12-3 26 9-24 3 22 4-28 6-12z"/><path class="hand" fill="#d9d2ea" d="M152 180l16 34-9-12 3 26-9-24-3 22-4-28-6-12z"/><path fill="#e9e5f4" d="M72 74Q100 66 128 74Q130 112 100 138Q70 112 72 74Z"/><g fill="#c4162c"><ellipse class="eye" cx="87" cy="88" rx="9" ry="2.5"/><ellipse class="eye" cx="113" cy="88" rx="9" ry="2.5"/></g><g class="hat"><path fill="#08050c" stroke="#4d3a70" d="M10 74Q55 62 62 62L68 18L82 27Q100 20 118 27L132 18L138 62Q145 62 190 74Q100 90 10 74Z"/><path fill="#2a0610" stroke="#e0203a" d="M76 45Q100 27 124 45Q100 63 76 45Z"/><path class="spin" fill="none" stroke="#ff3048" stroke-width="2" d="M100 45a2 2 0 0 1 4 0a4 4 0 0 1-8 0a6 6 0 0 1 12 0a8 8 0 0 1-16 0a10 10 0 0 1 20 0"/></g></svg>';
var b=document.createElement('div');b.id='bubble';b.hidden=true;b.setAttribute('aria-live','polite');
document.body.append(p,b);
var t,audio;
function say(id){b.textContent=LINES[id];b.hidden=false;p.classList.add('talk');if(audio)audio.pause();audio=new Audio('voice/'+id+'.mp3');audio.play().catch(function(){});clearTimeout(t);t=setTimeout(function(){b.hidden=true;p.classList.remove('talk')},6000)}
var pokes=0,cool;p.onclick=function(){if(document.body.classList.contains('stare'))return;clearTimeout(cool);cool=setTimeout(function(){pokes=0},2500);if(++pokes<3){say('poke');return}pokes=0;b.hidden=true;if(audio)audio.pause();document.body.classList.add('stare');setTimeout(function(){document.body.classList.remove('stare');say('stared')},4500)};
var world=$('wingWorld'),map=document.createElement('div'),note=document.createElement('p'),last;note.className='note';note.setAttribute('aria-live','polite');
world.append(map,note);
function draw(){
 if(world.hidden){last=null;return}
 var k=Object.keys(W).find(function(c){return world.classList.contains(c)});if(!k||k===last)return;last=k;
 var w=W[k],n=w[2];map.className='map '+k;$('worldLead').textContent=w[1];note.textContent='Choose a marker on the map.';
 map.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M'+n.map(function(x){return x[1]+' '+x[2]}).join(' L')+'"/></svg>';
 for(var i=0;i<12;i++){var d=document.createElement('i');d.style.cssText='left:'+(i*8+3)+'%;top:'+(i*37%85)+'%;animation-delay:-'+i*.4+'s';map.appendChild(d)}
 n.forEach(function(x){var m=document.createElement('button');m.className='node';m.textContent=x[0];m.style.left=x[1]+'%';m.style.top=x[2]+'%';m.onclick=function(){note.textContent=x[3];m.classList.add('near')};map.appendChild(m)});
 say(w[0]);
}
map.onpointermove=function(e){map.querySelectorAll('.node').forEach(function(m){var r=m.getBoundingClientRect();m.classList.toggle('near',Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)<110)})};
new MutationObserver(draw).observe(world,{attributes:true,attributeFilter:['class','hidden']});
})();
