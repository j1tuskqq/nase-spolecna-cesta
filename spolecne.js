const postup=()=>Number(localStorage.getItem('postup')||0);
const MISE=[
  ['park.html','🌷 Park','Natrhat 12 kytek','Neboj, začneme zlehka. Natrháš mi kytičku?',0],
  ['kviz.html','💗 Co cítíš?','Upřímně odpovědět','Nemusíš se ničeho bát. Žádná odpověď není špatná.',1],
  ['kavarna.html','☕ Kavárna','Najít všechny dvojice','Dáme si kafe a pexeso.',2],
  ['puzzle.html','🧩 Skládačka','Složit obrázek','Něco se rozsypalo. Pomůžeš mi to složit?'],
  ['otazky.html','💞 Jak mě znáš','Odpovědět na otázky o mně','I když se spleteš, nebudu se zlobit.',3],
  ['melodie.html','🎵 Melodie','Zopakovat melodii','Zopakuj to po mně.'],
  ['dest.html','🌧️ Déšť','Pochytat srdíčka','Prší, ale to spolu zvládneme.',4],
  ['darek.html','🎁 Dárek','Najít schovaný dárek','Něco jsem ti schovala. Najdeš to?'],
  ['kino.html','🎬 Kino','Dorazit na naše rande','Věděla jsem, že to dáš.',5]
];
const stranka=location.pathname.split('/').pop();

// nová hra = smazat všechno z minula
if(stranka=='hra.html'&&!location.search)['srdicka','zapisy','pocity','kytky'].forEach(k=>localStorage.removeItem(k));

