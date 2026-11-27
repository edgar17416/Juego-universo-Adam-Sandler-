const $=s=>document.querySelector(s);
const DEF={users:{admin:{pass:'admin123',role:'admin'}},scen:[
{id:1,n:'Campo de golf de Happy',e:'⛳',on:1},{id:2,n:'Universidad de Billy',e:'📚',on:1},
{id:3,n:'Estadio del Aguador',e:'🏈',on:1},{id:4,n:'Mundo de Nicky',e:'😈',on:1}],
chars:[{id:1,n:'Happy',p:0,s:{skin:'#f1c27d',hair:'#5a3a1e',shirt:'#e8e8e8',pants:'#2e7d32'}},
{id:2,n:'Billy',p:3,s:{skin:'#e9b988',hair:'#3b2a1a',shirt:'#3f6fb5',pants:'#555'}},
{id:3,n:'Bobby',p:5,s:{skin:'#d9a273',hair:'#222',shirt:'#c0392b',pants:'#ddd'}},
{id:4,n:'Nicky',p:8,s:{skin:'#e07a5f',hair:'#111',shirt:'#6a2c91',pants:'#222'}},
{id:5,n:'Hubie',p:10,s:{skin:'#f1c27d',hair:'#8a6a3a',shirt:'#2e8b57',pants:'#394a6b'}}]};
let DB;try{DB=JSON.parse(localStorage.getItem('sandler'))}catch(e){}
DB=DB||JSON.parse(JSON.stringify(DEF));
// CU003 - Guardar partida: guarda monedas, récords y personajes en localStorage
const save=()=>{try{localStorage.setItem('sandler',JSON.stringify(DB))}catch(e){}};
let U=null,tab='play',game=null;
try{U=sessionStorage.getItem('u')}catch(e){}
if(U&&!DB.users[U])U=null;
const me=()=>DB.users[U];
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2200)}
function spr(s){const c=document.createElement('canvas');c.width=16;c.height=20;const x=c.getContext('2d');
const r=(k,a,b,w,h)=>{x.fillStyle=k;x.fillRect(a,b,w,h)};
r(s.hair,3,0,10,4);r(s.hair,2,3,1,5);r(s.hair,13,3,1,5);r(s.skin,3,3,10,9);r(s.hair,3,3,10,1);
r('#111',5,6,1,2);r('#111',10,6,1,2);r('#111',7,9,3,1);
r(s.shirt,4,12,8,5);r(s.shirt,3,12,1,4);r(s.shirt,12,12,1,4);r(s.skin,3,16,1,1);r(s.skin,12,16,1,1);
r(s.pants,5,17,3,2);r(s.pants,9,17,3,2);r('#222',4,19,4,1);r('#222',9,19,4,1);return c.toDataURL()}
const ch=id=>DB.chars.find(c=>c.id==id);
const selChar=()=>ch(me().sel)||ch(me().unlocked[0])||DB.chars[0];

// ===== CU001 - Iniciar sesión: pantalla de login/registro (jugador y admin). Actores: Jugador, Admin =====
// (render() dibuja todas las pantallas; la parte de login es la primera)
function render(){
 const A=$('#app');
 const head='<div class="banner">UNIVERSO SANDLER</div>';
 if(!U){A.innerHTML=head+`<div class="box"><b>Iniciar sesión</b><br><br>
 <label>Usuario<input id="u" autocomplete="username"></label>
 <label>Contraseña<input id="p" type="password" autocomplete="current-password"></label>
 <div class="row"><button id="li">Entrar</button><button class="g" id="rg">Crear cuenta</button></div>
 <br><small>Admin de prueba: admin / admin123</small></div>
 <div class="grid">${DB.chars.slice(0,5).map(c=>`<div class="c"><img alt="${c.n}" src="${spr(c.s)}"></div>`).join('')}</div>`;
  $('#li').onclick=()=>{const u=$('#u').value.trim(),p=$('#p').value,d=DB.users[u];
   if(!d||d.pass!==p)return toast('Usuario o contraseña incorrectos');login(u)};
  $('#rg').onclick=()=>{const u=$('#u').value.trim(),p=$('#p').value;
   if(u.length<3||p.length<4)return toast('Usuario: 3+ letras. Contraseña: 4+');
   if(DB.users[u])return toast('Ese usuario ya existe');
   DB.users[u]={pass:p,role:'player',coins:0,unlocked:[1],sel:1,best:{}};save();login(u)};
  return}
 const m=me(),adm=m.role==='admin';
 let h=head+`<div class="box row"><span>${U} (${adm?'Admin':'Jugador'})${adm?'':` · 🪙 ${m.coins}`}</span><button class="g" id="out">Salir</button></div>`;
 h+='<div class="tabs">'+(adm?[['adm','Contenido']]:[['play','Explorar'],['chars','Personajes']]).map(([k,n])=>`<button class="${tab==k?'on':''}" data-t="${k}">${n}</button>`).join('')+'</div>';
 if(adm){tab='adm';h+=admView()}else{if(tab=='adm')tab='play';h+=tab=='play'?playView():charsView()}
 A.innerHTML=h;
 $('#out').onclick=()=>{endGame();U=null;try{sessionStorage.removeItem('u')}catch(e){}render()};
 A.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{endGame();tab=b.dataset.t;render()});
 bind()}
