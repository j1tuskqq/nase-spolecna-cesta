const postup=()=>Number(localStorage.getItem('postup')||0);
// soubor, název, úkol, co říká tvoje postavička, číslo zpráv v mobilu
const MISE=[
  ['park.html','🌷 Park','Natrhat 10 kytek','Neboj, začneme zlehka. Natrháš mi kytičku?',0],
  ['kviz.html','💗 Co cítíš?','Upřímně odpovědět','Nemusíš se ničeho bát. Žádná odpověď není špatná.',1],
  ['kavarna.html','☕ Kavárna','Najít všechny dvojice','Dáme si kafe a pexeso.',2],
  ['puzzle.html','🧩 Skládačka','Složit obrázek','Něco se rozsypalo. Pomůžeš mi to složit?'],
  ['otazky.html','💞 Jak mě znáš','Odpovědět na otázky o mně','I když se spleteš, nebudu se zlobit.',3],
  ['melodie.html','🎵 Melodie','Zopakovat melodii','Pamatuješ si naši písničku? Zopakuj to po mně.'],
  ['dest.html','🌧️ Déšť','Pochytat srdíčka','Prší, ale to spolu zvládneme.',4],
  ['darek.html','🎁 Dárek','Najít schovaný dárek','Něco jsem ti schovala. Najdeš to?'],
  ['kino.html','🎬 Kino','Dorazit na naše rande','Věděla jsem, že to dáš.',5]
];
const stranka=location.pathname.split('/').pop();

function hotovo(){
  const i=MISE.findIndex(m=>m[0]==stranka);
  const kytice=document.getElementById('kytice');
  if(kytice)localStorage.setItem('kytky',kytice.textContent);
  if(typeof odpovedi!='undefined'&&stranka=='kviz.html')localStorage.setItem('pocity',JSON.stringify(odpovedi));
  localStorage.setItem('postup',Math.max(postup(),i+1));
  const zpravy=MISE[i][4];
  setTimeout(()=>location.href=zpravy===undefined?'mapa.html':'hra.html?po='+zpravy,800);
}

document.body.insertAdjacentHTML('beforeend','<div class="lista"><a href="index.html">🏠 Menu</a><a href="denik.html">📔 Deník</a></div>');
if(stranka!='mapa.html'){
  document.body.insertAdjacentHTML('beforeend','<div class="lista" style="top:auto;left:auto;right:10px;bottom:10px"><a href="mapa.html">🗺️ Mapa (M)</a></div>');
  addEventListener('keydown',e=>{
    if(e.key.toLowerCase()=='m'&&!/TEXTAREA|INPUT/.test(e.target.tagName))location.href='mapa.html';
  });
}

const mise=MISE.find(m=>m[0]==stranka);
if(mise){
  // mise přes celou obrazovku
  document.head.insertAdjacentHTML('beforeend',`<style>
  .box{width:96vw;max-width:900px;min-height:82vh;display:flex;flex-direction:column;justify-content:center;font-size:20px}
  #pole,#p{height:62vh!important}
  .k{height:17vh;font-size:44px}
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
