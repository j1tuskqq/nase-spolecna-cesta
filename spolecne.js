const postup=()=>Number(localStorage.getItem('postup')||0);
function hotovo(cislo){
  // uloží do deníku kytky a odpovědi
  const kytice=document.getElementById('kytice');
  if(kytice)localStorage.setItem('kytky',kytice.textContent);
  if(typeof odpovedi!='undefined'&&cislo==1)localStorage.setItem('pocity',JSON.stringify(odpovedi));
  localStorage.setItem('postup',Math.max(postup(),cislo+1));
  setTimeout(()=>location.href='hra.html?po='+cislo,800);
}
const MISE=[
  ['park.html','🌷 Park','Natrhat 10 kytek','Neboj, začneme zlehka. Natrháš mi kytičku?'],
  ['kviz.html','💗 Co cítíš?','Upřímně odpovědět','Nemusíš se ničeho bát. Žádná odpověď není špatná.'],
  ['kavarna.html','☕ Kavárna','Najít všechny dvojice','Dáme si kafe a pexeso. Máš času, kolik chceš.'],
  ['otazky.html','💞 Jak mě znáš','Odpovědět na otázky o mně','I když se spleteš, nebudu se zlobit.'],
  ['dest.html','🌧️ Déšť','Pochytat srdíčka','Prší, ale to spolu zvládneme.'],
  ['kino.html','🎬 Kino','Dorazit na naše rande','Věděla jsem, že to dáš.']
];
const stranka=location.pathname.split('/').pop();

// tlačítko menu a mapa (i klávesa M)
document.body.insertAdjacentHTML('beforeend','<div class="lista"><a href="index.html">🏠 Menu</a></div>');
if(stranka!='mapa.html'){
  document.body.insertAdjacentHTML('beforeend','<div class="lista" style="top:auto;left:auto;right:10px;bottom:10px"><a href="mapa.html">🗺️ Mapa (M)</a></div>');
  addEventListener('keydown',e=>{
    if(e.key.toLowerCase()=='m'&&!/TEXTAREA|INPUT/.test(e.target.tagName))location.href='mapa.html';
  });
}

// okno před misí
const mise=MISE.find(m=>m[0]==stranka);
if(mise){
  const obr=localStorage.getItem('postava0');
  const okno=document.createElement('div');
   okno.style.cssText='position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;background:linear-gradient(#171340,#4a2a70 55%,#b85687)';
  okno.innerHTML=`<div class="box"><h2>${mise[1]}</h2>
    <div class="m ja" style="margin:14px auto;font-size:19px">${mise[3]}</div>
    ${obr?`<img src="${obr}" alt="" style="width:150px">`:'<div style="font-size:80px">👧</div>'}
    <p>Úkol: ${mise[2]}</p><button>Jdu na to!</button></div>`;
  okno.querySelector('button').onclick=()=>okno.remove();
  document.body.append(okno);
}

// padající hvězdy
setInterval(()=>{
  if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const h=document.createElement('span');
  h.textContent=Math.random()<.85?'✦':'💗';
  h.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-30px;z-index:-1;pointer-events:none;color:#fff3b0;font-size:${8+Math.random()*14}px`;
  document.body.append(h);
  h.animate([{transform:'translate(0,0)'},{transform:'translate(-80px,110vh) rotate(360deg)'}],
    {duration:4000+Math.random()*4000}).onfinish=()=>h.remove();
},250);