// CU001 - Iniciar sesión: abre la sesión del usuario validado
function login(u){U=u;try{sessionStorage.setItem('u',u)}catch(e){}tab=DB.users[u].role=='admin'?'adm':'play';render()}

// ===== CU002 - Explorar películas: lista de escenarios (cada uno con su minijuego). Actor: Jugador =====
function playView(){
 if(game)return `<div class="box"><div class="row"><span>${game.s.e} ${game.s.n}</span><span>⏱ <b id="tm">${game.t}</b> · ⭐ <b id="sc">${game.score}</b></span></div><br>
 <div id="arena"><img class="me" alt="" src="${spr(selChar().s)}"></div><br>
 <div class="row"><button id="sv">Guardar partida</button><button class="r" id="ex">Salir</button></div></div>`;
 const on=DB.scen.filter(s=>s.on);
 return `<div class="box">Elige una película y toca los objetos para ganar monedas.</div><div class="grid">`+
 (on.map(s=>`<div class="c"><div style="font-size:34px">${s.e}</div><p>${s.n}</p><small>${INFO[kind(s)]}</small><small>Récord: ${me().best[s.id]||0}</small><button data-p="${s.id}">Jugar</button></div>`).join('')||'<div class="box">No hay escenarios activos.</div>')+'</div>'}

// ===== CU004 - Desbloquear personajes: tienda de personajes. Actor: Jugador =====
function charsView(){const m=me();
 return `<div class="box">Desbloquea personajes con 🪙 monedas o con pago simulado.</div><div class="grid">`+DB.chars.map(c=>{
 const own=m.unlocked.includes(c.id),sel=selChar().id==c.id;
 return `<div class="c"><img alt="${c.n}" src="${spr(c.s)}"><p>${c.n}</p>`+
 (own?`<button data-s="${c.id}" ${sel?'disabled':''}>${sel?'En uso':'Usar'}</button>`:`<small>$${c.p} USD</small><button data-b="${c.id}">Desbloquear</button>`)+'</div>'}).join('')+'</div>'}

// ===== CU006 - Administrar contenido: el admin gestiona escenarios y precios. Actor: Admin =====
function admView(){
 return `<div class="box"><b>Escenarios</b><br><br>`+DB.scen.map(s=>`<div class="row" style="margin-bottom:8px"><span>${s.e} ${s.n}</span><span><button class="g" data-tg="${s.id}">${s.on?'Ocultar':'Mostrar'}</button> <button class="r" data-ds="${s.id}">X</button></span></div>`).join('')+
 `<br><input id="sn" placeholder="Nombre del escenario"><input id="se" placeholder="Emoji (ej. 🎬)" maxlength="2"><select id="sg"><option value="click">Juego: Toca objetos</option><option value="golf">Juego: Golf</option><option value="quiz">Juego: Examen</option><option value="run">Juego: Carrera</option><option value="whack">Juego: Topos</option></select><button id="sa">Agregar escenario</button></div>
 <div class="box"><b>Precios de personajes (USD)</b><br><br>`+DB.chars.map(c=>`<div class="row"><span>${c.n}</span><input type="number" min="0" value="${c.p}" data-pr="${c.id}" style="width:90px"></div>`).join('')+`</div>`}

