/* 全部插圖都是手寫 SVG，沒有外部圖片 */
const INK = '#4A3550';
const HEART = 'M50 88C20 66 6 50 6 31 6 16 17 7 29 7c9 0 17 5 21 13C54 12 62 7 71 7c12 0 23 9 23 24 0 19-14 35-44 57Z';

const heart = (n, done) => `<svg viewBox="0 0 100 96" aria-hidden="true">
  <path d="${HEART}" fill="#C93C74" transform="translate(0 5)"/><path d="${HEART}" fill="#EC5C92"/>
  ${done ? `<path d="${HEART}" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-dasharray=".1 8.6" transform="translate(7 6.4) scale(.86)"/>
  <g fill="#FFDD85"><circle cx="24" cy="33" r="3.4"/><circle cx="76" cy="33" r="3.4"/><circle cx="50" cy="72" r="3.4"/></g>
  <g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M33 60q7 2 13 8M67 60q-7 2-13 8"/></g>` :
  `<path d="M17 30c0-8 5-13 11-13" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>`}
  <text x="50" y="53" text-anchor="middle" font-size="${done ? 28 : 34}" fill="#fff">${n}</text></svg>`;

/* 點點：打紅領巾的三花小貓。領巾源自克羅埃西亞 */
const kitty = () => `<g stroke="#5B4038" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
  <path d="M68 98c16 4 25-6 21-17-2-6-10-4-8 2 2 5-5 8-13 5Z" fill="#F4A95B"/>
  <path d="M31 104c-5-19 3-36 19-36s24 17 19 36q-19 5-38 0Z" fill="#FFFDF8"/>
  <path d="M13 34C11 20 13 9 17 6c5-1 15 6 21 13Z" fill="#F4A95B"/><path d="M87 34c2-14 0-25-4-28-5-1-15 6-21 13Z" fill="#6B5049"/>
  <path d="M50 15c25 0 41 13 41 31S75 75 50 75 9 64 9 46s16-31 41-31Z" fill="#FFFDF8"/></g>
  <path d="M18 24C16 17 17 12 19 11c4 1 8 4 11 8ZM82 24c2-7 1-12-1-13-4 1-8 4-11 8Z" fill="#FFB9B5"/>
  <path d="M42 16.500C24 18 10.500 29 10.200 45c12 1 29-9 31.800-28.500Z" fill="#F4A95B"/><path d="M60 16.700c17 2 29.500 12 29.800 27C78 44 63 34 60 16.700Z" fill="#6B5049"/>
  <g fill="#3B2A28"><ellipse cx="31" cy="50" rx="5.600" ry="6.800"/><ellipse cx="69" cy="50" rx="5.600" ry="6.800"/></g>
  <g fill="#fff"><circle cx="33" cy="47" r="2.400"/><circle cx="71" cy="47" r="2.400"/><circle cx="29" cy="53" r="1.200"/><circle cx="67" cy="53" r="1.200"/></g>
  <g fill="#FFB9B5"><ellipse cx="21" cy="60" rx="5.500" ry="3.500"/><ellipse cx="79" cy="60" rx="5.500" ry="3.500"/></g>
  <path d="M47 55.500h6q0 3.500-3 4-3-.5-3-4Z" fill="#F2837F"/>
  <g fill="none" stroke="#5B4038" stroke-width="2" stroke-linecap="round"><path d="M44 61q3 4.500 6 0 3 4.500 6 0"/><path d="M12 53 3 51M12 58l-8 2M88 53l9-2M88 58l8 2" stroke-width="1.500"/><path d="M44 104v-8M56 104v-8"/></g>
  <g fill="#EC5C92" stroke="#C93C74" stroke-width="1.800" stroke-linejoin="round"><path d="M34 72q16 7 32 0l1 6q-17 7-34 0Z"/><path d="M48 80l-8 13 9-1 5 6 4-17Z"/></g><circle cx="50" cy="79" r="3.600" fill="#FFDD85"/>`;
const kittySvg = () => `<svg viewBox="0 0 100 110" aria-hidden="true">${kitty()}</svg>`;

const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 18a10 10 0 0 1 4-19 15 15 0 0 1 28-3 11 11 0 0 1 14 22Z" fill="#fff"/>`;
const sun = (x, y, r = 18, c = '#FFDD85') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const tree = (x, y, h = 40, c = '#6DB09C') => `<path d="M${x} ${y}V${y - h * .3}" stroke="#A07A8C" stroke-width="4"/><ellipse cx="${x}" cy="${y - h * .62}" rx="${h * .2}" ry="${h * .42}" fill="${c}"/>`;
const house = (x, y, w, h, wall, roof = '#E987A8') => {
  let win = '';
  for (let j = y - h + 10; j < y - 12; j += 16) for (let i = x + 6; i < x + w - 8; i += 13) win += `<rect x="${i}" y="${j}" width="6" height="8" rx="3" fill="${INK}" opacity=".6"/>`;
  return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${wall}"/><path d="M${x - 3} ${y - h}h${w + 6}l-7-12h${8 - w}Z" fill="${roof}"/>${win}`;
};
const sea = (y, c = '#A9BDEE', c2 = '#8E94DA') => {
  const wave = k => `M0 ${k}${'q10-6 20 0t20 0'.repeat(10)}V180H0Z`;
  return `<path d="${wave(y)}" fill="${c}"/><path d="${wave(y + 16)}" fill="${c2}"/>`;
};
const boat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M24-4V-46" stroke="${INK}" stroke-width="3"/><path d="M27-44c16 10 20 24 20 34H27Z" fill="#fff"/><path d="M21-36C10-28 5-18 4-10h17Z" fill="#EC5C92"/><path d="M-2-4h54L43 10H8Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
const row = (x, y, list) => list.map(([w, h, c]) => { const s = house(x, y, w, h, c); x += w; return s; }).join('');

