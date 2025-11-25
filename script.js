/* script.js — compact mobile-first Game Skill Profiler */

/* ---------- SKILL INFO (drawbacks & tips) ---------- */
const SKILL_INFO = {
  "Strategist": {
    drawback: "May over-plan and be slow to act in fast-changing situations.",
    tip: "Practice rapid decision drills and time-limited scenarios to force quicker choices."
  },
  "Fast Reflexes": {
    drawback: "Can rely too much on reaction, not on planning.",
    tip: "Combine reflex training with deliberate practice of anticipating patterns."
  },
  "Problem Solver": {
    drawback: "Tendency to tunnel-focus on problems and miss the bigger picture.",
    tip: "Practice stepping back and mapping all options before jumping in."
  },
  "Story-Driven Thinker": {
    drawback: "May prioritize narrative context over objective efficiency.",
    tip: "Balance narrative understanding with measurable goals and outcomes."
  },
  "Explorer": {
    drawback: "May get distracted exploring instead of completing objectives.",
    tip: "Set small exploration goals and time-box exploration sessions."
  },
  "Combat Specialist": {
    drawback: "May favor confrontation over alternative solutions; tunnel vision in fights.",
    tip: "Train situational awareness and non-combat problem options."
  },
  "Stealth Specialist": {
    drawback: "Overreliance on stealth can fail in noisy or unpredictable environments.",
    tip: "Practice flexible approaches: stealth + open combat fallback plans."
  },
  "Survivor Mindset": {
    drawback: "Conservative play style may avoid risks and opportunities.",
    tip: "Try calculated risks in safe settings to build adaptive risk-taking skills."
  },
  "Puzzle Analyst": {
    drawback: "May look for complex solutions when simple ones exist.",
    tip: "Practice identifying constraints and pruning unnecessary complexity."
  },
  "Creative Decision Maker": {
    drawback: "Creative but sometimes inconsistent across repeated tasks.",
    tip: "Refine ideas into repeatable processes and test them iteratively."
  }
};