function bind(){const A=$('#app');
 A.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>start(+b.dataset.p));
 A.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{me().sel=+b.dataset.s;save();render()});
 A.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>pay(+b.dataset.b));
 A.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{const s=DB.scen.find(x=>x.id==b.dataset.tg);s.on=s.on?0:1;save();render()});
 A.querySelectorAll('[data-ds]').forEach(b=>b.onclick=()=>{DB.scen=DB.scen.filter(x=>x.id!=b.dataset.ds);save();render()});
 A.querySelectorAll('[data-pr]').forEach(i=>i.onchange=()=>{ch(i.dataset.pr).p=Math.max(0,+i.value||0);save();toast('Precio actualizado')});
 const sa=$('#sa');if(sa)sa.onclick=()=>{const n=$('#sn').value.trim();if(!n)return toast('Escribe un nombre');
  DB.scen.push({id:Date.now(),n,e:$('#se').value||'🎬',on:1,g:$('#sg').value});save();render()};
 const sv=$('#sv');if(sv)sv.onclick=()=>{save();toast('Partida guardada')};
 const ex=$('#ex');if(ex)ex.onclick=()=>{endGame();render()}}

// CU002 - Explorar películas: tipo de minijuego de cada escenario
const GT={1:'golf',2:'quiz',3:'run',4:'whack'};
const INFO={golf:'Golf: frena la barra en lo verde',quiz:'Examen: cálculos rápidos',run:'Carrera: esquiva 🧱, toma 🏈',whack:'Topos: toca 😈, evita 😇',click:'Toca los objetos'};
const kind=s=>s.g||GT[s.id]||'click';
function mk(ar,e){const b=document.createElement('button');b.className='t';b.textContent=e;b.style.left=Math.random()*(ar.clientWidth-50)+'px';b.style.top=Math.random()*(ar.clientHeight-90)+'px';b.setAttribute('aria-label','objeto');ar.appendChild(b);return b}
const G={
click(ar){game.ev(()=>{const b=mk(ar,game.s.e);b.onclick=()=>{game.add(1);b.remove()};setTimeout(()=>b.remove(),1100)},600)},
golf(ar){let p=0,d=1,n=0;
 ar.insertAdjacentHTML('beforeend','<div style="position:absolute;top:30px;left:10%;width:80%;height:26px;background:#0d1f38"><div style="position:absolute;left:40%;width:20%;height:100%;background:var(--ok)"></div><div id="bar" style="position:absolute;top:-4px;width:6px;height:34px;background:#fff"></div></div><div id="gi" style="position:absolute;top:90px;width:100%;text-align:center;line-height:2">Tiro 1/5<br>Toca para golpear</div><div id="ball" style="position:absolute;bottom:90px;left:15%;font-size:20px">⚪</div><div style="position:absolute;bottom:90px;right:8%;font-size:24px">⛳</div>');
 game.ev(()=>{p+=d*(1.2+n*.5);if(p>=100||p<=0)d=-d;$('#bar').style.left=p+'%'},16);
 ar.onclick=()=>{if(n>=5)return;const e=Math.abs(p-50),pts=e<10?5:e<20?3:e<35?1:0;game.add(pts);n++;
  $('#ball').style.left=(15+n*13)+'%';
  $('#gi').innerHTML=(pts==5?'¡Perfecto!':pts?'Buen tiro':'Fallaste')+'<br>'+(n<5?`Tiro ${n+1}/5`:'Fin');
  if(n>=5)setTimeout(finish,800)}},
quiz(ar){const q=()=>{const a=2+Math.random()*8|0,b=2+Math.random()*8|0,op=Math.random()<.5,r=op?a+b:a*b;
 const o=[r,r+1+(Math.random()*3|0),r-1-(Math.random()*3|0)].sort(()=>Math.random()-.5);
 ar.innerHTML=`<div style="text-align:center;padding-top:40px;font-size:20px">${a} ${op?'+':'×'} ${b} = ?</div><div class="row" style="padding:40px 10px">${o.map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div>`;
 ar.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{game.add(+x.dataset.v==r?2:-1);q()})};q()},