const SCENES = {
  zagreb: () => `<rect width="400" height="180" fill="#FBDCE8"/>${cloud(40, 34)}${cloud(310, 26, .8)}
    ${row(14, 150, [[40, 60, '#FFE3A3'], [34, 76, '#F9BCCB'], [42, 54, '#fff']])}${row(276, 150, [[38, 70, '#C9E8DE'], [40, 56, '#FFE3A3'], [34, 78, '#F9BCCB']])}
    <rect x="156" y="88" width="90" height="62" fill="#FFFAFC"/><path d="M146 90 168 46h66l22 44Z" fill="#F3EAF5"/>
    ${[0, 1, 2].map(r => Array.from({ length: 4 }, (_, i) => `<path d="M${174 + i * 14 - r * 3} ${54 + r * 11}h7v7h-7Z" fill="${(i + r) % 2 ? '#8C86CF' : '#EC5C92'}"/>`).join('')).join('')}
    <rect x="236" y="42" width="26" height="108" fill="#fff"/><path d="M233 44q16-12 16-28 0 16 16 28Z" fill="#86C5B2"/><circle cx="249" cy="60" r="7" fill="#FFDD85"/>
    <path d="M190 150v-22a11 11 0 0 1 22 0v22Z" fill="#A07A8C"/><rect y="148" width="400" height="32" fill="#E3CFDC"/>
    <g><rect x="46" y="128" width="104" height="34" rx="8" fill="#8C86CF"/><g fill="#FFF4F8"><rect x="54" y="134" width="18" height="13" rx="3"/><rect x="77" y="134" width="18" height="13" rx="3"/><rect x="100" y="134" width="18" height="13" rx="3"/><rect x="123" y="134" width="18" height="13" rx="3"/></g><g fill="${INK}"><circle cx="68" cy="163" r="6"/><circle cx="128" cy="163" r="6"/></g></g>`,
  istria: () => `<rect width="400" height="180" fill="#FFE4E4"/>${sun(330, 52, 24, '#FFB48F')}${cloud(40, 40, .9)}
    <path d="M60 140Q200 34 350 140Z" fill="#BFE3CF"/><rect x="190" y="22" width="22" height="72" fill="#fff"/><path d="M187 24 201-4l14 28Z" fill="#86C5B2"/><rect x="197" y="34" width="8" height="13" rx="4" fill="${INK}"/>
    ${row(128, 112, [[34, 34, '#F9BCCB'], [34, 42, '#FFE3A3'], [36, 34, '#fff'], [34, 40, '#F29DB6']])}${row(76, 144, [[36, 46, '#FFE3A3'], [32, 60, '#F29DB6'], [38, 48, '#C9E8DE'], [34, 62, '#F9BCCB'], [38, 50, '#fff'], [34, 60, '#FFE3A3'], [36, 44, '#F29DB6']])}${sea(142)}${boat(28, 156, .7)}`,
  plitvice: () => `<rect width="400" height="180" fill="#FBE3EC"/><path d="M0 70Q70 10 150 54T300 40t100 24v116H0Z" fill="#A8D8C4"/>
    ${[18, 50, 120, 160, 214, 262, 320, 356, 386].map((x, i) => tree(x, 82 + (i % 3) * 5, 56, i % 2 ? '#6DB09C' : '#86C5B2')).join('')}
    <path d="M0 84h400v96H0Z" fill="#C3DDB9"/><path d="M70 84h260l-12 34H80Z" fill="#C3E3F3"/><path d="M40 118h320l-14 32H52Z" fill="#A9CDEE"/><path d="M0 150h400v30H0Z" fill="#93B4E6"/>
    ${[[112, 64, 28, 26], [176, 62, 36, 28], [250, 64, 26, 26], [84, 96, 34, 28], [150, 94, 44, 32], [226, 96, 36, 28], [286, 98, 24, 24], [62, 128, 30, 26], [120, 126, 46, 30], [204, 128, 34, 26], [264, 126, 48, 30]].map(([x, y, w, h]) => `<path d="M${x + 3} ${y}h${w - 6}l3 ${h}h-${w}Z" fill="#fff"/><path d="${[.3, .52, .74].map(k => `M${x + w * k} ${y + 6}v${h - 12}`).join('')}" stroke="#BCD6F5" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="${x + w / 2}" cy="${y + h}" rx="${w / 2 + 5}" ry="4" fill="#F4FAFF"/>`).join('')}
    <path d="M0 168 130 160l130 8 140-6" stroke="#B08A9C" stroke-width="7" fill="none"/>`,
  zadar: () => `<rect width="400" height="180" fill="#FFD3CF"/><path d="M0 60h400v80H0Z" fill="#FFBDC8"/>${sun(280, 122, 34, '#FFEBA8')}
    <path d="M36 140V74a34 22 0 0 1 68 0v66Z" fill="#FFF8F2"/><path d="M50 60V42a20 14 0 0 1 40 0v18Z" fill="#FFF8F2"/><path d="M46 44 70 20l24 24Z" fill="#E987A8"/><g fill="${INK}" opacity=".65"><rect x="50" y="78" width="8" height="18" rx="4"/><rect x="66" y="78" width="8" height="18" rx="4"/><rect x="82" y="78" width="8" height="18" rx="4"/></g>
    <rect x="118" y="36" width="20" height="104" fill="#fff"/><path d="M115 38 128 12l13 26Z" fill="#E987A8"/>${sea(138, '#D79CCB', '#8E88CE')}
    <path d="M0 140h170v10h22v10h22v10h22v10H0Z" fill="#FBEFF3"/><g fill="${INK}"><circle cx="60" cy="156" r="3"/><circle cx="84" cy="156" r="3"/><circle cx="108" cy="156" r="3"/><circle cx="132" cy="156" r="3"/></g>
    <g fill="#fff"><path d="M200 104v-24l18-5v22a6 5 0 1 1-4-5V82l-10 3v20a6 5 0 1 1-4-1Z"/><path d="M240 76V58h4v20a5 4 0 1 1-4-2Z"/></g>`,
  krka: () => `<rect width="400" height="180" fill="#FBDCE8"/>${cloud(50, 36)}<path d="M0 90Q90 40 180 82t220-10v110H0Z" fill="#B4DFCB"/>
    ${[16, 46, 78].map(x => tree(x, 104, 56)).join('')}<path d="M100 96h170l20 60H80Z" fill="#fff"/><g stroke="#BCD6F5" stroke-width="5" stroke-linecap="round">${[112, 134, 158, 184, 210, 236, 258].map((x, i) => `<path d="M${x} ${106 + (i % 2) * 8}v${30 - (i % 3) * 5}"/>`).join('')}</g>
    ${row(296, 120, [[30, 40, '#fff'], [34, 50, '#FFEFD9'], [40, 36, '#F9BCCB']])}<path d="M310 72a20 20 0 0 1 40 0Z" fill="#F3EAF5" stroke="#D6C4DE" stroke-width="3"/>${sea(146, '#A9BDEE', '#8E94DA')}${boat(190, 160, .7)}`,
  split: () => `<rect width="400" height="180" fill="#FBDCE8"/>${cloud(30, 30)}${cloud(330, 40, .8)}<path d="M250 140q70-80 150-50v60H250Z" fill="#B4DFCB"/>
    <g fill="#FFF8F2"><rect x="182" y="40" width="38" height="100"/><rect x="188" y="18" width="26" height="26"/></g><path d="M184 20 201-8l17 28Z" fill="#E987A8"/><g fill="${INK}" opacity=".6"><rect x="190" y="50" width="9" height="18" rx="4.5"/><rect x="203" y="50" width="9" height="18" rx="4.5"/><rect x="190" y="76" width="9" height="18" rx="4.5"/><rect x="203" y="76" width="9" height="18" rx="4.5"/></g>
    <rect x="50" y="92" width="290" height="54" fill="#FBE6E6"/><path d="M50 92h290v-8H50Z" fill="#EFC9D3"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${62 + i * 28} 132v-20a8 8 0 0 1 16 0v20Z" fill="${INK}" opacity=".5"/>`).join('')}
    <rect y="144" width="400" height="10" fill="#FFF8FA"/>${[30, 100, 170, 240, 310, 376].map(x => `<path d="M${x} 148V112" stroke="#A07A8C" stroke-width="4"/><path d="M${x} 112q-16-10-20 4m20-4q16-10 20 4m-20-4q-8-16-18-10m18 10q8-16 18-10" stroke="#6DB09C" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}${sea(156)}`,
  islands: () => `<rect width="400" height="180" fill="#FBDCE8"/>${sun(330, 40, 22)}${cloud(70, 30)}
    <path d="M-20 122Q60 50 170 122Z" fill="#B4DFCB"/><path d="M230 122q80-50 190 0Z" fill="#BFE3CF"/>${row(62, 122, [[26, 26, '#fff'], [26, 34, '#FFEFD9'], [26, 26, '#F9BCCB']])}${sea(118)}${boat(216, 138, 1.15)}
    <path d="M0 180v-24q80-20 170 24Z" fill="#BFE3CF"/><g stroke-linecap="round">${[10, 26, 42, 58, 76, 94].map((x, i) => `<path d="M${x} 176v-26" stroke="#6DB09C" stroke-width="3"/><path d="M${x} ${154 + i % 2 * 3}v-18" stroke="#A88BD8" stroke-width="8"/>`).join('')}</g>`,
  dubrovnik: () => `<rect width="400" height="180" fill="#FBDCE8"/>${cloud(40, 30)}<path d="M0 100Q140 10 400 70v80H0Z" fill="#C6E6D5"/>
    ${row(86, 122, [[34, 44, '#FFF8F2'], [30, 56, '#fff'], [36, 42, '#FFEFD9'], [32, 58, '#FFF8F2'], [34, 46, '#fff'], [34, 54, '#FFEFD9'], [32, 42, '#fff']])}<rect x="196" y="34" width="18" height="60" fill="#fff"/><path d="M194 36a11 13 0 0 1 22 0Z" fill="#86C5B2"/>
    <path d="M56 110h292v48H56Z" fill="#F3DCE4"/><path d="${Array.from({ length: 15 }, (_, i) => `M${58 + i * 20} 112v-10h11v10Z`).join('')}" fill="#F3DCE4"/><path d="M40 158V88h44v70ZM322 158V94h40v64Z" fill="#E5C3D2"/><path d="M38 90V78h10v8h9v-8h10v8h9v-8h10v12ZM320 96V84h9v8h8v-8h10v8h8v-8h9v12Z" fill="#E5C3D2"/>
    <g fill="${INK}" opacity=".5"><rect x="58" y="106" width="7" height="15" rx="3"/><rect x="338" y="112" width="7" height="15" rx="3"/><path d="M186 158v-18a12 12 0 0 1 24 0v18Z"/></g>${sea(152)}${boat(270, 166, .6)}`
};
const scene = id => `<svg class="scene" viewBox="0 0 400 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENES[id]()}</svg>`;

const heroArt = () => `<svg class="hero-art" viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  ${sun(58, 48, 22)}${cloud(250, 30)}${cloud(120, 52, .7)}<path d="M240 134q80-60 190 0Z" fill="#B4DFCB"/>${row(296, 130, [[24, 26, '#fff'], [24, 36, '#FFE3A3'], [24, 26, '#F9BCCB'], [24, 32, '#fff']])}
  <path d="M-1600 130${'q10-6 20 0t20 0'.repeat(90)}V190H-1600Z" fill="#A9BDEE"/>
  <g class="bob"><g transform="translate(116 34) scale(1.02)">${kitty()}</g><path d="M232 138V62" stroke="${INK}" stroke-width="4"/>
  <path d="M234 64h46l-9 13 9 13h-46Z" fill="#fff" stroke="${INK}" stroke-width="2"/>${[0, 1].map(r => [0, 1, 2].map(i => (i + r) % 2 ? '' : `<rect x="${236 + i * 11}" y="${66 + r * 11}" width="11" height="11" fill="#EC5C92"/>`).join('')).join('')}
  <path d="M88 124h176l-24 38H112Z" fill="#EC5C92" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M100 138h152" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 11"/></g>
  <path d="M-1600 154${'q10-6 20 0t20 0'.repeat(90)}V190H-1600Z" fill="#CDBFF2"/></svg>`;

const ICONS = {
  trip: '<path d="M12 20.5C5.5 15.8 3 12.6 3 8.9 3 6 5.2 4 7.6 4c1.900 0 3.500 1 4.400 2.700C12.900 5 14.500 4 16.400 4 18.800 4 21 6 21 8.900c0 3.700-2.500 6.900-9 11.600Z"/>',
  map: '<path d="M3 6.500 9 4l6 2.500L21 4v13.500L15 20l-6-2.500L3 20ZM9 4v13.500M15 6.500V20"/>',
  prep: '<path d="M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM8.500 8V5.500a1.500 1.500 0 0 1 1.500-1.500h4a1.500 1.500 0 0 1 1.500 1.500V8M8 12v4M16 12v4"/>',
  budget: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500a4.500 4.500 0 1 0 0 7M7 11h6M7 13.500h5"/>',
  phrases: '<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 9h8M8 12.500h5"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
