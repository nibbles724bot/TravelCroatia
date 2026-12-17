const $ = (s, el = document) => el.querySelector(s);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('hr21.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hr21.' + k, JSON.stringify(v)); } catch { toast(L('這個瀏覽器不能儲存，關掉後會消失', "This browser can't save, so changes are lost on close")); } }
};
const state = { start: store.get('start', DEFAULT_START), done: store.get('done', []), checks: store.get('checks', []), notes: store.get('notes', {}), money: store.get('money', {}), rate: store.get('rate', 37), pin: 'zagreb' };
const params = new URLSearchParams(location.search);
let lang = ['zh', 'en'].includes(params.get('lang')) ? params.get('lang') : store.get('lang', 'zh');
const T = zh => lang === 'en' ? EN[zh] ?? zh : zh;      // 行程資料
const L = (zh, en) => lang === 'en' ? en : zh;          // 介面文字
const langBtn = () => `<button class="lang" data-lang lang="${L('en', 'zh-Hant-TW')}" aria-label="${L('Switch to English', '切換成中文')}">${L('EN', '中文')}</button>`;
const view = $('#view'), sheet = $('#sheet');
const TABS = { trip: '行程', map: '地圖', prep: '準備', budget: '預算', phrases: '小抄' };
let tab = null, openDay = null, pushed = false;

const regionOf = n => REGIONS.find(r => r.days.includes(n));
const dateOf = n => { const [y, m, d] = state.start.split('-').map(Number); return new Date(y, m - 1, d + n - 1); };
const fmt = d => lang === 'en' ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : `${d.getMonth() + 1}/${d.getDate()}（${'日一二三四五六'[d.getDay()]}）`;
const dayNo = kind => DAYS.findIndex(d => d.fee === kind) + 1;

/* 票價依當天日期換季 */
function fee(kind) {
  const m = dateOf(dayNo(kind)).getMonth() + 1;
  const band = m >= 6 && m <= 9 ? 2 : m === 4 || m === 5 || m === 10 ? 1 : 0;
  if (kind === 'plitvice') return { eur: [10, 23, 40][band], note: band === 2 ? L(`2026 年票價。${m === 9 ? 15 : 16}:00 後入園 €25`, `2026 price; €25 after ${m === 9 ? 15 : 16}:00`) : L('2026 年票價', '2026 price') };
  if (kind === 'krka') return { eur: [7, 20, 40][band], note: band === 2 ? L('2027 年票價。15:00 後入園 €30', '2027 price; €30 after 15:00') : band ? L('2027 年票價', '2027 price') : L('2027 年票價。冬季沒有接駁船', '2027 price; no park boat in winter') };
  return { eur: 40, note: L('2026 年票價，出發前再確認', '2026 price, check before you go') };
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
  // 寬螢幕改走橫向路線
  const w = 100 / r.days.length, Y = i => i % 2 ? 100 : 60;
  const wide = r.days.map((_, i) => { const x = (i + .5) * w, y = Y(i), px = i ? x - w : 0, py = i ? Y(i - 1) : 80; return `C${(px + x) / 2} ${py} ${(px + x) / 2} ${y} ${x} ${y}`; }).join('');
  const lx = 100 - w / 2, ly = Y(r.days.length - 1), tail = r.days.at(-1) < 21 ? `C${(lx + 100) / 2} ${ly} ${(lx + 100) / 2} 80 100 80` : '';
  return `<div class="trail" style="--n:${r.days.length}"><svg class="across" viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80${wide}${tail}"/></svg><svg class="down" viewBox="0 0 100 ${r.days.length * H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>` +
    r.days.map((n, i) => {
      const x = XS[(n - 1) % 6], done = state.done.includes(n);
      return `<button class="stop${x > 50 ? ' flip' : ''}" style="--x:${x}%;--y:${Y(i)}px" data-day="${n}" aria-label="${L(`第 ${n} 天，`, `Day ${n}, `)}${T(DAYS[n - 1].title)}${done ? L('，已上糖霜', ', iced') : ''}">
        <span class="heart">${heart(n, done)}</span><span class="txt"><small>${fmt(dateOf(n))}</small><strong>${T(DAYS[n - 1].title)}</strong></span></button>`;
    }).join('') + '</div>';
}

