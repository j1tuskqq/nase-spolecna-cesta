const postup=()=>Number(localStorage.getItem('postup')||0);
function hotovo(cislo){
  localStorage.setItem('postup',Math.max(postup(),cislo+1));
  setTimeout(()=>location.href='mapa.html',800);
}