// smazání starých datumů z deníku
const stare=localStorage.getItem('zapisy');
if(stare)localStorage.setItem('zapisy',stare.replace(/\\n📅[^"]*/g,''));

// výbuch srdíček a hvězdiček
function ohnostroj(x,y,pocet){
  for(let i=0;i<pocet;i++){
    const e=document.createElement('span');
    e.textContent=['💖','✨','🌸','⭐'][i%4];
    e.style.cssText=`position:fixed;left:${x}px;top:${y}px;z-index:60;pointer-events:none;font-size:${12+Math.random()*16}px`;
    document.body.append(e);
    const u=Math.random()*6.28,d=40+Math.random()*(pocet>10?260:50);
    e.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(u)*d}px,${Math.sin(u)*d}px) rotate(180deg)`,opacity:0}],
      {duration:900,easing:'ease-out',fill:'forwards'}).onfinish=()=>e.remove();
  }
}
addEventListener('pointerdown',e=>ohnostroj(e.clientX,e.clientY,5));

// co se zapíše do deníku po splnění mise
function zapis(){
  const texty={
    'otazky.html':()=>'Správné odpovědi:\n'+Q.map(q=>q[0]+' → '+q[1][q[2]]).join('\n'),
    'melodie.html':()=>'Zopakoval jsi po mně:\n'+rada.map(i=>znaky[i]).join(' '),
    'dest.html':()=>`V dešti jsi chytil:\n💖 srdíčka: ${chyceno['💖']}\n💛 zlatá srdíčka: ${chyceno['💛']}\n💧 kapky: ${chyceno['💧']}`,
    'darek.html':()=>'Našel jsi dárek 🎁\nPočet pokusů: '+[...document.querySelectorAll('#g button')].filter(b=>b.textContent!='🌿').length+'\nUvnitř byla pusa 💋',
    'kino.html':()=>'Dorazil jsi na naše rande do kina 🎬🍿'
  };
  if(!texty[stranka])return;
  const vse=JSON.parse(localStorage.getItem('zapisy')||'{}');
  vse[stranka]=texty[stranka]();
  localStorage.setItem('zapisy',JSON.stringify(vse));
}

let uzHotovo=false;
function hotovo(){
  if(uzHotovo)return;
  uzHotovo=true;
  try{zapis()}catch(e){console.error(e)}
  const i=MISE.findIndex(m=>m[0]==stranka);
  const kytice=document.getElementById('kytice');
  if(kytice)localStorage.setItem('kytky',kytice.textContent);
  if(typeof odpovedi!='undefined'&&stranka=='kviz.html')localStorage.setItem('pocity',JSON.stringify(odpovedi));
  localStorage.setItem('postup',Math.max(postup(),i+1));
  document.body.insertAdjacentHTML('beforeend',`<div id="pohar" style="position:fixed;inset:0;z-index:55;display:flex;align-items:center;justify-content:center;background:#170f3acc"><div class="box"><div style="font-size:80px">🏆</div><h2>Mise splněna!</h2><p>${postup()} z ${MISE.length}</p></div></div>`);
  [0,500,1000].forEach(t=>setTimeout(()=>ohnostroj(innerWidth*(.2+Math.random()*.6),innerHeight*(.2+Math.random()*.4),30),t));
  const zpravy=MISE[i][4];
  const dal=()=>location.href=zpravy===undefined?'mapa.html':'hra.html?po='+zpravy;
  setTimeout(()=>postup()>=MISE.length?dopis(dal):dal(),2200);
}

// finální dopis přes celou obrazovku
function dopis(potom){
  document.getElementById('pohar').remove();
  document.body.insertAdjacentHTML('beforeend',`<div id="dopis" style="position:fixed;inset:0;z-index:57;overflow:auto;display:flex;padding:20px;background:linear-gradient(#0d0b2e,#4a2a70 60%,#b85687)">
  <div id="obsah" style="margin:auto;text-align:center;color:#fff"><div style="font-size:130px;cursor:pointer">💌</div><p style="font-size:24px">Něco pro tebe mám. Klepni.</p></div></div>`);
  const obsah=document.getElementById('obsah');
  obsah.firstElementChild.onclick=()=>{
    obsah.innerHTML=`<div style="max-width:520px;background:#fff6dd;color:#4a2a3a;padding:28px;border-radius:12px;font-size:21px;line-height:1.5;box-shadow:0 0 40px #ff8fd0">
    <h2>Josífku,</h2>
    <p>zvládl jsi úplně všechno. 🥰</p>
    <p>Tuhle hru dostáváš proto, že se na Nový rok neuvidíme. Chtěla jsem, abys mě měl u sebe aspoň takhle.</p>
    <p>Budeš mi chybět. Až budou bouchat ohňostroje, budu myslet na tebe.</p>
    <p>Šťastný nový rok, lásko. Mám tě moc ráda a těším se, až se zase uvidíme. ❤️</p>
    <p>Tvoje Jituš</p>
    <div style="border:3px dashed #c22d7a;border-radius:14px;padding:16px;background:#ffe9f4">
      <div style="font-size:50px">🎟️</div>
      <h2>Kupón na rande</h2>
      <p>Platí na jedno kino a večeři se mnou.</p>
      <p>Termín vybíráš ty. 💕</p>
    </div>
    <button>Mám tě taky rád ❤</button></div>`;
    [...obsah.firstElementChild.children].forEach((el,i)=>{
      el.style.marginBottom='14px';
      el.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:900,delay:i*1500,fill:'backwards'});
    });
    obsah.querySelector('button').onclick=potom;
    [0,700,1400].forEach(t=>setTimeout(()=>ohnostroj(innerWidth*Math.random(),innerHeight*.3,30),t));
  };
}

document.body.insertAdjacentHTML('beforeend','<div class="lista"><a href="index.html">🏠 Menu</a><a href="denik.html">📔 Deník</a></div>');
if(stranka!='mapa.html'){
  document.body.insertAdjacentHTML('beforeend','<div class="lista" style="top:auto;left:auto;right:10px;bottom:10px"><a href="mapa.html">🗺️ Mapa (M)</a></div>');
  addEventListener('keydown',e=>{
    if(e.key.toLowerCase()=='m'&&!/TEXTAREA|INPUT/.test(e.target.tagName))location.href='mapa.html';
  });
}
// ukazatel postupu
document.body.insertAdjacentHTML('beforeend',`<div style="position:fixed;top:12px;right:10px;z-index:50;color:#fff;font-size:13px">${'💖'.repeat(Math.min(postup(),9))}${'🤍'.repeat(Math.max(9-postup(),0))}</div>`);

const mise=MISE.find(m=>m[0]==stranka);
if(mise){
  document.head.insertAdjacentHTML('beforeend',`<style>
  .box{width:96vw;max-width:900px;min-height:78vh;display:flex;flex-direction:column;justify-content:center;font-size:20px}
  #pole,#p{height:58vh!important}
  .k{height:15vh;font-size:44px}
  #uvodmise .box{max-width:440px;min-height:0}</style>`);
  const obr=localStorage.getItem('postava0');
  const okno=document.createElement('div');
  okno.id='uvodmise';
  okno.style.cssText='position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;background:linear-gradient(#171340,#4a2a70 55%,#b85687)';
  okno.innerHTML=`<div class="box"><h2>${mise[1]}</h2>
    <div class="m ja" style="margin:14px auto">${mise[3]}</div>
    ${obr?`<img src="${obr}" alt="" style="width:150px;margin:auto">`:'<div style="font-size:80px">👧</div>'}
    <p>Úkol: ${mise[2]}</p><button>Jdu na to!</button></div>`;
  okno.querySelector('button').onclick=()=>okno.remove();
  document.body.append(okno);
}

setInterval(()=>{
  if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const h=document.createElement('span');
  h.textContent=Math.random()<.85?'✦':'💗';
  h.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-30px;z-index:-1;pointer-events:none;color:#fff3b0;font-size:${8+Math.random()*14}px`;
  document.body.append(h);
  h.animate([{transform:'translate(0,0)'},{transform:'translate(-80px,110vh) rotate(360deg)'}],
    {duration:4000+Math.random()*4000}).onfinish=()=>h.remove();
},250);