/* ---------- GAMES data (same as earlier) ---------- */
const GAMES = [
  { slug: 'valorant', title: 'Valorant', image: 'https://images.wallpapersden.com/image/wxl-valorant-gaming-poster-2022_85564.jpg', tier: 'competitive',
    skills:[
      { name:'Fast Reflexes', confidence:0.9 },
      { name:'Strategist', confidence:0.82 },
      { name:'Creative Decision Maker', confidence:0.6 }
    ],
    desc:'Tactical Precision'
  },
  { slug: 'gta-v', title: 'GTA V', image: 'https://images.wallpapersden.com/image/wxl-gta-v-grand-theft-auto-v-game_12434.jpg', tier: 'open-world',
    skills:[
      { name:'Strategist', confidence:0.78 },
      { name:'Explorer', confidence:0.72 },
      { name:'Creative Decision Maker', confidence:0.65 }
    ],
    desc:'Criminal Chaos'
  },
  { slug: 'rdr2', title: 'Red Dead Redemption 2', image: 'https://images.wallpapersden.com/image/wxl-2018-game-red-dead-redemption-2-poster_62398.jpg', tier: 'open-world',
    skills:[
      { name:'Explorer', confidence:0.8 },
      { name:'Story-Driven Thinker', confidence:0.75 },
      { name:'Survivor Mindset', confidence:0.68 }
    ],
    desc:'Frontier Justice'
  },
  { slug: 'spiderman-2', title: 'Spider-Man 2', image: 'https://images.wallpapersden.com/image/wxl-spider-man-2023-gaming-logo_91580.jpg', tier: 'action-adventure',
    skills:[
      { name:'Fast Reflexes', confidence:0.8 },
      { name:'Explorer', confidence:0.74 },
      { name:'Creative Decision Maker', confidence:0.6 }
    ],
    desc:'Heroic Agility'
  },
  { slug: 'mk', title: 'Mortal Kombat', image: 'https://images.wallpapersden.com/image/wxl-mortal-kombat-1-gaming-poster_90940.jpg', tier: 'fighting',
    skills:[
      { name:'Combat Specialist', confidence:0.9 },
      { name:'Fast Reflexes', confidence:0.85 }
    ],
    desc:'Brutal Combat'
  },
  { slug: 'elden-ring', title: 'Elden Ring', image: 'https://images.wallpapersden.com/image/wxl-4k-elden-ring-textless-poster_88259.jpg', tier: 'soulslike',
    skills:[
      { name:'Problem Solver', confidence:0.78 },
      { name:'Survivor Mindset', confidence:0.88 },
      { name:'Strategist', confidence:0.7 }
    ],
    desc:'Eternal Struggle'
  },
  { slug: 'last-of-us', title: 'The Last of Us', image: 'https://images.wallpapersden.com/image/wxl-hbo-the-last-of-us-poster_89444.jpg', tier: 'story-driven',
    skills:[
      { name:'Survivor Mindset', confidence:0.88 },
      { name:'Story-Driven Thinker', confidence:0.82 }
    ],
    desc:'Human Survival, Revenge'
  },
  { slug: 'resident-evil 4', title: 'Resident Evil 4', image: 'https://images.wallpapersden.com/image/wxl-resident-evil-4-remake-poster-cool_89562.jpg', tier: 'survival-horror',
    skills:[
      { name:'Problem Solver', confidence:0.8 },
      { name:'Survivor Mindset', confidence:0.8 },
      { name:'Fast Reflexes', confidence:0.68 }
    ],
    desc:'Biohazard Terror'
  },
  { slug: 'ghost-of-tsushima', title: 'Ghost of Tsushima', image: 'https://images.wallpapersden.com/image/wxl-ghost-of-tsushima-2020_68237.jpg', tier: 'action-adventure',
    skills:[
      { name:'Combat Specialist', confidence:0.82 },
      { name:'Strategist', confidence:0.75 },
      { name:'Explorer', confidence:0.7 }
    ],
    desc:'Samurai Honor'
  },
  { slug: 'god-of-war', title: 'God of War', image: 'https://images.wallpapersden.com/image/wxl-god-of-war-4-video-game-poster_62251.jpg', tier: 'action-adventure',
    skills:[
      { name:'Combat Specialist', confidence:0.9 },
      { name:'Story-Driven Thinker', confidence:0.78 }
    ],
    desc:'Mythic Fury'
  },
  { slug: 'shadow-of-tomb-raider', title: 'Shadow of the Tomb Raider', tier: 'action-adventure', image: 'https://images.wallpapersden.com/image/wxl-lara-croft-in-shadow-of-the-tomb-raider_65674.jpg',
    skills:[
      { name:'Explorer', confidence:0.82 },
      { name:'Puzzle Analyst', confidence:0.76 },
      { name:'Stealth Specialist', confidence:0.72 }
    ],
    desc:'Dark Exploration'
  },
   { slug: 'Hell-Blade', title: 'Hellblade', tier: 'action-adventure', image: 'https://images.wallpapersden.com/image/wxl-hellblade-senuas-sacrifice-2018_62620.jpg',
    skills:[
      { name:'Explorer', confidence:0.82 },
      { name:'Puzzle Analyst', confidence:0.76 },
      { name:'Combat Specialist', confidence:0.82 }
    ],
    desc:'Psychic Torment'
  },
  { slug: 'FC-25', title: 'FC-25', tier: 'competitive', image: 'https://images.wallpapersden.com/image/wxl-jude-bellingham-in-ea-sports-fc-25_93023.jpg',
    skills:[
      { name:'"Fast Reflexes', confidence:0.90 },
      { name:'Puzzle Analyst', confidence:0.70 },
      { name:'Creative Decision Maker', confidence:0.82 }
    ],
    desc:'Football Mastery'
  },
  { slug: 'Gothm-Knights', title: 'Gothm Knights', tier: 'story-driven', image: 'https://images.wallpapersden.com/image/wxl-gotham-knights-4k-gaming-poster_92981.jpg',
    skills:[
      { name:'Survivor Mindset', confidence:0.88 },
      { name:'Story-Driven Thinker', confidence:0.82 }
    ],
    desc:'Vigilante Alliance'
  },
  { slug: 'Prince-of-Persia', title: 'Prince of Persia', tier: 'action-adventure', image: 'https://images.wallpapersden.com/image/wxl-prince-of-persia-the-lost-crown-gaming-poster_90741.jpg',
    skills:[
     { name:'Explorer', confidence:0.90 },
      { name:'Puzzle Analyst', confidence:0.85 },
      { name:'Combat Specialist', confidence:0.99 }
    ],
    desc:'Sands Reborn'
  },
  { slug: 'FINALS', title: 'FINALS', tier: 'competitive', image: 'https://images.wallpapersden.com/image/wxl-the-finals-game-character_91952.jpg',
    skills:[
      { name:'Fast Reflexes', confidence:0.20 },
      { name:'Strategist', confidence:0.90 },
      { name:'Creative Decision Maker', confidence:0.55 }
    ],
    desc:'Arena Mayhem'
  },
  { slug: 'COD-MW', title: 'COD MW', tier: 'action-adventure', image: 'https://images.wallpapersden.com/image/wxl-cod-modern-warfare-3-4k-gaming_91504.jpg',
    skills:[
      { name:'Survivor Mindset', confidence:0.88 },
      { name:'Story-Driven Thinker', confidence:0.82 },
      { name:'Fast Reflexes', confidence:0.20 }
    ],
    desc:'Tactical Precision'
  },
  { slug: 'Fortnite', title: 'Fortnite', tier: 'competitive', image: 'https://images.wallpapersden.com/image/wxl-fortnite-mega-city_89838.jpg',
    skills:[
     { name:'Fast Reflexes', confidence:0.80 },
      { name:'Strategist', confidence:0.90 },
      { name:'Creative Decision Maker', confidence:0.70 }
    ],
    desc:'Battle Fortunes'
  },
  { slug: 'Baldurs Gate', title: 'Baldurs Gate', tier: 'action-adventure', image: 'https://images.wallpapersden.com/image/wxl-baldur-s-gate-3-hd-video-game_91113.jpg',
    skills:[
      { name:'Survivor Mindset', confidence:0.88 },
      { name:'Story-Driven Thinker', confidence:0.82 },
      { name:'Fast Reflexes', confidence:0.20 }
    ],
    desc:'Mythic Strategy'
  },
  { slug: 'Cyber-Punk', title: 'CyberPunk', tier: 'story-driven', image: 'https://images.wallpapersden.com/image/wxl-poster-of-cyberpunk-2077-phantom-liberty_90711.jpg',
    skills:[
      { name:'Survivor Mindset', confidence:0.88 },
      { name:'Story-Driven Thinker', confidence:0.82 },
      { name:'Fast Reflexes', confidence:0.20 }
    ],
    desc:'Neon Dystopia'
  }
];

