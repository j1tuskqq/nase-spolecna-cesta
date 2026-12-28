const postup=()=>Number(localStorage.getItem('postup')||0);
function hotovo(cislo){
  localStorage.setItem('postup',Math.max(postup(),cislo+1));
  setTimeout(()=>location.href='mapa.html',800);
}

// co ho čeká před každou misí (texty si klidně přepiš)
const MISE={
  'park.html':['🌷','Mise 1: Park','Cestou mi natrhej kytici. Ťukni na 10 kytek.'],
   'kviz.html':['💗','Mise 2: Co cítíš?','Odpověz upřímně, žádná odpověď není špatná.'],
  'kavarna.html':['☕','Mise 3: Kavárna','Zahrajeme si pexeso. Najdi všechny dvojice.'],
  'otazky.html':['💞','Mise 4: Jak mě znáš','Pár otázek o mně. Dobře přemýšlej!'],
  'dest.html':['🌧️','Mise 5: Déšť','Chytej srdíčka a vyhni se kapkám.'],
  'kino.html':['🎬','Kino','Dorazil jsi! Čeká tě překvapení.']
};

const mise=MISE[location.pathname.split('/').pop()];
if(mise){
  const okno=document.createElement('div');
  okno.style.cssText='position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:16px;background:#171340ee';
  okno.innerHTML=`<div class="box"><div style="font-size:64px">${mise[0]}</div>
    <h2>${mise[1]}</h2><p style="margin-top:8px">${mise[2]}</p><button>Jdu na to!</button></div>`;
  okno.querySelector('button').onclick=()=>okno.remove();
  document.body.append(okno);
}
