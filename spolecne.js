const postup=()=>Number(localStorage.getItem('postup')||0);
function hotovo(cislo){
  localStorage.setItem('postup',Math.max(postup(),cislo+1));
  setTimeout(()=>location.href='mapa.html',800);
}

// co mu říká tvoje postavička před misí
const MISE={
  'park.html':['Mise 1: Park','Neboj, začneme zlehka. Natrháš mi kytičku? Ťukni na 10 kytek.'],
  'kviz.html':['Mise 2: Co cítíš?','Nemusíš se ničeho bát. Žádná odpověď není špatná, jen buď upřímný.'],
  'kavarna.html':['Mise 3: Kavárna','Dáme si kafe a pexeso. Máš času, kolik chceš.'],
  'otazky.html':['Mise 4: Jak mě znáš','I když se spleteš, nebudu se zlobit. Zkus to!'],
  'dest.html':['Mise 5: Déšť','Prší, ale to spolu zvládneme. Chytej srdíčka.'],
  'kino.html':['Kino','Dorazil jsi! Věděla jsem, že to dáš.']
};

const mise=MISE[location.pathname.split('/').pop()];
if(mise){
  const obr=localStorage.getItem('postava0');
  const okno=document.createElement('div');
  okno.style.cssText='position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:16px;background:#171340ee';
  okno.innerHTML=`<div class="box"><h2>${mise[0]}</h2>
    <div class="m ja" style="margin:14px auto;font-size:19px">${mise[1]}</div>
    ${obr?`<img src="${obr}" alt="" style="width:150px">`:'<div style="font-size:80px">👧</div>'}<br>
    <button>Jdu na to!</button></div>`;
  okno.querySelector('button').onclick=()=>okno.remove();
  document.body.append(okno);
}