/* ---------- UI references ---------- */
const GRID = document.getElementById('gamesGrid');
const SUBMIT_BTN = document.getElementById('submitBtn');
const RESET_BTN = document.getElementById('resetBtn');
const SELECTED_COUNT = document.getElementById('selectedCount');
const RESULT_PANEL = document.getElementById('resultPanel');
const CLOSE_RESULT = document.getElementById('closeResult');
const BASED_ON = document.getElementById('basedOn');
const SKILLS_CONTAINER = document.getElementById('skillsContainer');
const SUMMARY_TEXT = document.getElementById('summaryText');

const MAX_SELECT = 3;
let selected = new Set();

/* ---------- helpers ---------- */
function el(tag, cls){ const e = document.createElement(tag); if(cls) e.className = cls; return e; }
function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }

/* ---------- render cards compact ---------- */
function createCard(game){
  const card = el('article','card');
  card.dataset.slug = game.slug;

  const img = el('img'); img.src = game.image || 'images/placeholder.jpg'; img.alt = game.title;
  const info = el('div','info');
  const title = el('div','title'); title.textContent = game.title;
  const metaRow = el('div','meta-row');
  const badge = el('div','badge'); badge.textContent = game.tier;
  metaRow.appendChild(badge);
  const desc = el('div','desc'); desc.textContent = game.desc || '';

  info.appendChild(title); info.appendChild(metaRow); info.appendChild(desc);

  card.appendChild(img); card.appendChild(info);

  card.addEventListener('click', () => toggleSelect(game.slug, card));
  return card;
}

function renderGrid(){
  GRID.innerHTML = '';
  GAMES.forEach(g => GRID.appendChild(createCard(g)));
}

/* ---------- selection ---------- */
function toggleSelect(slug, cardEl){
  if(selected.has(slug)){
    selected.delete(slug);
    cardEl.classList.remove('selected');
  } else {
    if(selected.size >= MAX_SELECT){
      cardEl.style.boxShadow = '0 0 0 4px rgba(255,80,80,0.12)';
      setTimeout(()=>cardEl.style.boxShadow='',300);
      return;
    }
    selected.add(slug);
    cardEl.classList.add('selected');
  }
  updateSelectionUI();
}

function updateSelectionUI(){
  SELECTED_COUNT.textContent = selected.size;
  SUBMIT_BTN.disabled = (selected.size === 0);
}