const PAGES = {
  trip() {
    const next = DAYS.findIndex((_, i) => !state.done.includes(i + 1)) + 1;
    return `<section class="hero">${langBtn()}<h1>${L('點點的克羅埃西亞<br>21 天', "Dotty's 21 days<br>in Croatia")}</h1>${heroArt()}
      <div class="dates"><label>${L('出發日（抵達札格雷布）', 'Start (arrive in Zagreb)')}<input type="date" id="start" value="${state.start}" required></label>
      <p>${L('回程日', 'Fly home')}<b>${fmt(dateOf(21))}</b></p></div></section>
      ${ferryOk() ? '' : `<p class="notice">${L('這個日期可能沒有跳島的高速船。2026 年這條航線只開 5/8 到 10/18，第 14 到 18 天請改查 Jadrolinija 的船班，或調整出發日。', 'The island catamaran may not run on these dates. In 2026 it sailed only from 8 May to 18 October. Check Jadrolinija for days 14 to 18, or change your start date.')}</p>`}
      ${next ? `<button class="next" data-day="${next}">${kittySvg()}<span><small>${state.done.length ? L(`已經上好 ${state.done.length} 顆糖霜，接下來是`, `Hearts iced: ${state.done.length}. Up next`) : L('從這裡出發', 'Start here')}</small><strong>${L(`第 ${next} 天：`, `Day ${next}: `)}${T(DAYS[next - 1].title)}</strong></span></button>` : ''}
      ${REGIONS.map(r => `<section class="region" style="--c:${r.color}"><header>${scene(r.id)}<div class="sign"><h2>${T(r.name)}</h2><p>${T(r.line)}</p></div></header>${trail(r)}</section>`).join('')}
      <div class="end">${kittySvg()}<p>${next ? L('每玩完一天，就幫那顆愛心上糖霜。', 'Finish a day, then ice its heart.') : L('21 顆愛心都上好糖霜了，點點說謝謝你！', 'All 21 hearts are iced. Dotty says thank you!')}</p></div>`;
  },
  map() {
    const P = Object.fromEntries(REGIONS.map(r => [r.id, r.map])), kor = [221.3, 294.4];
    const line = (...p) => 'M' + p.map(q => q.join(' ')).join('L');
    const r = REGIONS.find(x => x.id === state.pin);
    const pins = REGIONS.map(x => { const [a, b] = x.map, l = x.label === 'l';
      return `<g class="pin" role="button" tabindex="0" data-pin="${x.id}" aria-pressed="${x.id === state.pin}" aria-label="${T(x.name)}${L(`，第 ${x.days[0]} 天起`, `, from day ${x.days[0]}`)}">
        <circle cx="${a}" cy="${b}" r="17" fill="transparent"/><circle class="ring" cx="${a}" cy="${b}" r="13" fill="#FFDD85"/>
        <g transform="translate(${a - 9} ${b - 8.500}) scale(.18)"><path d="${HEART}" fill="#EC5C92" stroke="#fff" stroke-width="9"/></g>
        <text x="${a + (l ? -14 : 14)}" y="${b + 4}" text-anchor="${l ? 'end' : 'start'}">${T(x.pin || x.name)}</text></g>`; }).join('');
    return `<header class="page-head">${langBtn()}<h1>${L('從北邊一路玩到海的盡頭', 'The route, north to south')}</h1><p>${L('點地圖上的愛心，看那一站的行程。', 'Tap a heart to see the days at that stop.')}</p></header>
      <svg class="map" viewBox="-4 0 384 340" role="group" aria-label="${L('克羅埃西亞路線圖', 'Croatia route map')}">
        <path d="${CROATIA_PATH}" fill="#F9C4D6" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>
        <path d="${line(P.zagreb, [78, 108], P.istria)}M${P.istria.join(' ')}L78 108L124 105L${P.plitvice.join(' ')}L${P.zadar.join(' ')}L${P.krka.join(' ')}L${P.split.join(' ')}" fill="none" stroke="#4A3550" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="${line(P.split, P.islands, kor, [250, 311], P.dubrovnik)}" fill="none" stroke="#7553A6" stroke-width="3.500" stroke-linecap="round" stroke-dasharray=".1 7"/>
        <circle cx="${kor[0]}" cy="${kor[1]}" r="4.500" fill="#EC5C92" stroke="#fff" stroke-width="2"/><text x="229" y="292">${T('科爾丘拉')}</text>${pins}</svg>
      <div class="legend"><span><svg viewBox="0 0 34 8"><path d="M2 4h30" stroke="#4A3550" stroke-width="4" stroke-linecap="round"/></svg>${L('開車', 'Drive')}</span><span><svg viewBox="0 0 34 8"><path d="M3 4h30" stroke="#7553A6" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 9"/></svg>${L('搭船', 'Boat')}</span></div>
      <section class="map-card"><h2>${T(r.name)}</h2><p>${T(r.line)}</p><div class="day-links">${r.days.map(n => `<button data-day="${n}">${heart(n, state.done.includes(n))}<span>${T(DAYS[n - 1].title)}</span></button>`).join('')}</div></section>`;
  },
  prep() {
    const all = PREP.flatMap(g => g.items), left = all.filter(i => !state.checks.includes(i[0])).length;
    return `<header class="page-head">${langBtn()}<h1>${L('出發前的準備', 'Getting ready')}</h1><p id="left">${leftText(left)}</p></header>` +
      PREP.map(g => `<section class="group"><h2>${T(g.h)}</h2>${g.items.map(([id, a, b]) => `<label class="check"><input type="checkbox" data-check="${id}" ${state.checks.includes(id) ? 'checked' : ''}><span>${T(a)}${b ? `<small>${T(b)}</small>` : ''}</span></label>`).join('')}</section>`).join('') +
      `<section class="group links"><h2>${L('資料來源', 'Sources')}</h2><p>${L('2026 年 12 月查詢。票價和船班每年會變，付款前請看官網。', 'Checked in December 2026. Prices and timetables change every year, so see the official sites before paying.')}</p>${SOURCES.map(([a, u]) => `<a href="${u}" target="_blank" rel="noopener">${T(a)}</a>`).join('')}</section>`;
  },
  budget() {
    return `<header class="page-head">${langBtn()}<h1>${L('一個人大概要花多少', 'What it costs per person')}</h1><p>${L('以兩人同行計算，金額都可以改成你的。', 'Based on two people travelling together. Change any amount to yours.')}</p></header>
      <div class="total"><span>${L('每人合計', 'Total per person')}</span><b id="twd"></b><span id="eur"></span><label for="rate">${L('1 歐元換台幣', 'NT$ per euro')}<input id="rate" type="number" inputmode="decimal" min="1" step="0.1" value="${state.rate}"></label></div>
      <section class="group">${BUDGET.map(([id, name, v, note]) => id === 'parks'
        ? `<div class="money"><span>${T(name)}<small>${['plitvice', 'krka', 'walls'].map(k => '€' + fee(k).eur).join(L('、', ', '))}${L('，依出發日換算', ', set by your start date')}</small></span><span class="amt">€<output>${parks()}</output></span></div>`
        : `<label class="money"><span>${T(name)}<small>${T(note)}</small></span><span class="amt">€<input type="number" inputmode="numeric" min="0" data-money="${id}" value="${state.money[id] ?? v}"></span></label>`).join('')}</section>`;
  },
  phrases() {
    return `<header class="page-head">${langBtn()}<h1>${L('克羅埃西亞語小抄', 'Handy Croatian')}</h1><p>${L('中文是近似的讀音，笑著說就會通。', 'The sounds are approximate. Say it with a smile.')}</p></header>
      <div class="sos"><a href="tel:112"><span>${L('歐洲緊急電話', 'European emergency number')}</span><b>112</b></a><a href="tel:+436643450455"><span>${L('駐奧地利代表處急難救助（兼轄克羅埃西亞）', 'Taiwan office in Austria, emergencies (covers Croatia)')}</span><b>+43 664 345 0455</b></a></div>
      <section class="group">${PHRASES.map(([hr, zh, m]) => `<div class="phrase"><strong lang="hr">${hr}</strong><span>${T(m)} <i>${T(zh)}</i></span><button data-say="${hr}" aria-label="${L('播放', 'Play')} ${hr}" hidden>${L('播放', 'Play')}</button></div>`).join('')}</section>`;
  }
};
const leftText = n => n ? L(`還有 ${n} 項`, `${n} to go`) : L('全部準備好了，可以出發！', 'All done. Time to go!');
const parks = () => fee('plitvice').eur + fee('krka').eur + fee('walls').eur;
function total() {
  if (tab !== 'budget') return;
  const eur = BUDGET.reduce((s, [id, , v]) => s + (id === 'parks' ? parks() : Number(state.money[id] ?? v) || 0), 0);
  $('#twd').textContent = 'NT$ ' + (Math.round(eur * state.rate / 100) * 100).toLocaleString();
  $('#eur').textContent = L('約 €', 'About €') + eur.toLocaleString();
}
function voices() {
  const v = window.speechSynthesis?.getVoices().find(x => x.lang.toLowerCase().startsWith('hr'));
  document.querySelectorAll('[data-say]').forEach(b => b.hidden = !v);
  return v;
}
window.speechSynthesis?.addEventListener?.('voiceschanged', voices);

