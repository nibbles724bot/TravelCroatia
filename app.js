const $ = (s, el = document) => el.querySelector(s);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('hr21.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hr21.' + k, JSON.stringify(v)); } catch { toast('這個瀏覽器不能儲存，關掉後會消失'); } }
};
const state = { start: store.get('start', DEFAULT_START), done: store.get('done', []), checks: store.get('checks', []), notes: store.get('notes', {}), money: store.get('money', {}), rate: store.get('rate', 37), pin: 'zagreb' };
const view = $('#view'), sheet = $('#sheet');
const TABS = { trip: '行程', map: '地圖', prep: '準備', budget: '預算', phrases: '小抄' };
let tab = null, openDay = null, pushed = false;

const regionOf = n => REGIONS.find(r => r.days.includes(n));
const dateOf = n => { const [y, m, d] = state.start.split('-').map(Number); return new Date(y, m - 1, d + n - 1); };
const fmt = d => `${d.getMonth() + 1}/${d.getDate()}（${'日一二三四五六'[d.getDay()]}）`;
const dayNo = kind => DAYS.findIndex(d => d.fee === kind) + 1;

/* 票價依當天日期換季 */
function fee(kind) {
  const m = dateOf(dayNo(kind)).getMonth() + 1;
  const band = m >= 6 && m <= 9 ? 2 : m === 4 || m === 5 || m === 10 ? 1 : 0;
  if (kind === 'plitvice') return { eur: [10, 23, 40][band], note: band === 2 ? `2026 年票價。${m === 9 ? 15 : 16}:00 後入園 €25` : '2026 年票價' };
  if (kind === 'krka') return { eur: [7, 20, 40][band], note: band === 2 ? '2027 年票價。15:00 後入園 €30' : band ? '2027 年票價' : '2027 年票價。冬季沒有接駁船' };
  return { eur: 40, note: '2026 年票價，出發前再確認' };
}
const ferryOk = () => {
  const md = n => { const d = dateOf(n); return (d.getMonth() + 1) * 100 + d.getDate(); };
  return md(14) >= 508 && md(18) <= 1018 && md(14) < md(18);
};

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  (sheet.open ? sheet : document.body).append(t); // dialog 在最上層，提示要放進去才看得到
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2000);
}

const XS = [18, 30, 70, 82, 70, 30];
function trail(r) {
  const H = 108, pts = r.days.map((n, i) => [XS[(n - 1) % 6], i * H + H / 2]);
  let d = `M${pts[0][0]} 0L${pts[0]}`;
  pts.slice(1).forEach(([x, y], i) => { const [px, py] = pts[i]; d += `C${px} ${py + 60} ${x} ${y - 60} ${x} ${y}`; });
  const next = XS[r.days.at(-1) % 6], last = pts.at(-1);
  if (r.days.at(-1) < 21) d += `Q${last[0]} ${last[1] + 40} ${(last[0] + next) / 2} ${r.days.length * H}`;
  return `<div class="trail"><svg viewBox="0 0 100 ${r.days.length * H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>` +
    r.days.map(n => {
      const x = XS[(n - 1) % 6], done = state.done.includes(n);
      return `<button class="stop${x > 50 ? ' flip' : ''}" style="--x:${x}%" data-day="${n}" aria-label="第 ${n} 天，${DAYS[n - 1].title}${done ? '，已上糖霜' : ''}">
        <span class="heart">${heart(n, done)}</span><span class="txt"><small>${fmt(dateOf(n))}</small><strong>${DAYS[n - 1].title}</strong></span></button>`;
    }).join('') + '</div>';
}

