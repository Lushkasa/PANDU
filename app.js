'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icons = {
 external:'<path d="M14 3h7v7m0-7L10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
 phone:'<path d="M7 3 4 4c-2 1 0 8 5 13s11 6 12 4l1-3-6-3-2 2c-3-1-6-4-7-7l2-2z"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 map:'<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15M15 6v15"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 play:'<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 fire:'<path d="M12 2c1 5 6 7 6 12 1-1 2-3 2-5 4 8 0 13-8 13C5 22 2 17 5 10c0 2 2 3 3 3 0-5 3-7 4-11Z"/><path d="M12 14c0 2-3 4-3 6m4-4c2 2 2 4 1 5"/>',
 quake:'<path d="M3 17V5l10-2v14M13 8l6 2v7M6 7v2m4-3v2m-4 4v2m4-3v2M1 19h8l-2 3 9-5-2 3h9"/>',
 apar:'<path d="M8 9h7l1 3v9H7v-9z"/><path d="M10 9V6h3v3m-5-5 6 1 3-2M13 5l5 2 2 6M9 13h5v5H9z"/><circle cx="8" cy="5" r="2"/>',
 smoke:'<path d="M2 7h11c4 0 5-5 1-5M3 12h15c4 0 5 5 1 6M2 17h8c4 0 5 5 1 5"/>',
 book:'<path d="M12 6c-3-2-6-2.5-10-2v15c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v15"/>',
 reset:'<path d="M3 9a9 9 0 1 1 0 7M3 3v6h6"/>'
};
const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
function button(text, action) {
 const el=document.createElement('button');el.type='button';el.textContent=text;el.onclick=action;return el;
}
function tabs(container, entries, select) {
 for (const [key,item] of Object.entries(entries)) {
  const el=button(item.label,()=>select(key));el.dataset.key=key;container.append(el);
 }
}
function pressed(container,key){[...container.children].forEach(el=>el.setAttribute('aria-pressed',el.dataset.key===key));}
const nav=$('#nav'), menu=$('#menu');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Buka menu');}
menu.onclick=()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Tutup menu');}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu();});
const sections=$$('main>section'), links=$$('nav a,.emergency');
function syncNav(){
 const current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.45).at(-1)||sections[0];
 links.forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
addEventListener('scroll',syncNav,{passive:true});syncNav();
const aparPictures=['assets/apar-1.webp','assets/apar-2.webp','assets/apar-3.webp','assets/apar-4.webp'];
function showGuide(key){
 const data=guideTopics[key];pressed($('#topics'),key);
 const guide=$('#guide');
 const steps=key==='apar'
  ? '<ol class="pass-cards">'+data.steps.map(([verb,title,detail],i)=>
   '<li><div class="pass-heading"><span>'+(i+1)+'</span>'+verb+'</div><img class="pass-picture" src="'+aparPictures[i]+'" width="640" height="640" alt="'+title+'"><div class="pass-copy"><h4>'+title+'</h4><p>'+detail+'</p></div></li>').join('')+'</ol>'
  : '<ol class="steps">'+data.steps.map(s=>'<li><b>'+s[0]+'</b>'+s[1]+'</li>').join('')+'</ol>';
 guide.innerHTML='<h3>'+data.title+'</h3>'+(data.intro?'<p>'+data.intro+'</p>':'')+steps;
 if(data.stop){const reminder=document.createElement('p');reminder.className='pass-stop';reminder.textContent=data.stop;guide.append(reminder);}
}
tabs($('#topics'),guideTopics,showGuide);
const topicIcons={api:'fire',gempa:'quake',apar:'apar',asap:'smoke'};
for(const tab of $$('#topics button')){
 tab.insertAdjacentHTML('afterbegin',icon(topicIcons[tab.dataset.key]));
}
showGuide('api');
$$('[data-topic]').forEach(link=>link.onclick=()=>showGuide(link.dataset.topic));