/* ---------- reset & submit ---------- */
RESET_BTN.addEventListener('click', () => {
  selected.clear();
  document.querySelectorAll('.card.selected').forEach(c => c.classList.remove('selected'));
  updateSelectionUI();
  hideResult();
});

SUBMIT_BTN.addEventListener('click', () => {
  if(selected.size === 0) return;
  const chosen = Array.from(selected);
  const chosenGames = GAMES.filter(g => chosen.includes(g.slug));
  const aggregated = aggregateSkills(chosenGames);
  showResult(chosenGames, aggregated);
});

/* ---------- aggregation ---------- */
function aggregateSkills(chosenGames){
  const map = new Map();
  chosenGames.forEach(g => {
    g.skills.forEach(s => {
      const name = s.name;
      if(!map.has(name)) map.set(name, { sum:0, count:0, sources:[] });
      const entry = map.get(name);
      entry.sum += s.confidence;
      entry.count += 1;
      entry.sources.push({ from: g.title, confidence: s.confidence });
    });
  });

  const arr = [];
  map.forEach((v,k) => {
    const avg = v.sum / v.count;
    const boost = Math.min(0.18, 0.06 * (v.count -1));
    const combined = clamp(avg + boost, 0, 1);
    arr.push({
      skill: k,
      score: Math.round(combined * 100),
      rawScore: combined,
      count: v.count,
      sources: v.sources,
      info: SKILL_INFO[k] || { drawback:'No drawback specified.', tip:'No tip available.' }
    });
  });

  arr.sort((a,b) => b.rawScore - a.rawScore);
  return arr;
}

/* ---------- show result ---------- */
function showResult(chosenGames, aggregated){
  RESULT_PANEL.classList.remove('hidden');
  RESULT_PANEL.setAttribute('aria-hidden','false');
  BASED_ON.innerHTML = `Based on: <strong>${chosenGames.map(g=>g.title).join(', ')}</strong>`;

  SKILLS_CONTAINER.innerHTML = '';
  if(aggregated.length === 0){
    SKILLS_CONTAINER.innerHTML = '<p class="muted">No skills available.</p>';
  } else {
    aggregated.forEach(s => {
      const card = el('div','skill-card');

      const row = el('div','skill-row');
      const name = el('div','skill-name'); name.textContent = s.skill;
      const percent = el('div','skill-percent'); percent.textContent = `${s.score}%`;
      row.appendChild(name); row.appendChild(percent);

      // disabled slider to show strength visually
      const slider = el('input','slider'); slider.type='range'; slider.min=0; slider.max=100; slider.value=s.score; slider.disabled=true;

      const meta = el('div','skill-meta');
      const sources = el('div'); sources.innerHTML = `<strong class="muted">Sources:</strong> ${s.sources.map(x=>x.from).join(', ')}`;
      const conf = el('div'); conf.className='muted'; conf.textContent = `${s.count} source(s)`;

      meta.appendChild(sources); meta.appendChild(conf);

      const drawback = el('div','drawback'); drawback.innerHTML = `<strong>Drawback:</strong> ${s.info.drawback}`;
      const tip = el('div','tip'); tip.innerHTML = `<strong>Tip:</strong> ${s.info.tip}`;

      card.appendChild(row);
      card.appendChild(slider);
      card.appendChild(meta);
      card.appendChild(drawback);
      card.appendChild(tip);

      SKILLS_CONTAINER.appendChild(card);
    });
  }

  // summary
  const strengths = aggregated.filter(x=>x.rawScore>=0.75).map(x=>x.skill);
  const develops = aggregated.filter(x=>x.rawScore>=0.5 && x.rawScore<0.75).map(x=>x.skill);
  const weak = aggregated.filter(x=>x.rawScore<0.5).map(x=>x.skill);

  let summary = '';
  if(strengths.length) summary += `<strong>Strengths:</strong> ${strengths.join(', ')}. `;
  if(develops.length) summary += `<strong>Develop:</strong> ${develops.join(', ')}. `;
  if(weak.length) summary += `<strong>Opportunities:</strong> ${weak.join(', ')}. `;
  summary += '<br/><span class="muted">Tip: Try other genres or targeted drills to balance areas.</span>';

  SUMMARY_TEXT.innerHTML = summary;
}

/* ---------- hide result ---------- */
CLOSE_RESULT.addEventListener('click', hideResult);
function hideResult(){ RESULT_PANEL.classList.add('hidden'); RESULT_PANEL.setAttribute('aria-hidden','true'); }

/* ---------- init ---------- */
(function init(){
  renderGrid();
  updateSelectionUI();
})();