const PAGES = {
  trip() {
    const next = DAYS.findIndex((_, i) => !state.done.includes(i + 1)) + 1;
    return `<section class="hero"><h1>點點的克羅埃西亞<br>21 天</h1>${heroArt()}
      <div class="dates"><label>出發日（抵達札格雷布）<input type="date" id="start" value="${state.start}" required></label>
      <p>回程日<b>${fmt(dateOf(21))}</b></p></div></section>
      ${ferryOk() ? '' : '<p class="notice">這個日期可能沒有跳島的高速船。2026 年這條航線只開 5/8 到 10/18，第 14 到 18 天請改查 Jadrolinija 的船班，或調整出發日。</p>'}
      ${next ? `<button class="next" data-day="${next}">${pupSvg()}<span><small>${state.done.length ? `已經上好 ${state.done.length} 顆糖霜，接下來是` : '從這裡出發'}</small><strong>第 ${next} 天：${DAYS[next - 1].title}</strong></span></button>` : ''}
      ${REGIONS.map(r => `<section class="region" style="--c:${r.color}"><header>${scene(r.id)}<div class="sign"><h2>${r.name}</h2><p>${r.line}</p></div></header>${trail(r)}</section>`).join('')}
      <div class="end">${pupSvg()}<p>${next ? '每玩完一天，就幫那顆愛心上糖霜。' : '21 顆愛心都上好糖霜了，點點說謝謝你！'}</p></div>`;
  },
  map() {
    const P = Object.fromEntries(REGIONS.map(r => [r.id, r.map])), kor = [221.3, 294.4];
    const line = (...p) => 'M' + p.map(q => q.join(' ')).join('L');
    const r = REGIONS.find(x => x.id === state.pin);
    const pins = REGIONS.map(x => { const [a, b] = x.map, l = x.label === 'l';
      return `<g class="pin" role="button" tabindex="0" data-pin="${x.id}" aria-pressed="${x.id === state.pin}" aria-label="${x.name}，第 ${x.days[0]} 天起">
        <circle cx="${a}" cy="${b}" r="17" fill="transparent"/><circle class="ring" cx="${a}" cy="${b}" r="13" fill="#FFD04A"/>
        <g transform="translate(${a - 9} ${b - 8.500}) scale(.18)"><path d="${HEART}" fill="#D7263D" stroke="#fff" stroke-width="9"/></g>
        <text x="${a + (l ? -14 : 14)}" y="${b + 4}" text-anchor="${l ? 'end' : 'start'}">${x.pin || x.name}</text></g>`; }).join('');
    return `<header class="page-head"><h1>從北邊一路玩到海的盡頭</h1><p>點地圖上的愛心，看那一站的行程。</p></header>
      <svg class="map" viewBox="-4 0 384 340" role="group" aria-label="克羅埃西亞路線圖">
        <path d="${CROATIA_PATH}" fill="#A8D5A2" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>
        <path d="${line(P.zagreb, [78, 108], P.istria)}M${P.istria.join(' ')}L78 108L124 105L${P.plitvice.join(' ')}L${P.zadar.join(' ')}L${P.krka.join(' ')}L${P.split.join(' ')}" fill="none" stroke="#24364A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="${line(P.split, P.islands, kor, [250, 311], P.dubrovnik)}" fill="none" stroke="#1B7599" stroke-width="3.500" stroke-linecap="round" stroke-dasharray=".1 7"/>
        <circle cx="${kor[0]}" cy="${kor[1]}" r="4.500" fill="#D7263D" stroke="#fff" stroke-width="2"/><text x="229" y="292">科爾丘拉</text>${pins}</svg>
      <div class="legend"><span><svg viewBox="0 0 34 8"><path d="M2 4h30" stroke="#24364A" stroke-width="4" stroke-linecap="round"/></svg>開車</span><span><svg viewBox="0 0 34 8"><path d="M3 4h30" stroke="#1B7599" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 9"/></svg>搭船</span></div>
      <section class="map-card"><h2>${r.name}</h2><p>${r.line}</p><div class="day-links">${r.days.map(n => `<button data-day="${n}">${heart(n, state.done.includes(n))}<span>${DAYS[n - 1].title}</span></button>`).join('')}</div></section>`;
  },
  prep() {
    const all = PREP.flatMap(g => g.items), left = all.filter(i => !state.checks.includes(i[0])).length;
    return `<header class="page-head"><h1>出發前的準備</h1><p id="left">${left ? `還有 ${left} 項` : '全部準備好了，可以出發！'}</p></header>` +
      PREP.map(g => `<section class="group"><h2>${g.h}</h2>${g.items.map(([id, a, b]) => `<label class="check"><input type="checkbox" data-check="${id}" ${state.checks.includes(id) ? 'checked' : ''}><span>${a}${b ? `<small>${b}</small>` : ''}</span></label>`).join('')}</section>`).join('') +
      `<section class="group links"><h2>資料來源</h2><p>2026 年 12 月查詢。票價和船班每年會變，付款前請看官網。</p>${SOURCES.map(([a, u]) => `<a href="${u}" target="_blank" rel="noopener">${a}</a>`).join('')}</section>`;
  },
  budget() {
    return `<header class="page-head"><h1>一個人大概要花多少</h1><p>以兩人同行計算，金額都可以改成你的。</p></header>
      <div class="total"><span>每人合計</span><b id="twd"></b><span id="eur"></span><label for="rate">1 歐元換台幣<input id="rate" type="number" inputmode="decimal" min="1" step="0.1" value="${state.rate}"></label></div>
      <section class="group">${BUDGET.map(([id, name, v, note]) => id === 'parks'
        ? `<div class="money"><span>${name}<small>€${fee('plitvice').eur}、€${fee('krka').eur}、€${fee('walls').eur}，依出發日換算</small></span><span class="amt">€<output>${parks()}</output></span></div>`
        : `<label class="money"><span>${name}<small>${note}</small></span><span class="amt">€<input type="number" inputmode="numeric" min="0" data-money="${id}" value="${state.money[id] ?? v}"></span></label>`).join('')}</section>`;
  },
  phrases() {
    return `<header class="page-head"><h1>克羅埃西亞語小抄</h1><p>中文是近似的讀音，笑著說就會通。</p></header>
      <div class="sos"><a href="tel:112"><span>歐洲緊急電話</span><b>112</b></a><a href="tel:+436643450455"><span>駐奧地利代表處急難救助（兼轄克羅埃西亞）</span><b>+43 664 345 0455</b></a></div>
      <section class="group">${PHRASES.map(([hr, zh, m]) => `<div class="phrase"><strong lang="hr">${hr}</strong><span>${m} <i>${zh}</i></span><button data-say="${hr}" aria-label="播放 ${hr}" hidden>播放</button></div>`).join('')}</section>`;
  }
};
const parks = () => fee('plitvice').eur + fee('krka').eur + fee('walls').eur;
function total() {
  if (tab !== 'budget') return;
  const eur = BUDGET.reduce((s, [id, , v]) => s + (id === 'parks' ? parks() : Number(state.money[id] ?? v) || 0), 0);
  $('#twd').textContent = 'NT$ ' + (Math.round(eur * state.rate / 100) * 100).toLocaleString();
  $('#eur').textContent = '約 €' + eur.toLocaleString();
}
function voices() {
  const v = window.speechSynthesis?.getVoices().find(x => x.lang.toLowerCase().startsWith('hr'));
  document.querySelectorAll('[data-say]').forEach(b => b.hidden = !v);
  return v;
}
window.speechSynthesis?.addEventListener?.('voiceschanged', voices);