const mapFields={building:$('#building'),floor:$('#floor'),room:$('#room')};
function options(el,items,selected){
 el.replaceChildren(...items.map(([value,label])=>new Option(label,value,false,String(value)===String(selected))));
}
function syncFloors(){
 const {building,floor}=mapFields;
 const count=buildings[building.value].floors;
 options(floor,Array.from({length:count},(_,i)=>[i+1,'Lantai '+(i+1)]),Math.min(Number(floor.value)||3,count));
 syncRooms();
}
function roomCode(i){return mapFields.building.value+'-'+mapFields.floor.value+String(i+1).padStart(2,'0');}
function syncRooms(){
 const {building,room}=mapFields;
 options(room,buildings[building.value].rooms.map((name,i)=>[i,roomCode(i)+' ('+name+')']),room.value||2);
 drawMap();
}
function drawMap(){
 const {building,floor,room}=mapFields;
 const rooms=buildings[building.value].rooms, chosen=Number(room.value), ground=floor.value==='1';
 const east=chosen%4>=2, dir=east?'timur':'barat';
 const target='Tangga ';
 let shapes='<defs><marker id="head" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0 4 2 0 4z" fill="#267347"/></marker></defs>'+
  '<rect x="14" y="120" width="572" height="60" fill="#e1e5d9" stroke="#536350"/>';
 for(const [x,name] of [[14,'Barat'],[520,'Timur']]){
  const center=x+33;
  shapes+='<g class="'+(ground?'exit-door':'stairwell')+'" data-side="'+name.toLowerCase()+'">'+
   '<rect x="'+x+'" y="22" width="66" height="98" fill="#c5dabd" stroke="#425b46"/>'+
   '<g transform="translate('+center+' 53)" fill="none" stroke="#111" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+
   '<path d="M-16 14h8V6h8v-8h8v-8h8"/><path d="M-1-16L-15-2m0-6v6h6"/></g>'+
   '<path d="M'+(center-10)+' 120h20" stroke="#e1e5d9" stroke-width="3"/>'+
   '<text x="'+center+'" y="83" text-anchor="middle">Tangga</text>'+
   '<text x="'+center+'" y="97" text-anchor="middle">'+name+'</text></g>';
 }
 shapes+='<text x="300" y="169" text-anchor="middle">KORIDOR</text><text x="552" y="223" text-anchor="middle">Lift</text><text x="48" y="223" text-anchor="middle">Toilet</text>';
 rooms.forEach((name,i)=>{
  const x=80+i%4*110,y=i<4?22:180,cx=x+55;
  shapes+='<g class="map-room" data-room="'+i+'" tabindex="0" role="button" aria-pressed="'+(i===chosen)+'" aria-label="'+roomCode(i)+' '+name+'"><rect x="'+x+'" y="'+y+'" width="110" height="98" fill="'+(i===chosen?'#f7c69d':'#fffdf5')+'" stroke="#536350"/><text class="room-code" x="'+cx+'" y="'+(y+42)+'" text-anchor="middle">'+roomCode(i)+'</text><text x="'+cx+'" y="'+(y+60)+'" text-anchor="middle">'+name+'</text><path d="M'+(cx-9)+' '+(i<4?120:180)+'h18" stroke="#e1e5d9" stroke-width="4"/></g>';
 });
 [190,410].forEach(x=>{shapes+='<rect x="'+x+'" y="124" width="9" height="14" rx="2" fill="#bb421b"/>';});
 const cx=135+chosen%4*110, cy=chosen<4?103:194, ex=east?553:47;
 const route='M'+cx+' '+cy+'V150H'+ex+'V112';
 shapes+='<g pointer-events="none"><path d="'+route+'" fill="none" stroke="#267347" stroke-width="4" stroke-dasharray="8 3" marker-end="url(#head)"/><circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#192e29"/></g>';
 $('#plan').innerHTML=shapes;
 $$('.map-room').forEach(g=>{
  function pick(){room.value=g.dataset.room;drawMap();$('#plan [data-room="'+room.value+'"]').focus({preventScroll:true});}
  g.onclick=pick;g.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();pick();}};
 });
 $('#origin').textContent=roomCode(chosen)+' ('+rooms[chosen]+')';
 $('#route').innerHTML='<p><b>'+target+dir+'</b></p><ol class="steps"><li>Keluar dari ruangan menuju koridor.</li><li>Ikuti jalur ke '+target.toLowerCase()+dir+'. '+(ground?'Keluar dari gedung.':'Turun ke lantai dasar melalui tangga yang aman.')+'</li><li>Ikuti rambu menuju titik kumpul dan laporkan kehadiranmu.</li></ol>';
}
options(mapFields.building,Object.keys(buildings).map(b=>[b,'Gedung '+b]),'B');syncFloors();
mapFields.building.onchange=syncFloors;mapFields.floor.onchange=syncRooms;mapFields.room.onchange=drawMap;