function render() {
  document.documentElement.lang = L('zh-Hant-TW', 'en');
  document.title = L('點點的克羅埃西亞 21 天', "Dotty's 21 days in Croatia");
  $('#tabs').setAttribute('aria-label', L('主選單', 'Main menu'));
  view.dataset.tab = tab;
  view.innerHTML = PAGES[tab]();
  $('#tabs').innerHTML = `<span class="brand">${kittySvg()}${L('點點的克羅埃西亞', 'Dotty in Croatia')}</span>` + Object.entries(TABS).map(([k, n]) => `<a href="#${k}" ${k === tab ? 'aria-current="page"' : ''}>${icon(k)}${T(n)}</a>`).join('');
  total(); voices();
}

function renderDay(n, pop) {
  const d = DAYS[n - 1], r = regionOf(n), done = state.done.includes(n), f = d.fee && fee(d.fee);
  sheet.style.setProperty('--c', r.color);
  sheet.innerHTML = `<button class="close" data-close aria-label="${L('關閉', 'Close')}"><svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 3l14 14M17 3 3 17"/></svg></button>
    <div class="scroll" tabindex="-1">${scene(r.id)}<div class="day"><div class="day-head">${heart(n, done)}<p>${L(`第 ${n} 天，`, `Day ${n}, `)}${fmt(dateOf(n))}</p></div>
    <h2 id="sheet-title">${T(d.title)}</h2>
    <dl class="facts"><dt>${L('移動', 'Travel')}</dt><dd>${T(d.move)}</dd><dt>${L('過夜', 'Sleep')}</dt><dd>${T(d.stay)}</dd>${f ? `<dt>${L('門票', 'Ticket')}</dt><dd>${L(`成人 €${f.eur}（${f.note}）`, `Adult €${f.eur} (${f.note})`)}</dd>` : ''}</dl>
    <ol class="plan">${d.stops.map(s => `<li><time>${T(s.t)}</time><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}" target="_blank" rel="noopener" aria-label="${T(s.n)}${L('，在 Google 地圖開啟', ', open in Google Maps')}">${T(s.n)}</a><p>${T(s.d)}</p></li>`).join('')}</ol>
    <div class="side"><div class="extra"><h3>${L('今天吃這個', "Eat this today")}</h3><p>${T(d.eat)}</p></div><div class="extra"><h3>${L('點點提醒', "Dotty's tip")}</h3><p>${T(d.tip)}</p></div>
    ${d.rain ? `<div class="extra"><h3>${L('天氣不好的話', "If the weather turns")}</h3><p>${T(d.rain)}</p></div>` : ''}
    <div class="extra"><h3><label for="note">${L('我的筆記', 'My notes')}</label></h3><textarea id="note" placeholder="${L('訂房代號、想吃的店⋯⋯', 'Booking codes, places to eat…')}"></textarea></div></div></div></div>
    <div class="bar"><button data-go="${n - 1}" ${n === 1 ? 'disabled' : ''}>${L('前一天', 'Prev')}</button><button class="ice" data-ice="${n}" aria-pressed="${done}">${done ? L('已上糖霜', 'Iced') : L('上糖霜', 'Ice this heart')}</button><button data-go="${n + 1}" ${n === 21 ? 'disabled' : ''}>${L('後一天', 'Next')}</button></div>`;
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
  const b = e.target.closest('[data-day],[data-close],[data-go],[data-ice],[data-pin],[data-say],[data-lang]');
  if (e.target === sheet) return closeDay();
  if (!b) return;
  const x = b.dataset;
  if (x.day) { pushed = true; location.hash = 'day-' + x.day; }
  else if ('close' in x) closeDay();
  else if ('lang' in x) switchLang();
  else if (x.go) { history.replaceState(null, '', '#day-' + x.go); route(); }
  else if (x.pin) pickPin(x.pin);
  else if (x.say) { const v = voices(); if (v) { const u = new SpeechSynthesisUtterance(x.say); u.voice = v; u.lang = v.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } }
  else if (x.ice) {
    const n = +x.ice, was = state.done.includes(n);
    state.done = was ? state.done.filter(i => i !== n) : [...state.done, n];
    const y = $('.scroll', sheet).scrollTop;
    store.set('done', state.done); renderDay(n, !was);
    $('.scroll', sheet).scrollTop = was ? y : 0; $('.ice', sheet).focus();
    toast(was ? L(`第 ${n} 天的糖霜擦掉了`, `Day ${n} icing removed`) : L(`第 ${n} 天上好糖霜了`, `Day ${n} is iced`));
  }
});
function switchLang() {
  lang = L('en', 'zh'); store.set('lang', lang);
  if (params.has('lang')) { params.delete('lang'); history.replaceState(null, '', location.pathname + (params.size ? '?' + params : '') + location.hash); }
  const y = scrollY; render(); scrollTo(0, y); $('.lang').focus({ preventScroll: true });
}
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
    state.start = t.value; store.set('start', t.value); render(); toast(L('日期都更新好了', 'Dates updated'));
  } else if (t.dataset.check) {
    const id = t.dataset.check;
    state.checks = t.checked ? [...state.checks, id] : state.checks.filter(c => c !== id);
    store.set('checks', state.checks);
    const left = PREP.flatMap(g => g.items).length - state.checks.length;
    $('#left').textContent = leftText(left);
  }
});
addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