run(ar){let L=1,o=[];const me=ar.querySelector('.me'),W=()=>ar.clientWidth/3,H=()=>ar.clientHeight;
 const pos=()=>me.style.left=(L+.5)*W()+'px';pos();
 const mv=d=>{L=Math.max(0,Math.min(2,L+d));pos()};
 game.kd=e=>{if(e.key=='ArrowLeft')mv(-1);if(e.key=='ArrowRight')mv(1)};addEventListener('keydown',game.kd);
 ar.insertAdjacentHTML('beforeend','<button id="bl" style="position:absolute;left:4px;top:100px">◀</button><button id="br" style="position:absolute;right:4px;top:100px">▶</button>');
 $('#bl').onclick=()=>mv(-1);$('#br').onclick=()=>mv(1);
 game.ev(()=>{if(Math.random()<.7){const bad=Math.random()<.5,e=document.createElement('div'),ln=Math.random()*3|0;
  e.textContent=bad?'🧱':'🏈';e.dataset.b=bad?1:0;e.dataset.l=ln;
  e.style.cssText=`position:absolute;top:-30px;font-size:26px;width:${W()}px;text-align:center;left:${ln*W()}px;pointer-events:none`;ar.appendChild(e);o.push(e)}
  o=o.filter(e=>{const y=parseFloat(e.style.top)+22;e.style.top=y+'px';
   if(y>H()-100&&y<H()-15&&+e.dataset.l==L){game.add(+e.dataset.b?-3:1);e.remove();return false}
   if(y>H()){e.remove();return false}return true})},220)},
whack(ar){ar.innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px;height:100%">'+[...Array(9)].map(()=>'<div class="hole" style="background:#0d1f38;display:flex;align-items:center;justify-content:center;font-size:34px;cursor:pointer"></div>').join('')+'</div>';
 const H=ar.querySelectorAll('.hole');
 game.ev(()=>{H.forEach(h=>h.textContent='');const h=H[Math.random()*9|0],bad=Math.random()<.3;h.textContent=bad?'😇':'😈';h.onclick=()=>{if(!h.textContent)return;game.add(bad?-2:1);h.textContent=''}},650)}};
// CU002 - Explorar películas: inicia el minijuego del escenario elegido (juegos definidos en G)
function start(id){endGame();const s=DB.scen.find(x=>x.id==id),k=kind(s);
 game={s,t:k=='golf'?30:20,score:0,iv:[]};render();
 game.ev=(f,ms)=>game.iv.push(setInterval(f,ms));
 game.add=v=>{game.score=Math.max(0,game.score+v);$('#sc').textContent=game.score};
 G[k]($('#arena'));
 game.ev(()=>{game.t--;$('#tm').textContent=game.t;if(game.t<=0)finish()},1000)}
function endGame(){if(game){game.iv.forEach(clearInterval);if(game.kd)removeEventListener('keydown',game.kd);game=null}}
// CU003 - Guardar partida: al terminar el juego se suman monedas y se guarda (Explorar <<include>> Guardar partida)
function finish(){if(!game)return;const g=game,m=me();endGame();
 m.coins+=g.score;if(g.score>(m.best[g.s.id]||0))m.best[g.s.id]=g.score;save();render();
 toast(`Fin: ${g.score} puntos, +${g.score} 🪙 (partida guardada)`)}

// ===== CU005 - Realizar pago: confirma la compra (Desbloquear <<include>> Realizar pago) =====
function pay(id){const c=ch(id),m=me(),own=Math.ceil(c.p*10);
 const M=$('#modal');M.style.display='flex';
 $('#mb').innerHTML=`<b>Realizar pago</b><br><br>Personaje: ${c.n}<br>Total: $${c.p} USD<br><br>
 <label>Método<select id="pm"><option value="c">Tarjeta (simulada)</option><option value="p">PayPal (simulado)</option>${m.coins>=own?`<option value="k">${own} 🪙 monedas</option>`:''}</select></label>
 <label>Número / correo<input id="pn" placeholder="4242 4242 4242 4242"></label>
 <small>Pago de práctica: no se cobra dinero real.</small><br>
 <div class="row"><button id="ok">Confirmar</button><button class="g" id="no">Cancelar</button></div>`;
 $('#no').onclick=()=>M.style.display='none';
 $('#ok').onclick=()=>{const k=$('#pm').value;
  if(k=='k')m.coins-=own;else if($('#pn').value.trim().length<4)return toast('Ingresa tu método de pago');
  m.unlocked.push(id);m.sel=id;save();M.style.display='none';render();toast(`¡${c.n} desbloqueado!`)}}
render();
