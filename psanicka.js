(()=>{
const PSANI=[
  'Mám ráda tvůj smích. Když se směješ, musím taky.',
  'S tebou je mi dobře. I když jen ležíme a nic neděláme.',
  'Jsi moje oblíbená osoba. Už to tak bude.',
  'Myslím na tebe častěji, než řeknu.',
  'Ty a já, to je nejlepší tým.',
  'Našel jsi všechna psaníčka! Takže teď to víš úplně jistě: mám tě moc ráda. 💗'
];
const nactene=()=>JSON.parse(localStorage.getItem('srdicka')||'[]');

document.head.insertAdjacentHTML('beforeend',`<style>
#posta{position:fixed;inset:0;z-index:58;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;background:#170f3aee;color:#fff}
#obalka{position:relative;width:min(86vw,340px);height:220px;margin-top:120px;perspective:900px;cursor:pointer}
#obalka>div{position:absolute;left:0;right:0}
.zada{top:0;bottom:0;background:#c94575;border-radius:10px}
#obalka .dopis{left:14px;right:14px;top:14px;height:190px;overflow:auto;z-index:2;padding:16px;background:#fff6dd;color:#4a2a3a;font:700 22px/28px Caveat,cursive;border-radius:8px;transition:transform .8s .5s}
.predek{top:0;bottom:0;z-index:3;background:#ff8fb3;border-radius:0 0 10px 10px;clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%);pointer-events:none}
.chlopen{top:0;height:125px;z-index:4;background:#ff6f9c;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .5s,z-index 0s .25s}
#obalka.open .chlopen{transform:rotateX(180deg);z-index:1}
#obalka.open .dopis{transform:translateY(-130px)}
.postovni{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;font-size:54px;line-height:64px}
.postovni span{cursor:pointer}
</style>
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap" rel="stylesheet">`);

function psanicko(i,potom){
  document.body.insertAdjacentHTML('beforeend',`<div id="posta">
  <div id="obalka"><div class="zada"></div><div class="dopis">${PSANI[i]}<br><br>Tvoje Jituš</div><div class="predek"></div><div class="chlopen"></div></div>
  <p id="rada">Klepni na obálku</p><button>Schovat psaníčko</button></div>`);
  const posta=document.getElementById('posta'),obalka=document.getElementById('obalka');
  obalka.onclick=()=>{
    obalka.classList.add('open');
    document.getElementById('rada').textContent='💕';
    ohnostroj(innerWidth/2,innerHeight/2,24);
  };
  posta.querySelector('button').onclick=()=>{posta.remove();if(potom)potom()};
}

// mapa
if(typeof nalezena!='undefined'){
  for(let i=0;i<5;i++){
    const s=document.getElementById('s'+i);
    if(!s)continue;
    s.firstChild.textContent='💌';
    s.setAttribute('font-size','36');
    s.onclick=()=>{
      nalezena.push(i);
      localStorage.setItem('srdicka',JSON.stringify(nalezena));
      s.remove();
      psanicko(i,nalezena.length==5?()=>psanicko(5):null);
    };
  }
}

// deník
if(typeof STRANY!='undefined'){
  const mam=nactene();
  let html=`<h2>💌 Psaníčka</h2><p>Nalezeno ${mam.length} z 5</p><div class="postovni">`;
  for(let i=0;i<5;i++)html+=mam.includes(i)?`<span data-psani="${i}">💌</span>`:'<b>🔒</b>';
  html+='</div>';
  if(mam.length==5)html+='<p style="margin-top:20px">Tajné psaníčko:</p><div class="postovni"><span data-psani="5">💝</span></div>';
  else html+='<p style="margin-top:20px">Hledej je na mapě.</p>';
  STRANY[STRANY.length-1][1]=html;
  addEventListener('click',e=>{
    const o=e.target.closest('[data-psani]');
    if(o)psanicko(Number(o.dataset.psani));
  });
}
})();