function setFocus(root){root.querySelector('h3')?.focus({preventScroll:true});}
function choices(root,labels,choose){
 const list=document.createElement('div');list.className='choices';
 labels.forEach((label,i)=>{const el=button('',()=>{
  [...list.children].forEach(b=>b.disabled=true);choose(i,el,list);
 });el.innerHTML='<span class="letter" aria-hidden="true">'+String.fromCharCode(65+i)+'</span><span>'+label+'</span>';list.append(el);});root.append(list);
}
function feedback(root,safe,why,label,go){
 const el=document.createElement('div');el.className='feedback'+(safe?'':' risk');
 el.innerHTML='<b>'+(safe?'Tepat.':'Belum tepat.')+'</b><p>'+why+'</p>';
 const next=button(label,go);next.className='button primary';el.append(next);root.append(el);next.focus({preventScroll:true});
}
let scenario,stage,historyLog;
function updateScore(){
 const correct=historyLog.filter(answer=>answer.safe).length;
 const score=historyLog.length?Math.round(100*correct/historyLog.length):0;
 const pending = historyLog.length === 0;
 $('#score').textContent = pending ? 'Belum ada skor' : score;
 $('#score').classList.toggle('pending', pending);
 $('.score small').hidden = pending;
 $('#meter').value = score;
}
function startScenario(key){scenario=key;stage=scenarios[key].first;historyLog=[];pressed($('#scenarios'),key);showScene();}
function showScene(){
 const root=$('#scene');updateScore();
 if(stage==='end'){
  root.innerHTML='<p class="meta">HASIL SIMULASI</p><h3 tabindex="-1">Latihan selesai</h3><p>'+historyLog.filter(x=>x.safe).length+' dari '+historyLog.length+' keputusanmu aman.</p><ol class="steps">'+historyLog.map(x=>'<li><b>'+x.label+'</b>'+x.reason+'</li>').join('')+'</ol>';return;
 }
 const s=scenarios[scenario].scenes[stage];
 root.innerHTML='<p class="meta">'+s.place+'</p><h3 tabindex="-1">'+s.title+'</h3><img class="scene-art" src="assets/situasi-'+stage+'.webp" alt="'+s.alt+'"><p>'+s.story+'</p>';
 choices(root,s.choices.map(c=>c[0]),(i,el)=>{
  const [label,safe,reason,next]=s.choices[i];el.classList.add(safe?'right':'wrong');historyLog.push({label,safe,reason});updateScore();
  feedback(root,safe,reason,next==='end'?'Lihat hasil':'Lanjutkan',()=>{stage=next;showScene();setFocus(root);});
 });
}
tabs($('#scenarios'),scenarios,startScenario);$('#reset').onclick=()=>{startScenario(scenario);setFocus($('#scene'));};startScenario('api');

let question=0, answers=[];
function showQuiz(){
 const root=$('#quiz');
 if(question===quiz.length){
  const correct=answers.filter((a,i)=>a===quiz[i][2]).length;
  root.innerHTML='<p class="meta">HASIL KUIS</p><h3 tabindex="-1">'+correct+' dari '+quiz.length+' benar</h3><p>'+(correct===quiz.length?'Kamu menjawab semua pertanyaan dengan tepat.':'Tinjau kembali penjelasan untuk pertanyaan yang terlewat.')+'</p>';
  const missed=quiz.filter((q,i)=>answers[i]!==q[2]);
  if(missed.length){const review=document.createElement('ol');review.className='steps';review.innerHTML=missed.map(q=>'<li><b>'+q[0]+'</b>'+q[1][q[2]]+' '+q[3]+'</li>').join('');root.append(review);}
  const reset=button('Ulangi kuis',()=>{question=0;answers=[];showQuiz();setFocus(root);});reset.className='button primary';root.append(reset);return;
 }
 const [title,labels,correct,reason]=quiz[question];
 root.innerHTML='<p class="meta">SOAL '+(question+1)+' DARI '+quiz.length+'</p><div aria-hidden="true" class="progressline">'+quiz.map((_,i)=>'<b class="'+(i<=question?'done':'')+'"></b>').join('')+'</div><h3 tabindex="-1">'+title+'</h3>';
 choices(root,labels,(i,el,list)=>{const safe=i===correct;answers.push(i);list.children[correct].classList.add('right');if(!safe)el.classList.add('wrong');feedback(root,safe,(safe?'':'Jawaban yang tepat: '+labels[correct]+' ')+reason,question===quiz.length-1?'Lihat skor':'Soal berikutnya',()=>{question++;showQuiz();setFocus(root);});});
}
showQuiz();
contacts.forEach(([name,desc,formatted,phone])=>{
 const card=document.createElement('article');card.className='contact';
 card.innerHTML='<h3>'+name+'</h3><p>'+desc+'</p><a class="number" aria-label="Telepon '+name+' '+formatted+'" href="tel:'+phone+'">'+icon('phone')+' '+formatted+'</a>';
 const copy=button('Salin nomor',async()=>{
  try{await navigator.clipboard.writeText(formatted);copy.textContent='Nomor tersalin';}
  catch{const range=document.createRange();range.selectNodeContents(card.querySelector('.number'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);copy.textContent='Nomor dipilih. Gunakan perintah Salin.';}
 });card.append(copy);$('#contacts').append(card);
});
