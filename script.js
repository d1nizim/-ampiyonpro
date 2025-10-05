// script.js - Frontend logic connecting to Netlify Functions
const API = {
  calendar: '/.netlify/functions/matchCalendar',
  search: '/.netlify/functions/searchMatches',
  createBet: '/.netlify/functions/createBet'
};

const matchesEl = document.getElementById('matches');
const betContainer = document.getElementById('bets');
const searchInput = document.getElementById('searchInput');
const btnSearch = document.getElementById('btnSearch');
const btnCreateBet = document.getElementById('btnCreateBet');
let selections = [];

async function fetchCalendar(sport='football', range='today'){
  try{
    const res = await fetch(`${API.calendar}?sport=${sport}&range=${range}`);
    if(!res.ok) throw new Error('Takvim alınamadı');
    const data = await res.json();
    renderMatches(data.matches || data);
  }catch(err){
    console.error(err);
    matchesEl.innerHTML = '<div class="error">Maç bilgisi alınamıyor.</div>';
  }
}

function renderMatches(list){
  matchesEl.innerHTML = '';
  const tpl = document.getElementById('match-template');
  list.forEach(m=>{
    const node = tpl.content.cloneNode(true);
    node.querySelector('.home').textContent = m.home_team || m.home;
    node.querySelector('.away').textContent = m.away_team || m.away;
    node.querySelector('.league').textContent = m.league || m.competition || m.sport;
    node.querySelector('.time').textContent = new Date(m.start_time || m.utc || Date.now()).toLocaleString();
    const btn = node.querySelector('button.add');
    btn.addEventListener('click', ()=> addToBet(m));
    matchesEl.appendChild(node);
  });
}

function addToBet(match){
  // simple default selection with synthetic odd
  const selection = {
    match_id: match.id || (match.home+'_'+match.away+'_'+(match.start_time||Date.now())),
    home: match.home_team || match.home,
    away: match.away_team || match.away,
    odd: (Math.random()*2 + 1).toFixed(2)
  };
  selections.push(selection);
  updateBetsUI();
}

function updateBetsUI(){
  betContainer.innerHTML = '';
  selections.forEach((s, i)=>{
    const div = document.createElement('div');
    div.className = 'bet-item';
    div.innerHTML = `<div>${s.home} — ${s.away}</div><div>${s.odd} <button data-i="${i}" class="remove">x</button></div>`;
    betContainer.appendChild(div);
  });
  // attach remove
  document.querySelectorAll('.remove').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const i = parseInt(e.target.getAttribute('data-i'));
      selections.splice(i,1);
      updateBetsUI();
    });
  });
}

btnSearch.addEventListener('click', async ()=>{
  const q = searchInput.value.trim();
  if(!q) { fetchCalendar(); return; }
  try{
    const res = await fetch(API.search, {method:'POST',body: JSON.stringify({q}), headers:{'Content-Type':'application/json'}});
    const data = await res.json();
    renderMatches(data.matches || data || []);
  }catch(err){
    console.error(err);
    alert('Arama hatası');
  }
});

btnCreateBet.addEventListener('click', async ()=>{
  const stake = parseFloat(document.getElementById('stake').value || 0);
  if(!selections.length || !stake){ alert('Kupon ve iddia giriniz'); return; }
  try{
    const res = await fetch(API.createBet, {method:'POST', body: JSON.stringify({ user_id: 'anon', selections, stake }), headers:{'Content-Type':'application/json'}});
    const data = await res.json();
    if(data && data.success){ alert('Kupon oluşturuldu: #' + (data.bet && data.bet.id || '—')); selections = []; updateBetsUI(); }
    else alert('Kupon oluşturulamadı');
  }catch(err){
    console.error(err);
    alert('Sunucu hatası');
  }
});

// initial load
fetchCalendar();
