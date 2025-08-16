(function(){
  const $=id=>document.getElementById(id);
  const go=page=>{
    document.querySelectorAll('[data-page]').forEach(sec=>sec.classList.add('hidden'));
    document.getElementById(page).classList.remove('hidden');
  };

  // Nav buttons
  document.querySelectorAll('[data-nav]').forEach(b=>b.addEventListener('click', ()=>go(b.getAttribute('data-nav'))));
  document.getElementById('btnColor').addEventListener('click', ()=>go('gameColor'));
  document.getElementById('btnMascot').addEventListener('click', ()=>go('gameMascot'));
  document.getElementById('btnShop').addEventListener('click', ()=>go('shop'));
  document.getElementById('btnSettings').addEventListener('click', ()=>go('settings'));
  document.getElementById('btnLeaderboard').addEventListener('click', ()=>alert('Leaderboard soon'));

  // Minimal game interactions to avoid errors
  document.getElementById('btnYes').addEventListener('click', ()=>alert('Match!'));
  document.getElementById('btnNo').addEventListener('click', ()=>alert('Not match'));
  document.getElementById('btnYesM').addEventListener('click', ()=>alert('Match!'));
  document.getElementById('btnNoM').addEventListener('click', ()=>alert('Not match'));

  // Simple shop
  const grid=document.getElementById('shopGrid');
  grid.innerHTML = '<div class="shop-item"><div class="emoji">🌈</div><b>Rainbow</b><div class="price">🪙 20</div><button class="btn">Unlock</button></div>';
})();