function render() {
  view.innerHTML = PAGES[tab]();
  $('#tabs').innerHTML = Object.entries(TABS).map(([k, n]) => `<a href="#${k}" ${k === tab ? 'aria-current="page"' : ''}>${icon(k)}${n}</a>`).join('');
  total(); voices();
}

function renderDay(n, pop) {
  const d = DAYS[n - 1], r = regionOf(n), done = state.done.includes(n), f = d.fee && fee(d.fee);
  sheet.style.setProperty('--c', r.color);
  sheet.innerHTML = `<button class="close" data-close aria-label="關閉"><svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 3l14 14M17 3 3 17"/></svg></button>
    <div class="scroll" tabindex="-1">${scene(r.id)}<div class="day"><div class="day-head">${heart(n, done)}<p>第 ${n} 天，${fmt(dateOf(n))}</p></div>
    <h2 id="sheet-title">${d.title}</h2>
    <dl class="facts"><dt>移動</dt><dd>${d.move}</dd><dt>過夜</dt><dd>${d.stay}</dd>${f ? `<dt>門票</dt><dd>成人 €${f.eur}（${f.note}）</dd>` : ''}</dl>
    <ol class="plan">${d.stops.map(s => `<li><time>${s.t}</time><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}" target="_blank" rel="noopener" aria-label="${s.n}，在 Google 地圖開啟">${s.n}</a><p>${s.d}</p></li>`).join('')}</ol>
    <div class="extra"><h3>今天吃這個</h3><p>${d.eat}</p></div><div class="extra"><h3>點點提醒</h3><p>${d.tip}</p></div>
    ${d.rain ? `<div class="extra"><h3>天氣不好的話</h3><p>${d.rain}</p></div>` : ''}
    <div class="extra"><h3><label for="note">我的筆記</label></h3><textarea id="note" placeholder="訂房代號、想吃的店⋯⋯"></textarea></div></div></div>
    <div class="bar"><button data-go="${n - 1}" ${n === 1 ? 'disabled' : ''}>前一天</button><button class="ice" data-ice="${n}" aria-pressed="${done}">${done ? '已上糖霜' : '上糖霜'}</button><button data-go="${n + 1}" ${n === 21 ? 'disabled' : ''}>後一天</button></div>`;
  $('#note').value = state.notes[n] || '';
  if (pop) $('.day-head > svg', sheet).classList.add('pop');
}

function route() {
  const h = location.hash.slice(1), m = h.match(/^day-(\d+)$/), n = m && +m[1];
  const want = TABS[h] ? h : tab || 'trip';
  if (want !== tab) { tab = want; render(); scrollTo(0, 0); }
  if (n >= 1 && n <= 21) {
    openDay = n; renderDay(n);
    if (!sheet.open) sheet.showModal();
    $('.scroll', sheet).focus();
  } else if (sheet.open) { const last = openDay; openDay = null; document.body.append($('#toast')); sheet.close(); render(); $(`[data-day="${last}"]`, view)?.focus({ preventScroll: true }); }
}
function closeDay() {
  if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, '', '#' + tab); route(); }
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-day],[data-close],[data-go],[data-ice],[data-pin],[data-say]');
  if (e.target === sheet) return closeDay();
  if (!b) return;
  const x = b.dataset;
  if (x.day) { pushed = true; location.hash = 'day-' + x.day; }
  else if ('close' in x) closeDay();
  else if (x.go) { history.replaceState(null, '', '#day-' + x.go); route(); }
  else if (x.pin) pickPin(x.pin);
  else if (x.say) { const v = voices(); if (v) { const u = new SpeechSynthesisUtterance(x.say); u.voice = v; u.lang = v.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } }
  else if (x.ice) {
    const n = +x.ice, was = state.done.includes(n);
    state.done = was ? state.done.filter(i => i !== n) : [...state.done, n];
    const y = $('.scroll', sheet).scrollTop;
    store.set('done', state.done); renderDay(n, !was);
    $('.scroll', sheet).scrollTop = was ? y : 0; $('.ice', sheet).focus();
    toast(was ? `第 ${n} 天的糖霜擦掉了` : `第 ${n} 天上好糖霜了`);
  }
});
function pickPin(id) { state.pin = id; const y = scrollY; render(); scrollTo(0, y); $(`[data-pin="${id}"]`).focus({ preventScroll: true }); }
document.addEventListener('keydown', e => {
  const p = e.target.closest?.('[data-pin]');
  if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pickPin(p.dataset.pin); }
});
sheet.addEventListener('cancel', e => { e.preventDefault(); closeDay(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'note') { state.notes[openDay] = t.value; store.set('notes', state.notes); }
  else if (t.dataset.money) { state.money[t.dataset.money] = t.value === '' ? 0 : Math.max(0, +t.value); store.set('money', state.money); total(); }
  else if (t.id === 'rate' && +t.value > 0) { state.rate = +t.value; store.set('rate', state.rate); total(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'start') {
    if (!t.value) { t.value = state.start; return; }
    state.start = t.value; store.set('start', t.value); render(); toast('日期都更新好了');
  } else if (t.dataset.check) {
    const id = t.dataset.check;
    state.checks = t.checked ? [...state.checks, id] : state.checks.filter(c => c !== id);
    store.set('checks', state.checks);
    const left = PREP.flatMap(g => g.items).length - state.checks.length;
    $('#left').textContent = left ? `還有 ${left} 項` : '全部準備好了，可以出發！';
  }
});
addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
