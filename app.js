const $ = (id) => document.getElementById(id);

// ---------- Helper SVG Builders for Crisp Layered Vector Lessons ----------
function hatchLines(x1, y1, x2, y2, count, dx = 0, dy = 0, stroke = '#6e4e37', sw = 1.15) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const sx = x1 + (x2 - x1) * t;
    const sy = y1 + (y2 - y1) * t;
    out += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + dx).toFixed(1)}" y2="${(sy + dy).toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;
  }
  return out;
}

function makeStepTips(s1, s2, s3, s4) {
  return [
    { name: '1. 輔助骨架', layers: { guide: true, struct: false, ink: false, hatch: false }, tip: s1[0], sub: s1[1] },
    { name: '2. 結構塊面', layers: { guide: true, struct: true,  ink: false, hatch: false }, tip: s2[0], sub: s2[1] },
    { name: '3. 鋼筆主線', layers: { guide: false, struct: true, ink: true,  hatch: false }, tip: s3[0], sub: s3[1] },
    { name: '4. 排線陰影', layers: { guide: false, struct: false, ink: true, hatch: true },  tip: s4[0], sub: s4[1] },
    { name: '全部檢視',    layers: { guide: true, struct: true,  ink: true,  hatch: true },  tip: '對照全圖層檢查比例與疏密節奏', sub: '可按右上「⇄ 鏡像」快速抓出左右不對稱，或在右側微調各層透明度。' },
  ];
}

// ---------- Mode 1: Basic Drills ----------
const DRILLS = [
  {
    id: 'drill_lines',
    title: '直線與兩點連線',
    tag: '基本功・控筆',
    sub: '手腕固定、手臂帶動一筆到位',
    steps: makeStepTips(
      ['先在紙上點出左右兩排起終點（間距約 12–15 cm）', '眼睛盯著「終點」而不是筆尖，讓大腦自動校準路徑。'],
      ['先在紙面上方「空劃 2 次」感受手臂擺動軌跡', '鎖定手腕、改用手肘與肩膀帶動，速度保持果斷均勻。'],
      ['落筆果斷連線，不要中途停頓或來回描補', '畫歪了就留在紙上，直接畫下一條修正，不要塗改。'],
      ['最後練習「兩端輕、中間實」的收尖線條', '這正是之後畫動漫髮絲與衣摺最常用的鋼筆筆觸！']
    ),
    svg: {
      guide: `
        <rect x="60" y="70" width="480" height="170" fill="none" stroke="#4f94e8" stroke-dasharray="5 5" stroke-width="1.2"/>
        <rect x="60" y="275" width="480" height="170" fill="none" stroke="#4f94e8" stroke-dasharray="5 5" stroke-width="1.2"/>
        <rect x="60" y="480" width="480" height="170" fill="none" stroke="#4f94e8" stroke-dasharray="5 5" stroke-width="1.2"/>
        ${[100,135,170,205].map(y => `<circle cx="88" cy="${y}" r="4" fill="#4f94e8"/><circle cx="512" cy="${y}" r="4" fill="#4f94e8"/>`).join('')}
        ${[110,190,270,350,430,490].map(x => `<circle cx="${x}" cy="300" r="3.5" fill="#4f94e8"/><circle cx="${x-36}" cy="422" r="3.5" fill="#4f94e8"/>`).join('')}
        <text x="68" y="60" font-size="13" fill="#3a79c9" font-weight="600">A. 水平兩點連線（手臂平移）</text>
        <text x="68" y="265" font-size="13" fill="#3a79c9" font-weight="600">B. 45° 斜向平行線（排線基礎角度）</text>
        <text x="68" y="470" font-size="13" fill="#3a79c9" font-weight="600">C. 輕→重→輕 筆壓變化線</text>
      `,
      struct: `
        <path class="flow-anim" d="M 96 100 L 500 100 M 96 170 L 500 170" stroke="#9b72d6" stroke-width="2" fill="none"/>
        <path class="flow-anim" d="M 110 304 L 76 418 M 270 304 L 236 418 M 430 304 L 396 418" stroke="#9b72d6" stroke-width="2" fill="none"/>
        <path class="flow-anim" d="M 95 565 C 210 515, 390 615, 505 565" stroke="#9b72d6" stroke-width="2" fill="none"/>
      `,
      ink: `
        ${[100,135,170,205].map(y => `<line x1="88" y1="${y}" x2="512" y2="${y}" stroke="#201d24" stroke-width="2.1" stroke-linecap="round"/>`).join('')}
        ${[110,190,270,350,430,490].map(x => `<line x1="${x}" y1="300" x2="${x-36}" y2="422" stroke="#201d24" stroke-width="1.9" stroke-linecap="round"/>`).join('')}
        <path d="M 90 530 Q 300 495 510 530" fill="none" stroke="#201d24" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M 90 568 Q 300 533 510 568" fill="none" stroke="#201d24" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M 90 606 Q 300 571 510 606" fill="none" stroke="#201d24" stroke-width="1.1" stroke-linecap="round"/>
      `,
      hatch: `
        ${hatchLines(95, 515, 485, 515, 22, -14, 24, '#8c6244', 1.1)}
        ${hatchLines(95, 595, 485, 595, 18, -10, 26, '#8c6244', 0.95)}
      `,
    },
  },
  {
    id: 'drill_ellipses',
    title: '圓形與透視橢圓',
    tag: '基本功・幾何',
    sub: '兩圈連畫法與長短軸對齊',
    steps: makeStepTips(
      ['畫出外接正方形與十字中心線，確定圓的上下左右切點', '所有頭像起稿（Loomis 球體）與瞳孔都依賴圓形穩定度。'],
      ['找出橢圓的「短軸」與「長軸」，兩軸永遠保持垂直 90°', '越靠近視平線，橢圓越扁；離視平線越遠，橢圓越圓。'],
      ['用連續畫 2 圈的方式一氣呵成帶出圓弧，不刻意慢描', '鋼筆輕滑過紙面，第二圈自然修正第一圈的微偏差。'],
      ['順著圓柱曲面方向加上弧形排線，體會立體轉折', '靠近邊緣處排線加密，中間留白即是受光面。']
    ),
    svg: {
      guide: `
        <rect x="85" y="75" width="180" height="180" fill="none" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.2"/>
        <line x1="175" y1="65" x2="175" y2="265" stroke="#4f94e8" stroke-width="1"/>
        <line x1="75" y1="165" x2="275" y2="165" stroke="#4f94e8" stroke-width="1"/>
        <line x1="420" y1="75" x2="420" y2="265" stroke="#4f94e8" stroke-width="1.1"/>
        ${[105,165,230].map(y => `<line x1="330" y1="${y}" x2="510" y2="${y}" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>`).join('')}
        <line x1="120" y1="360" x2="120" y2="620" stroke="#4f94e8" stroke-dasharray="5 4"/>
        <line x1="480" y1="360" x2="480" y2="620" stroke="#4f94e8" stroke-dasharray="5 4"/>
        <line x1="300" y1="330" x2="300" y2="650" stroke="#4f94e8" stroke-width="1.1"/>
      `,
      struct: `
        <circle class="flow-anim" cx="175" cy="165" r="88" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <ellipse cx="420" cy="105" rx="82" ry="18" fill="none" stroke="#9b72d6" stroke-width="1.4"/>
        <ellipse cx="420" cy="165" rx="82" ry="34" fill="none" stroke="#9b72d6" stroke-width="1.4"/>
        <ellipse cx="420" cy="230" rx="82" ry="50" fill="none" stroke="#9b72d6" stroke-width="1.4"/>
        <path class="flow-anim" d="M 120 380 A 180 42 0 1 0 480 380" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
      `,
      ink: `
        <circle cx="175" cy="165" r="90" fill="none" stroke="#201d24" stroke-width="2.2"/>
        <circle cx="176" cy="164" r="89" fill="none" stroke="#201d24" stroke-width="0.9" opacity="0.5"/>
        <ellipse cx="420" cy="105" rx="82" ry="18" fill="none" stroke="#201d24" stroke-width="2"/>
        <ellipse cx="420" cy="165" rx="82" ry="34" fill="none" stroke="#201d24" stroke-width="2"/>
        <ellipse cx="420" cy="230" rx="82" ry="50" fill="none" stroke="#201d24" stroke-width="2"/>
        <ellipse cx="300" cy="380" rx="180" ry="42" fill="none" stroke="#201d24" stroke-width="2.2"/>
        <path d="M 120 380 L 120 595 A 180 46 0 0 0 480 595 L 480 380" fill="none" stroke="#201d24" stroke-width="2.2"/>
      `,
      hatch: `
        ${[360,382,404,424,442,456,468].map((x,i) => `<line x1="${x}" y1="${414 - i*3}" x2="${x}" y2="${625 - i*4}" stroke="#8c6244" stroke-width="${1.0 + i*0.14}"/>`).join('')}
        ${[420,455,490,525,560,595].map(y => `<path d="M 355 ${y} Q 425 ${y+16} 476 ${y-4}" fill="none" stroke="#8c6244" stroke-width="1"/>`).join('')}
      `,
    },
  },
  {
    id: 'drill_hatching',
    title: '鋼筆排線四階明暗',
    tag: '鋼筆核心・排線',
    sub: '單向 → 45°交叉 → 90°加深 → 留白',
    steps: makeStepTips(
      ['畫出四格相連的色階方框，建立從 1 號亮白到 4 號深暗的標尺', '鋼筆無法像鉛筆塗抹，明暗全靠「線條間距」與「疊加層數」決定。'],
      ['記住黃金交叉角度：第二層與第一層呈 30°–45°（切忌 90° 死格子）', '菱形交錯網格最能呈現柔和細緻的皮膚與布料陰影。'],
      ['先勾勒乾淨的方框與漸層色帶外框', '下筆輕快，讓每一條排線尾端自然提起變細。'],
      ['逐格疊加排線：第 1 格完全留白，第 2 格單向，第 3 格交叉，第 4 格三層加密', '這四種密度就是畫 Erin 鋼筆畫時全部的明暗語彙！']
    ),
    svg: {
      guide: `
        ${[0,1,2,3].map(i => `
          <rect x="${66 + i*122}" y="110" width="106" height="160" fill="none" stroke="#4f94e8" stroke-dasharray="4 4"/>
          <text x="${119 + i*122}" y="96" text-anchor="middle" font-size="12" fill="#3a79c9" font-weight="600">${['1. 留白高光','2. 輕灰面','3. 交叉陰影','4. 深暗部'][i]}</text>
        `).join('')}
        <rect x="66" y="365" width="472" height="230" fill="none" stroke="#4f94e8" stroke-dasharray="5 5"/>
        <text x="66" y="350" font-size="13" fill="#3a79c9" font-weight="600">連續無縫漸層排線帶（由左至右加密＋疊層）</text>
      `,
      struct: `
        <path class="flow-anim" d="M 205 140 L 265 240 M 330 140 L 390 240 M 390 140 L 330 240" stroke="#9b72d6" stroke-width="1.8" fill="none"/>
        <path class="flow-anim" d="M 90 480 L 515 480" stroke="#9b72d6" stroke-width="1.8" fill="none"/>
      `,
      ink: `
        ${[0,1,2,3].map(i => `<rect x="${66 + i*122}" y="110" width="106" height="160" fill="none" stroke="#201d24" stroke-width="2"/>`).join('')}
        <rect x="66" y="365" width="472" height="230" fill="none" stroke="#201d24" stroke-width="2"/>
      `,
      hatch: `
        ${hatchLines(192, 118, 286, 118, 12, -10, 144, '#5a4132', 1.1)}
        ${hatchLines(314, 118, 408, 118, 15, -10, 144, '#4c3629', 1.15)}
        ${hatchLines(314, 130, 314, 252, 11, 96, -24, '#4c3629', 1.05)}
        ${hatchLines(436, 118, 532, 118, 20, -10, 144, '#2b221e', 1.25)}
        ${hatchLines(436, 124, 436, 260, 16, 98, -26, '#2b221e', 1.15)}
        ${hatchLines(436, 120, 436, 262, 12, 98, 22, '#2b221e', 1.0)}
        ${Array.from({length: 56}, (_, i) => {
          const t = i / 55;
          const x = 115 + t * 415;
          return `<line x1="${x.toFixed(1)}" y1="372" x2="${(x - 18).toFixed(1)}" y2="588" stroke="#362822" stroke-width="${(0.8 + t*0.8).toFixed(2)}" opacity="${(0.35 + t*0.65).toFixed(2)}"/>`;
        }).join('')}
        ${Array.from({length: 26}, (_, i) => {
          const t = i / 25;
          const x = 290 + t * 240;
          return `<line x1="${x.toFixed(1)}" y1="376" x2="${(x + 22).toFixed(1)}" y2="584" stroke="#2e211c" stroke-width="1.05" opacity="${(0.3 + t*0.65).toFixed(2)}"/>`;
        }).join('')}
      `,
    },
  },
  {
    id: 'drill_sphere',
    title: '球體五調子光影',
    tag: '素描・立體感',
    sub: '高光・灰面・明暗交界線・反光・投影',
    steps: makeStepTips(
      ['畫出圓球輪廓與左上方 45° 光線箭頭，再定出右側橢圓投影', '只要先定出光源方向，全身與臉部的陰影位置就不會混亂。'],
      ['沿球面弧度畫出「明暗交界線」月牙弧，它永遠是最暗的一條帶', '暗部底緣保留一條「反光帶」，球體立刻會從紙面浮起來！'],
      ['用俐落鋼筆描出受光側細線、背光側稍粗的外輪廓', '線條粗細本身就能暗示光線方向（亮面細、暗面重）。'],
      ['順著球面弧度（Contour Hatching）排線，高光圓完全留白', '明暗交界線用三層交叉排線壓重，反光區只留輕單層排線。']
    ),
    svg: {
      guide: `
        <line x1="90" y1="95" x2="185" y2="190" stroke="#4f94e8" stroke-width="2" stroke-dasharray="6 4"/>
        <polygon points="188,193 174,187 182,179" fill="#4f94e8"/>
        <text x="72" y="82" font-size="13" fill="#3a79c9" font-weight="600">主光源 45°</text>
        <line x1="60" y1="535" x2="540" y2="535" stroke="#4f94e8" stroke-dasharray="5 5"/>
        <ellipse cx="368" cy="542" rx="150" ry="38" fill="none" stroke="#4f94e8" stroke-dasharray="5 4"/>
      `,
      struct: `
        <circle cx="225" cy="265" r="32" fill="none" stroke="#9b72d6" stroke-dasharray="4 3" stroke-width="1.4"/>
        <text x="198" y="222" font-size="11.5" fill="#7c56b8">高光留白</text>
        <path class="flow-anim" d="M 382 195 C 395 320, 295 450, 155 445" fill="none" stroke="#9b72d6" stroke-width="2.2"/>
        <text x="392" y="295" font-size="11.5" fill="#7c56b8">明暗交界線</text>
        <path d="M 418 290 C 415 395, 340 475, 235 480" fill="none" stroke="#9b72d6" stroke-dasharray="4 4" stroke-width="1.4"/>
        <text x="415" y="425" font-size="11.5" fill="#7c56b8">反光帶</text>
      `,
      ink: `
        <circle cx="285" cy="340" r="165" fill="none" stroke="#201d24" stroke-width="2.3"/>
        <ellipse cx="368" cy="542" rx="150" ry="38" fill="none" stroke="#201d24" stroke-width="1.6"/>
      `,
      hatch: `
        ${Array.from({length: 18}, (_, i) => {
          const t = i / 17;
          const x1 = 375 - t * 210, y1 = 195 + t * 245;
          const x2 = x1 + 42, y2 = y1 + 38;
          return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${(x1+28).toFixed(1)} ${(y1+12).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#422f26" stroke-width="1.35"/>`;
        }).join('')}
        ${Array.from({length: 22}, (_, i) => {
          const t = i / 21;
          const x1 = 398 - t * 225, y1 = 215 + t * 255;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x1+28).toFixed(1)}" y2="${(y1-22).toFixed(1)}" stroke="#5c4234" stroke-width="1.05" opacity="0.85"/>`;
        }).join('')}
        ${hatchLines(240, 522, 488, 522, 26, -16, 42, '#2d2320', 1.25)}
        ${hatchLines(260, 530, 465, 530, 18, 18, 28, '#2d2320', 1.05)}
      `,
    },
  },
  {
    id: 'drill_curves',
    title: 'S 形與 C 形流暢曲線',
    tag: '入門 ★☆☆・髮絲前導',
    sub: '從直線過渡到動漫髮絲與身體曲線',
    steps: makeStepTips(
      ['在紙上先點出上、中、下三個定位點，想像線條像絲帶一樣自然滑過', '畫 C 形弧線時把手腕當圓心自然擺動，不要用手指硬拗！'],
      ['把兩條平行的 S 形曲線連起來，就變成一條有立體翻轉感的「立體絲帶」', '這跟畫動漫長髮髮束、衣服下擺的原理完全一模一樣。'],
      ['一氣呵成從起點滑到終點，起筆與收筆輕輕提起拉尖', '線條越果斷越平滑，畫慢反而容易手抖成鋸齒。'],
      ['在絲帶內彎折疊的背面加上短排線，立刻產生前後空間感', '每天花 2 分鐘畫滿半頁 S 形絲帶，畫頭髮速度會直接翻倍！']
    ),
    svg: {
      guide: `
        ${[130, 290, 450].map(x => `
          <circle cx="${x}" cy="95" r="4" fill="#4f94e8"/>
          <circle cx="${x + 35}" cy="240" r="4" fill="#4f94e8"/>
          <circle cx="${x - 20}" cy="390" r="4" fill="#4f94e8"/>
        `).join('')}
        <line x1="70" y1="455" x2="530" y2="455" stroke="#4f94e8" stroke-dasharray="5 5"/>
        <text x="72" y="72" font-size="12.5" fill="#3a79c9" font-weight="600">A. C 形與 S 形一筆拉尖曲線</text>
        <text x="72" y="482" font-size="12.5" fill="#3a79c9" font-weight="600">B. 立體翻轉絲帶（髮束基礎）</text>
      `,
      struct: `
        <path class="flow-anim" d="M 130 95 C 210 155, 70 295, 110 390" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <path class="flow-anim" d="M 290 95 C 375 165, 225 305, 270 390" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <path class="flow-anim" d="M 450 95 C 530 160, 395 295, 430 390" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <path class="flow-anim" d="M 90 565 C 185 495, 265 635, 360 555 C 420 505, 475 565, 515 545" fill="none" stroke="#9b72d6" stroke-width="2"/>
      `,
      ink: `
        <path d="M 130 95 C 210 155, 70 295, 110 390" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 155 100 C 232 162, 95 298, 132 392" fill="none" stroke="#1e1b22" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M 290 95 C 375 165, 225 305, 270 390" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 318 98 C 402 170, 252 308, 294 392" fill="none" stroke="#1e1b22" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M 450 95 C 530 160, 395 295, 430 390" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 88 552 C 180 482, 265 620, 360 542 C 420 492, 475 552, 518 532" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M 88 592 C 180 522, 265 660, 360 582 C 420 532, 475 592, 518 572" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <line x1="88" y1="552" x2="88" y2="592" stroke="#1e1b22" stroke-width="2"/>
        <line x1="518" y1="532" x2="518" y2="572" stroke="#1e1b22" stroke-width="2"/>
      `,
      hatch: `
        ${hatchLines(208, 540, 276, 588, 11, 0, 34, '#6b4c39', 1.1)}
        ${hatchLines(418, 515, 478, 542, 9, 0, 32, '#6b4c39', 1.1)}
      `,
    },
  },
  {
    id: 'drill_cubes',
    title: '二點透視方塊（空間感）',
    tag: '入門 ★☆☆・透視基礎',
    sub: '視平線＋左右消失點，建立 3D 體塊感',
    steps: makeStepTips(
      ['先畫一條水平「視平線（眼睛高度）」，在左右兩端各點一個消失點 VP1、VP2', '視平線以上的方塊看得到底面，視平線以下的方塊看得到頂面。'],
      ['先畫出最靠近你的「垂直前稜線」，再從上下兩端往左右消失點拉出收斂線', '只要所有平行邊都指回同一個消失點，方塊自然就不會畫歪！'],
      ['用鋼筆加重方塊可見的外輪廓，內部透視輔助線保留極細或省略', '把人物頭部、胸腔、骨盆想像成旋轉的方塊，角度就再也不怕畫崩。'],
      ['假設光源在左上，右側背光面用均勻單向排線壓暗，底部加上投影', '三個面分成「亮白、淺灰、深灰」，立體感瞬間跳出來！']
    ),
    svg: {
      guide: `
        <line x1="25" y1="300" x2="575" y2="300" stroke="#4f94e8" stroke-width="1.5"/>
        <circle cx="48" cy="300" r="5" fill="#4f94e8"/>
        <circle cx="552" cy="300" r="5" fill="#4f94e8"/>
        <text x="34" y="286" font-size="11.5" fill="#3a79c9" font-weight="600">VP1 左消失點</text>
        <text x="468" y="286" font-size="11.5" fill="#3a79c9" font-weight="600">VP2 右消失點</text>
        <!-- Rays to lower cube -->
        <line x1="48" y1="300" x2="310" y2="410" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
        <line x1="48" y1="300" x2="310" y2="575" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
        <line x1="552" y1="300" x2="310" y2="410" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
        <line x1="552" y1="300" x2="310" y2="575" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
        <!-- Rays to upper cube -->
        <line x1="48" y1="300" x2="295" y2="110" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
        <line x1="48" y1="300" x2="295" y2="215" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
        <line x1="552" y1="300" x2="295" y2="110" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
        <line x1="552" y1="300" x2="295" y2="215" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1"/>
      `,
      struct: `
        <line class="flow-anim" x1="310" y1="410" x2="310" y2="575" stroke="#9b72d6" stroke-width="2.4"/>
        <line class="flow-anim" x1="295" y1="110" x2="295" y2="215" stroke="#9b72d6" stroke-width="2.4"/>
        <polygon points="310,410 185,358 302,326 426,358" fill="none" stroke="#9b72d6" stroke-dasharray="4 3"/>
      `,
      ink: `
        <!-- Lower Cube (below horizon: top face visible) -->
        <polygon points="310,410 185,358 302,326 426,358" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linejoin="round"/>
        <polygon points="185,358 310,410 310,575 185,495" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linejoin="round"/>
        <polygon points="310,410 426,358 426,495 310,575" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- Upper Cube (above horizon: bottom face visible) -->
        <polygon points="295,110 205,152 205,235 295,215" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linejoin="round"/>
        <polygon points="295,110 385,152 385,235 295,215" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linejoin="round"/>
        <polygon points="205,235 295,215 385,235 295,258" fill="none" stroke="#1e1b22" stroke-width="1.9" stroke-linejoin="round"/>
      `,
      hatch: `
        ${hatchLines(316, 412, 420, 366, 15, 0, 140, '#4f3a2e', 1.2)}
        ${hatchLines(316, 430, 316, 560, 10, 106, -54, '#4f3a2e', 1.0)}
        ${hatchLines(300, 118, 380, 156, 11, 0, 74, '#5a4437', 1.1)}
        ${hatchLines(220, 236, 370, 236, 14, -8, 18, '#382a23', 1.1)}
      `,
    },
  },
];

// ---------- Mode 2: Layered Anime Portrait & Fountain-Pen Lessons ----------
const LESSONS = [
  {
    id: 'anime_front',
    title: '正面動漫頭像比例（Loomis）',
    tag: '動漫・頭像基礎',
    sub: '圓球＋十字線＋三庭五眼定點',
    steps: makeStepTips(
      ['畫一個圓作為顱骨，切出垂直中線與眉線、眼線、鼻底、下巴四條水平線', '日系美少女的下巴約從圓底往下延伸「半徑的 1/2」，臉部更顯精緻可愛。'],
      ['從圓兩側切出太陽穴平面，在臉頰 1/2 處微轉折收進尖柔下巴', '雙眼間距約等於「一隻眼睛寬」，耳朵上緣對齊眼角、下緣對齊鼻底。'],
      ['用鋼筆以俐落單線勾出臉頰、上粗下細的眼眶、小巧鼻點與微笑唇線', '頸部寬度約為臉寬的 1/3，鎖骨微呈淺 V 字延伸至肩膀。'],
      ['在下巴正下方、耳後與瀏海髮尾投影處加上細密鋼筆排線', '臉頰只用極輕斜線帶出紅暈，留白越多越有日系通透感！']
    ),
    svg: {
      guide: `
        <circle cx="300" cy="260" r="145" fill="none" stroke="#4f94e8" stroke-width="1.4" stroke-dasharray="6 4"/>
        <line x1="300" y1="85" x2="300" y2="520" stroke="#4f94e8" stroke-width="1.3"/>
        <line x1="120" y1="260" x2="480" y2="260" stroke="#4f94e8" stroke-dasharray="4 4"/>
        <line x1="120" y1="315" x2="480" y2="315" stroke="#4f94e8" stroke-width="1.2"/>
        <line x1="145" y1="378" x2="455" y2="378" stroke="#4f94e8" stroke-dasharray="4 4"/>
        <line x1="190" y1="455" x2="410" y2="455" stroke="#4f94e8" stroke-width="1.2"/>
        <text x="486" y="264" font-size="11" fill="#3a79c9">眉線</text>
        <text x="486" y="319" font-size="11" fill="#3a79c9">眼線 1/2</text>
        <text x="462" y="382" font-size="11" fill="#3a79c9">鼻底</text>
        <text x="418" y="459" font-size="11" fill="#3a79c9">下巴</text>
      `,
      struct: `
        <path class="flow-anim" d="M 164 260 L 172 355 L 222 422 L 300 455 L 378 422 L 428 355 L 436 260" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <rect x="198" y="294" width="66" height="44" rx="10" fill="none" stroke="#9b72d6" stroke-dasharray="4 3"/>
        <rect x="336" y="294" width="66" height="44" rx="10" fill="none" stroke="#9b72d6" stroke-dasharray="4 3"/>
        <path d="M 262 455 L 258 545 M 338 455 L 342 545 M 145 585 Q 300 545 455 585" fill="none" stroke="#9b72d6" stroke-width="1.5"/>
      `,
      ink: `
        <!-- Jaw & Face -->
        <path d="M 168 278 C 168 355, 205 426, 300 454 C 395 426, 432 355, 432 278" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <!-- Eyes -->
        <path d="M 196 306 Q 230 286 264 306" fill="none" stroke="#1e1b22" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M 336 306 Q 370 286 404 306" fill="none" stroke="#1e1b22" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M 205 334 Q 232 340 256 333" fill="none" stroke="#1e1b22" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 344 333 Q 368 340 395 334" fill="none" stroke="#1e1b22" stroke-width="1.6" stroke-linecap="round"/>
        <ellipse cx="232" cy="316" rx="18" ry="21" fill="none" stroke="#1e1b22" stroke-width="2"/>
        <ellipse cx="368" cy="316" rx="18" ry="21" fill="none" stroke="#1e1b22" stroke-width="2"/>
        <circle cx="232" cy="317" r="7.5" fill="#1e1b22"/>
        <circle cx="368" cy="317" r="7.5" fill="#1e1b22"/>
        <circle cx="224" cy="308" r="4.5" fill="#faf5ea"/>
        <circle cx="360" cy="308" r="4.5" fill="#faf5ea"/>
        <!-- Brows, Nose, Mouth -->
        <path d="M 194 274 Q 230 264 264 273" fill="none" stroke="#1e1b22" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M 336 273 Q 370 264 406 274" fill="none" stroke="#1e1b22" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M 298 370 L 301 376" stroke="#1e1b22" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M 278 408 Q 300 417 322 408" fill="none" stroke="#1e1b22" stroke-width="2" stroke-linecap="round"/>
        <!-- Neck & Collarbone -->
        <path d="M 262 446 C 262 495, 255 535, 238 552 M 338 446 C 338 495, 345 535, 362 552" fill="none" stroke="#1e1b22" stroke-width="2.1"/>
        <path d="M 145 588 Q 225 552 275 568 M 455 588 Q 375 552 325 568" fill="none" stroke="#1e1b22" stroke-width="2"/>
        <!-- Flowing Hair Outline -->
        <path d="M 152 290 C 138 180, 200 95, 300 95 C 400 95, 462 180, 448 290 C 460 395, 438 490, 405 538 M 152 290 C 140 395, 162 490, 195 538" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 176 268 Q 225 220 262 276 Q 295 215 322 278 Q 368 220 424 268" fill="none" stroke="#1e1b22" stroke-width="1.9" stroke-linecap="round"/>
      `,
      hatch: `
        ${hatchLines(266, 456, 334, 456, 12, -4, 34, '#6b4c39', 1.15)}
        ${hatchLines(272, 462, 328, 462, 8, 8, 22, '#6b4c39', 0.95)}
        ${hatchLines(192, 355, 232, 355, 6, -5, 12, '#d87a96', 1.0)}
        ${hatchLines(368, 355, 408, 355, 6, -5, 12, '#d87a96', 1.0)}
        ${hatchLines(218, 298, 246, 298, 7, 0, 14, '#5a3648', 1.1)}
        ${hatchLines(354, 298, 382, 298, 7, 0, 14, '#5a3648', 1.1)}
      `,
    },
  },
  {
    id: 'anime_34',
    title: '3/4 側面臉型與精靈耳',
    tag: 'Erin 同款構圖',
    sub: '臉頰微凸弧線與透視收縮',
    steps: makeStepTips(
      ['畫圓後把中軸線向右微彎偏移 1/3，建立 3/4 立體球面感', '注意：遠側（右眼）會因透視變窄約 20%，不要畫成跟左眼一樣寬！'],
      ['遠側輪廓線在眉骨微凹、顴骨微凸、再順滑收向下巴', '精靈耳從近側耳根往後上方約 25° 延伸，耳尖略帶輕微上翹。'],
      ['勾勒靈動大眼與側分瀏海，讓近側髮束自然垂落修飾臉頰', '下巴到耳根的顎線一筆輕帶，呈現柔美立體感。'],
      ['在耳廓凹槽、下巴投影與後頸頭髮內側加上細緻平行排線', '這就是 Erin 兩張鋼筆畫最核心的 3/4 角度結構！']
    ),
    svg: {
      guide: `
        <circle cx="290" cy="265" r="142" fill="none" stroke="#4f94e8" stroke-dasharray="6 4" stroke-width="1.3"/>
        <path d="M 328 126 Q 372 265 335 458" fill="none" stroke="#4f94e8" stroke-width="1.4"/>
        <path d="M 155 305 Q 325 322 435 302" fill="none" stroke="#4f94e8" stroke-width="1.2"/>
        <ellipse cx="212" cy="272" rx="48" ry="88" fill="none" stroke="#4f94e8" stroke-dasharray="4 4"/>
      `,
      struct: `
        <path class="flow-anim" d="M 418 255 Q 432 308 426 355 Q 408 418 335 454 L 235 412 L 208 335" fill="none" stroke="#9b72d6" stroke-width="1.9"/>
        <polygon points="198,308 118,282 192,348" fill="none" stroke="#9b72d6" stroke-dasharray="4 3" stroke-width="1.5"/>
        <text x="108" y="272" font-size="11.5" fill="#7c56b8">精靈耳 25°</text>
      `,
      ink: `
        <path d="M 412 252 C 424 295, 428 338, 418 368 C 402 415, 365 446, 332 454 C 275 442, 232 406, 212 355" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <!-- Pointed Elf Ear -->
        <path d="M 206 312 C 175 296, 142 288, 114 282 C 138 312, 168 334, 206 346" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M 196 318 Q 164 308 136 294" fill="none" stroke="#1e1b22" stroke-width="1.3"/>
        <!-- Near Eye (Left) & Foreshortened Far Eye (Right) -->
        <path d="M 244 306 Q 282 286 316 310" fill="none" stroke="#1e1b22" stroke-width="4.2" stroke-linecap="round"/>
        <ellipse cx="282" cy="318" rx="19" ry="22" fill="none" stroke="#1e1b22" stroke-width="2"/>
        <circle cx="284" cy="319" r="8" fill="#1e1b22"/><circle cx="276" cy="310" r="4.5" fill="#faf5ea"/>
        <path d="M 362 308 Q 390 290 412 308" fill="none" stroke="#1e1b22" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="388" cy="318" rx="14" ry="21" fill="none" stroke="#1e1b22" stroke-width="2"/>
        <circle cx="390" cy="319" r="6.5" fill="#1e1b22"/><circle cx="384" cy="310" r="4" fill="#faf5ea"/>
        <!-- Nose & Gentle Smile -->
        <path d="M 356 364 L 364 373 L 356 376" fill="none" stroke="#1e1b22" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M 326 408 Q 348 416 368 406" fill="none" stroke="#1e1b22" stroke-width="2" stroke-linecap="round"/>
        <!-- Silver Wavy Side Hair -->
        <path d="M 205 280 C 175 180, 235 98, 325 104 C 415 110, 462 185, 446 290 C 460 390, 444 475, 412 528" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
        <path d="M 218 265 Q 272 205 322 276 Q 368 212 422 252" fill="none" stroke="#1e1b22" stroke-width="1.9"/>
        <path d="M 244 422 L 244 535 M 318 450 L 326 535" fill="none" stroke="#1e1b22" stroke-width="2"/>
      `,
      hatch: `
        ${hatchLines(248, 444, 314, 460, 11, -3, 38, '#6b4c39', 1.15)}
        ${hatchLines(152, 306, 198, 324, 8, -4, 14, '#7c5a46', 1.0)}
        ${hatchLines(248, 355, 290, 355, 7, -5, 13, '#d87a96', 1.0)}
        ${hatchLines(376, 352, 408, 352, 5, -4, 12, '#d87a96', 1.0)}
      `,
    },
  },
  {
    id: 'anime_eyes',
    title: '日系大眼＆睫毛筆壓變化',
    tag: '五官・靈魂',
    sub: '上重下輕眼線與瞳孔明暗層次',
    steps: makeStepTips(
      ['先畫出一個微傾斜的平行四邊形眼框，確認眼頭低、眼尾微揚', '瞳孔佔整個眼眶約 60%，太小會顯兇、太大會失去眼白呼吸感。'],
      ['在瞳孔內圈出 1 大 1 小兩個高光圓（留白禁區！）與中央瞳仁', '上眼皮折痕線距離上睫毛約 1/5 眼高，線條要極細輕盈。'],
      ['上眼線中央最粗、兩端拉尖收細，眼尾順勢勾出 2–3 根上翹睫毛', '下眼線只畫中段與眼尾，眼頭留白會讓眼神看起來溫柔通透。'],
      ['瞳孔上半部疊加垂直細排線壓暗，下半部留亮呈現寶石透光感', '下眼瞼內緣加一點極輕的投影線，眼睛立體度瞬間翻倍！']
    ),
    svg: {
      guide: `
        <polygon points="105,300 495,270 475,455 125,470" fill="none" stroke="#4f94e8" stroke-dasharray="6 4" stroke-width="1.3"/>
        <line x1="80" y1="370" x2="520" y2="370" stroke="#4f94e8" stroke-dasharray="4 4"/>
        <line x1="305" y1="190" x2="305" y2="540" stroke="#4f94e8" stroke-dasharray="4 4"/>
      `,
      struct: `
        <ellipse cx="305" cy="378" rx="92" ry="102" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <circle cx="305" cy="382" r="34" fill="none" stroke="#9b72d6" stroke-width="1.5"/>
        <circle cx="256" cy="330" r="24" fill="none" stroke="#9b72d6" stroke-dasharray="3 3" stroke-width="1.5"/>
        <circle cx="348" cy="422" r="11" fill="none" stroke="#9b72d6" stroke-dasharray="3 3" stroke-width="1.4"/>
        <path class="flow-anim" d="M 110 355 Q 305 225 495 320" fill="none" stroke="#9b72d6" stroke-width="2"/>
      `,
      ink: `
        <!-- Double Eyelid & Brow -->
        <path d="M 110 210 Q 300 165 505 215" fill="none" stroke="#1e1b22" stroke-width="4" stroke-linecap="round"/>
        <path d="M 160 262 Q 310 218 452 268" fill="none" stroke="#1e1b22" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Thick Sculpted Upper Lash -->
        <path d="M 105 352 C 190 250, 385 244, 495 318 C 460 302, 390 278, 305 278 C 215 278, 155 312, 105 352 Z" fill="#1e1b22"/>
        <!-- Outer Lashes -->
        <path d="M 468 302 Q 505 282 528 265 M 482 315 Q 518 304 538 296 M 440 288 Q 466 262 480 245" fill="none" stroke="#1e1b22" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Lower Lid -->
        <path d="M 155 458 Q 305 492 465 446" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 428 460 L 444 476 M 400 468 L 412 484 M 368 474 L 376 488" stroke="#1e1b22" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Iris & Pupil -->
        <path d="M 216 322 A 92 102 0 1 0 394 322" fill="none" stroke="#1e1b22" stroke-width="3"/>
        <circle cx="305" cy="382" r="32" fill="#231c24"/>
        <circle cx="256" cy="330" r="24" fill="#faf5ea" stroke="#1e1b22" stroke-width="1.4"/>
        <circle cx="348" cy="422" r="11" fill="#faf5ea" stroke="#1e1b22" stroke-width="1.2"/>
      `,
      hatch: `
        ${hatchLines(224, 294, 386, 294, 22, 0, 76, '#5c3148', 1.5)}
        ${hatchLines(232, 300, 378, 300, 14, -14, 60, '#5c3148', 1.1)}
        ${hatchLines(238, 430, 372, 430, 14, 0, 26, '#c46a8e', 1.1)}
        ${hatchLines(140, 286, 460, 286, 16, -6, 24, '#7d6356', 1.0)}
      `,
    },
  },
  {
    id: 'anime_hair',
    title: '波浪捲髮分組與留白高光',
    tag: '鋼筆・髮絲流動',
    sub: '先畫大絲帶塊面，再細分髮梢與天使環',
    steps: makeStepTips(
      ['標出頭頂「髮旋／分線點」，所有髮束都必須從這一點放射長出', '頭髮一定要高於頭骨輪廓約 1.5–2 cm，才會有蓬鬆空氣感！'],
      ['把複雜捲髮拆成 4–5 條寬「S 形絲帶」，先確定大起伏與內彎方向', '大塊面順暢之後，畫面就已經成功 80%，切忌一開始就一根根硬畫。'],
      ['順著絲帶邊緣以流暢長線畫出主輪廓，髮尾自然收尖並加幾縷細碎飛髮', '線條交疊處留出前後遮擋關係，捲度立體感立刻出來。'],
      ['在髮根與髮尾轉折處順著髮流排線，中段留出一圈乾淨白帶作為「天使環高光」', '這正是 Erin 銀白捲髮在鋼筆畫中閃亮輕盈的秘訣！']
    ),
    svg: {
      guide: `
        <circle cx="300" cy="245" r="130" fill="none" stroke="#4f94e8" stroke-dasharray="5 5"/>
        <circle cx="325" cy="112" r="7" fill="#4f94e8"/>
        <text x="342" y="116" font-size="12" fill="#3a79c9" font-weight="600">側分髮線起點</text>
        <path d="M 155 245 Q 300 205 445 245" fill="none" stroke="#4f94e8" stroke-width="1.4" stroke-dasharray="4 4"/>
        <text x="452" y="249" font-size="11" fill="#3a79c9">天使環高光帶</text>
      `,
      struct: `
        <path class="flow-anim" d="M 325 114 C 225 140, 165 260, 178 395 C 188 485, 130 560, 175 618" fill="none" stroke="#9b72d6" stroke-width="2.2"/>
        <path class="flow-anim" d="M 325 114 C 410 148, 452 265, 434 402 C 420 495, 482 555, 428 620" fill="none" stroke="#9b72d6" stroke-width="2.2"/>
        <path class="flow-anim" d="M 325 114 C 295 190, 260 255, 222 310" fill="none" stroke="#9b72d6" stroke-width="2"/>
      `,
      ink: `
        <!-- Left Flowing Curl Group -->
        <path d="M 325 106 C 212 108, 132 198, 138 330 C 144 435, 102 520, 152 605 C 185 642, 232 612, 212 565 C 194 522, 222 448, 212 360" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 212 360 C 232 455, 245 535, 206 595" fill="none" stroke="#1e1b22" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Right Flowing Curl Group -->
        <path d="M 325 106 C 425 115, 482 208, 472 340 C 462 442, 505 522, 448 608 C 415 645, 368 612, 392 562 C 412 518, 388 446, 396 355" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Sweeping Side Bangs -->
        <path d="M 325 106 C 308 188, 262 268, 205 322 C 258 292, 308 245, 336 175 C 345 232, 376 286, 418 320 C 392 258, 376 190, 355 124" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linejoin="round"/>
      `,
      hatch: `
        ${hatchLines(295, 118, 352, 122, 10, -18, 52, '#5a4842', 1.1)}
        ${hatchLines(146, 310, 198, 325, 10, -8, 65, '#5a4842', 1.1)}
        ${hatchLines(406, 325, 462, 312, 10, 8, 68, '#5a4842', 1.1)}
        ${hatchLines(152, 545, 206, 558, 9, 12, 48, '#5a4842', 1.15)}
        ${hatchLines(394, 558, 448, 545, 9, -12, 48, '#5a4842', 1.15)}
      `,
    },
  },
  {
    id: 'anime_knit',
    title: '針織衫摺皺＆鋼筆排線',
    tag: '衣紋・質感',
    sub: '受力點放射摺皺＋V字針織紋理',
    steps: makeStepTips(
      ['先定出雙肩、鎖骨與寬鬆領口的弧線，確認衣服是「貼在人體上」的', '露肩針織衫的重點在於領口自然滑落到上臂的柔和弧度。'],
      ['標出腋下與手肘彎折處的「受力拉扯點」，所有布料摺皺都從這些點放射出去', '記住：厚針織布料的摺皺少而圓潤，不要畫成薄襯衫的尖銳碎摺。'],
      ['用略帶微頓感的鋼筆線勾勒羅紋領口、厚實袖口與垂墜衣身', '衣褶暗縫處適度加粗線條，增加毛衣的厚軟份量感。'],
      ['順著布面走勢畫出整齊的「小 V 字針織排線」，暗處再疊一層斜向陰影', '不需要整件畫滿 V 字，重點畫在轉折與暗面交界處就非常有手繪味！']
    ),
    svg: {
      guide: `
        <path d="M 110 215 Q 300 295 490 215" fill="none" stroke="#4f94e8" stroke-width="1.5" stroke-dasharray="5 5"/>
        <circle cx="195" cy="365" r="7" fill="#4f94e8"/>
        <circle cx="405" cy="365" r="7" fill="#4f94e8"/>
        <text x="115" y="369" font-size="11.5" fill="#3a79c9">拉扯受力點</text>
        <text x="420" y="369" font-size="11.5" fill="#3a79c9">拉扯受力點</text>
      `,
      struct: `
        <path class="flow-anim" d="M 195 365 Q 255 410 310 435 M 195 365 Q 230 465 255 545" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <path class="flow-anim" d="M 405 365 Q 345 415 290 448 M 405 365 Q 372 470 350 555" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
      `,
      ink: `
        <!-- Off-shoulder Ribbed Collar -->
        <path d="M 92 225 Q 200 288 300 322 Q 400 288 508 225" fill="none" stroke="#1e1b22" stroke-width="2.4"/>
        <path d="M 86 262 Q 198 326 300 362 Q 402 326 514 262" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
        <!-- Sleeves & Body -->
        <path d="M 92 225 C 72 340, 68 485, 98 615 L 188 615 L 195 375" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M 508 225 C 528 340, 532 485, 502 615 L 412 615 L 405 375" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M 195 375 C 192 475, 198 555, 205 620 L 395 620 C 402 555, 408 475, 405 375" fill="none" stroke="#1e1b22" stroke-width="2.3"/>
        <line x1="300" y1="362" x2="300" y2="620" stroke="#1e1b22" stroke-width="2"/>
        <circle cx="300" cy="435" r="10" fill="none" stroke="#1e1b22" stroke-width="1.8"/>
        <circle cx="300" cy="535" r="10" fill="none" stroke="#1e1b22" stroke-width="1.8"/>
      `,
      hatch: `
        ${Array.from({length: 20}, (_, i) => {
          const t = i / 19;
          const x = 96 + t * 408;
          const y = 230 + Math.sin(t * Math.PI) * 90;
          return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y+34).toFixed(1)}" stroke="#5c473b" stroke-width="1.15"/>`;
        }).join('')}
        ${Array.from({length: 12}, (_, r) => Array.from({length: 7}, (_, c) => {
          const x = 212 + c * 28 + (r % 2) * 4;
          const y = 395 + r * 19;
          return `<path d="M ${x-5} ${y-4} L ${x} ${y+3} L ${x+5} ${y-4}" fill="none" stroke="#7a5d4b" stroke-width="1.0"/>`;
        }).join('')).join('')}
        ${hatchLines(198, 385, 224, 395, 7, 10, 145, '#594235', 1.05)}
        ${hatchLines(376, 395, 402, 385, 7, -10, 145, '#594235', 1.05)}
      `,
    },
  },
  {
    id: 'anime_chibi',
    title: 'Q 版二頭身比例（新手首選）',
    tag: '入門 ★☆☆・10分鐘完稿',
    sub: '頭:身 = 1:1，圓潤大頭超有成就感',
    steps: makeStepTips(
      ['畫出上下兩個一樣高的等分框：上半部是圓滾滾的大頭，下半部是小小身體', 'Q 版人物的可愛秘訣就是「頭超大、五官集中偏低、手腳圓短」！'],
      ['頭部的臉頰往下微鼓像麻糬，身體簡化成「小梯形上衣＋A 字百褶裙＋兩根小柱子腿」', '不需要畫鎖骨或複雜關節，比例容錯率超高，新手畫完立刻超可愛！'],
      ['用圓潤流暢的鋼筆線描出大眼、小微笑、蓬鬆捲髮與雙手捧杯子', '把頭的外框線畫得稍微明顯一點，Q 版角色會像貼紙一樣俐落可愛。'],
      ['只在百褶裙、臉頰紅暈與腳底小投影加上簡單排線即可完成', '切記 Q 版不要疊太多厚重陰影，保持乾淨留白最耐看！']
    ),
    svg: {
      guide: `
        <line x1="95" y1="85" x2="505" y2="85" stroke="#4f94e8" stroke-dasharray="5 4"/>
        <line x1="95" y1="365" x2="505" y2="365" stroke="#4f94e8" stroke-width="1.4"/>
        <line x1="95" y1="645" x2="505" y2="645" stroke="#4f94e8" stroke-dasharray="5 4"/>
        <line x1="300" y1="70" x2="300" y2="660" stroke="#4f94e8" stroke-dasharray="4 4"/>
        <text x="512" y="230" font-size="12" fill="#3a79c9" font-weight="600">1 頭高</text>
        <text x="512" y="510" font-size="12" fill="#3a79c9" font-weight="600">1 身高</text>
        <circle cx="300" cy="225" r="132" fill="none" stroke="#4f94e8" stroke-dasharray="5 4"/>
      `,
      struct: `
        <path class="flow-anim" d="M 225 365 L 200 475 L 400 475 L 375 365 Z" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <path d="M 218 475 L 204 548 L 396 548 L 382 475 Z" fill="none" stroke="#9b72d6" stroke-dasharray="4 3"/>
        <rect x="242" y="548" width="42" height="92" rx="18" fill="none" stroke="#9b72d6"/>
        <rect x="316" y="548" width="42" height="92" rx="18" fill="none" stroke="#9b72d6"/>
      `,
      ink: `
        <!-- Chibi Head & Elf Ears -->
        <path d="M 186 228 C 180 302, 224 358, 300 358 C 376 358, 420 302, 414 228" fill="none" stroke="#1e1b22" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M 184 252 L 138 238 L 182 280 M 416 252 L 462 238 L 418 280" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Big Sparkly Chibi Eyes -->
        <ellipse cx="242" cy="264" rx="26" ry="30" fill="none" stroke="#1e1b22" stroke-width="3.2"/>
        <ellipse cx="358" cy="264" rx="26" ry="30" fill="none" stroke="#1e1b22" stroke-width="3.2"/>
        <circle cx="244" cy="266" r="13" fill="#1e1b22"/><circle cx="234" cy="254" r="7" fill="#faf5ea"/>
        <circle cx="356" cy="266" r="13" fill="#1e1b22"/><circle cx="346" cy="254" r="7" fill="#faf5ea"/>
        <path d="M 288 318 Q 300 328 312 318" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Fluffy Wavy Chibi Hair -->
        <path d="M 162 265 C 148 155, 212 88, 300 88 C 388 88, 452 155, 438 265 C 446 318, 428 356, 398 372 M 162 265 C 154 318, 172 356, 202 372" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 185 215 Q 235 168 268 220 Q 300 165 332 220 Q 365 168 415 215" fill="none" stroke="#1e1b22" stroke-width="2"/>
        <!-- Oversized Cardigan, Cup & Pleated Skirt -->
        <path d="M 226 362 C 198 386, 188 450, 202 485 L 254 485 M 374 362 C 402 386, 412 450, 398 485 L 346 485" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <rect x="268" y="408" width="64" height="62" rx="8" fill="#faf5ea" stroke="#1e1b22" stroke-width="2.2"/>
        <path d="M 218 485 L 204 548 L 396 548 L 382 485 Z" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- Cute Chibi Legs & Shoes -->
        <path d="M 250 548 L 248 618 Q 246 642 272 642 Q 290 642 288 618 L 284 548" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
        <path d="M 316 548 L 312 618 Q 310 642 328 642 Q 354 642 352 618 L 350 548" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
      `,
      hatch: `
        ${hatchLines(214, 492, 386, 492, 16, -6, 52, '#3d302a', 1.3)}
        ${hatchLines(198, 298, 232, 298, 5, -4, 12, '#d87a96', 1.1)}
        ${hatchLines(368, 298, 402, 298, 5, -4, 12, '#d87a96', 1.1)}
        ${hatchLines(225, 646, 375, 646, 14, -10, 12, '#6e5749', 1.0)}
      `,
    },
  },
  {
    id: 'anime_hands',
    title: '手部「連指手套」簡化結構法',
    tag: '入門 ★☆☆・攻克畫手',
    sub: '先畫梯形手掌＋四指手套塊，最後才切手指',
    steps: makeStepTips(
      ['畫手最忌諱「一根一根接出來」！先畫一個微扁五邊形當手掌，長度≈中指長度', '大拇指根部是一個獨立的「小三角形肉墊」，長在手掌側面而不是底部。'],
      ['把四根手指先合併成一塊「連指手套」大形狀，確認外緣弧線（中指最高、小指最低）', '手指關節與指尖全都在三條平行的「扇形弧線」上，不會畫成長短失調。'],
      ['沿著手套大塊切分出食指、中指、無名指與小指，指縫處留出微小 Y 字轉折', '女生動漫手部線條要纖細柔和，指尖微收圓潤、關節處輕輕帶過即可。'],
      ['只在手掌心窩、指縫交界與手腕內側加上極輕的短排線', '畫完這一課，再去臨摹「③ 實圖臨摹 → 手部基礎 4 格表」會瞬間開竅！']
    ),
    svg: {
      guide: `
        <polygon points="215,540 198,370 295,345 388,372 372,540" fill="none" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <path d="M 150 225 Q 300 120 445 240" fill="none" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.3"/>
        <path d="M 178 295 Q 300 222 418 308" fill="none" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1.1"/>
        <text x="415" y="182" font-size="11.5" fill="#3a79c9">指尖扇形弧</text>
        <text x="396" y="458" font-size="11.5" fill="#3a79c9">手掌 1 : 中指 1</text>
      `,
      struct: `
        <path class="flow-anim" d="M 198 370 L 188 188 Q 295 128 408 215 L 388 372 Z" fill="none" stroke="#9b72d6" stroke-width="1.9"/>
        <polygon points="198,370 112,355 178,492 215,540" fill="none" stroke="#9b72d6" stroke-dasharray="4 3" stroke-width="1.6"/>
        <text x="86" y="344" font-size="11.5" fill="#7c56b8">拇指三角塊</text>
      `,
      ink: `
        <!-- Wrist & Palm -->
        <path d="M 225 650 L 218 545 C 185 505, 162 458, 128 386 C 118 362, 140 344, 158 362 L 204 420" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Index, Middle, Ring, Pinky -->
        <path d="M 204 420 L 198 365 L 182 215 C 180 192, 212 190, 216 212 L 236 350" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 236 350 L 258 175 C 260 152, 294 154, 294 176 L 288 348" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 288 348 L 326 192 C 330 170, 362 178, 356 200 L 336 362" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 336 362 L 384 242 C 392 222, 418 234, 410 256 L 378 388 C 386 458, 378 518, 358 552 L 352 650" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <!-- Palm Creases -->
        <path d="M 228 418 Q 292 405 348 426 M 242 456 Q 288 475 304 522" fill="none" stroke="#1e1b22" stroke-width="1.3" opacity="0.7"/>
      `,
      hatch: `
        ${hatchLines(224, 540, 256, 548, 7, -6, 75, '#6b4c39', 1.05)}
        ${hatchLines(340, 385, 372, 392, 6, -4, 95, '#6b4c39', 1.0)}
        ${hatchLines(228, 344, 344, 360, 10, -4, 20, '#6b4c39', 0.95)}
      `,
    },
  },
  ...(window.ASSEMBLY_LESSONS || []),
  {
    id: 'anime_fullbody_simple',
    hatchUnderlay: true,
    title: '總組裝 ⑥：正面全身合體（Erin A 字站姿）',
    tag: '部位組裝 6/6・全身總合體',
    sub: '把剛才練完的「臉→頸肩→雙臂→百褶裙→腿鞋」一步步組合成完整全身！',
    steps: [
      { name: '1. 對稱中軸＆火柴人', layers: { guide: true,  struct: false, ink: false, lineart: false, hatch: false }, tip: '先畫正中央鉛垂線＋5 頭身橫線，左右對稱點出肩、肘、手、膝、腳關節', sub: '雙手自然微張成「A 字」不重疊身體，是新手最容易抓準比例的姿勢！' },
      { name: '2. 幾何方塊素體',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: false }, tip: '用最簡單的幾何圖形套上去：圓頭、梯形上身、倒梯形骨盆、直圓柱四肢', sub: '把身體當成「積木」來拼，先不管衣服與頭髮，確認左右粗細對稱即可。' },
      { name: '3. 簡化服裝＆五官起型', layers: { guide: false, struct: true,  ink: true,  lineart: false, hatch: false }, tip: '在素體外圍畫出頭髮大外型、瀏海分塊、手臂與連指手、T 恤與 A 字裙輪廓', sub: '這一步先把「衣服包在身體外面」的大剪影與雙眼位置定出來，不用急著畫細捲髮！' },
      { name: '4. 細化純線稿（去陰影）', layers: { guide: false, struct: false, ink: false, lineart: true,  hatch: false }, tip: '進階細化：把髮束捲度、雙眼瞳孔、領口蝴蝶結、手指與百褶裙線條畫乾淨（先不塗陰影！）', sub: '只看純線稿對照，先把所有結構線畫準；也可勾選右側「結構幾何層」疊圖核對。' },
      { name: '5. 鋼筆排線完稿（Erin）', layers: { guide: false, struct: false, ink: false, lineart: false, hatch: true  }, tip: '最後加上 45° 排線陰影、百褶裙暗面、微粉腮紅、眼眸漸層與腳下投影完成！', sub: '對比第 4 步與第 5 步，你會發現完稿感其實只差「重點排線＋留白」！' },
      { name: '6. 透視疊圖檢視',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: true  }, tip: '骨架＋幾何素體直接疊在 Erin 完稿上，一眼看懂正面對稱與衣服包覆關係！', sub: '可自由調整右側各圖層透明度，照著紙上一步步拆解練習。' },
    ],
    svg: {
      guide: `
        <!-- 5-head symmetric proportion rulers aligned to beginner_apose_erin.jpg -->
        ${[
          [43,  '0 頭頂'],
          [170, '1 下巴'],
          [317, '2 腰線'],
          [424, '3 襠底'],
          [524, '4 膝蓋'],
          [696, '5.2 腳底'],
        ].map(([y, lbl]) => `
          <line x1="72" y1="${y}" x2="524" y2="${y}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.1"/>
          <text x="530" y="${y + 4}" font-size="11" fill="#3a79c9" font-weight="600">${lbl}</text>
        `).join('')}
        <!-- Vertical symmetry axis -->
        <line x1="300" y1="26" x2="300" y2="708" stroke="#4f94e8" stroke-dasharray="4 4" stroke-width="1.2"/>
        <!-- Symmetric A-pose stick skeleton -->
        <line class="flow-anim" x1="300" y1="108" x2="300" y2="412" stroke="#3a79c9" stroke-width="2.3"/>
        <line x1="248" y1="210" x2="352" y2="210" stroke="#3a79c9" stroke-width="2.4"/>
        <line x1="264" y1="412" x2="336" y2="412" stroke="#3a79c9" stroke-width="2.4"/>
        <!-- Arms (symmetric A-pose) -->
        <polyline points="248,210 227,308 198,387" fill="none" stroke="#3a79c9" stroke-width="2.2"/>
        <polyline points="352,210 373,308 402,387" fill="none" stroke="#3a79c9" stroke-width="2.2"/>
        <!-- Legs (straight relaxed stance) -->
        <polyline points="270,412 272,524 275,648 274,692" fill="none" stroke="#3a79c9" stroke-width="2.3"/>
        <polyline points="330,412 328,524 325,648 326,692" fill="none" stroke="#3a79c9" stroke-width="2.3"/>
        <!-- Joint dots -->
        ${[[248,210],[352,210],[227,308],[373,308],[198,387],[402,387],[270,412],[330,412],[272,524],[328,524],[275,648],[325,648]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#faf5ea" stroke="#3a79c9" stroke-width="2.2"/>`).join('')}
      `,
      struct: `
        <!-- Head sphere & front crosshair -->
        <ellipse cx="300" cy="108" rx="48" ry="62" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <line x1="252" y1="124" x2="348" y2="124" stroke="#9b72d6" stroke-width="1.3"/>
        <line x1="300" y1="46" x2="300" y2="170" stroke="#9b72d6" stroke-width="1.3"/>
        <!-- Neck cylinder -->
        <rect x="286" y="170" width="28" height="34" rx="6" fill="none" stroke="#9b72d6" stroke-width="1.6"/>
        <!-- Torso trapezoid (ribcage) & Pelvis trapezoid -->
        <polygon points="252,210 348,210 338,314 262,314" fill="none" stroke="#9b72d6" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="262,320 338,320 352,418 248,418" fill="none" stroke="#9b72d6" stroke-width="2" stroke-linejoin="round"/>
        <!-- Cylindrical arms -->
        <path d="M 238 214 L 214 308 L 188 386 M 258 220 L 238 310 L 208 390" fill="none" stroke="#9b72d6" stroke-width="1.6"/>
        <path d="M 362 214 L 386 308 L 412 386 M 342 220 L 362 310 L 392 390" fill="none" stroke="#9b72d6" stroke-width="1.6"/>
        <!-- Cylindrical thighs & calves -->
        <path d="M 248 420 L 257 524 L 265 648 M 292 420 L 288 524 L 285 648" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <path d="M 308 420 L 312 524 L 315 648 M 352 420 L 343 524 L 335 648" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
      `,
      ink: `
        <!-- Hair Mass, Bangs Block & Cute Elf Ears -->
        <path d="M 248 118 L 230 124 L 247 134 M 352 118 L 370 124 L 353 134" fill="none" stroke="#1e1b22" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M 244 176 C 232 136, 236 68, 272 48 C 288 42, 312 42, 328 48 C 364 68, 368 136, 356 176 C 364 194, 348 202, 336 194 M 244 176 C 236 194, 252 202, 264 194" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linecap="round"/>
        <!-- Simple Bangs & Face Contour + Eye/Mouth Placement -->
        <path d="M 254 114 Q 272 86 286 112 Q 302 82 314 112 Q 328 86 346 114" fill="none" stroke="#1e1b22" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 256 116 C 256 146, 276 167, 300 170 C 324 167, 344 146, 344 116" fill="none" stroke="#1e1b22" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M 265 123 Q 276 116 288 123 M 312 123 Q 324 116 335 123" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <ellipse cx="277" cy="128" rx="6" ry="6.5" fill="none" stroke="#1e1b22" stroke-width="1.5"/>
        <ellipse cx="323" cy="128" rx="6" ry="6.5" fill="none" stroke="#1e1b22" stroke-width="1.5"/>
        <path d="M 299 140 L 301 142 M 292 153 Q 300 158 308 153" fill="none" stroke="#1e1b22" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Neck, Short-Sleeve T-Shirt & Collar Ribbon -->
        <path d="M 288 170 L 286 204 M 312 170 L 314 204" fill="none" stroke="#1e1b22" stroke-width="1.9"/>
        <path d="M 282 204 Q 300 220 318 204 M 294 218 L 284 228 L 296 226 Z M 306 218 L 316 228 L 304 226 Z" fill="none" stroke="#1e1b22" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M 282 204 L 244 210 L 214 274 L 244 286 L 254 260 L 256 318 Q 300 322 344 318 L 346 260 L 356 286 L 386 274 L 356 210 L 318 204" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Arms & Simplified Mitten Hands -->
        <path d="M 222 278 L 194 382 C 180 398, 174 416, 182 422 C 190 426, 200 412, 206 396 L 242 285" fill="none" stroke="#1e1b22" stroke-width="2" stroke-linejoin="round"/>
        <path d="M 378 278 L 406 382 C 420 398, 426 416, 418 422 C 410 426, 400 412, 394 396 L 358 285" fill="none" stroke="#1e1b22" stroke-width="2" stroke-linejoin="round"/>
        <!-- A-line Pleated Skirt & Waistband -->
        <path d="M 256 318 L 218 446 Q 300 458 382 446 L 344 318 M 254 328 Q 300 333 346 328" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linejoin="round"/>
        ${[246,272,300,328,354].map(x => `<line x1="${x}" y1="330" x2="${x + (x-300)*0.24}" y2="448" stroke="#1e1b22" stroke-width="1.3" opacity="0.8"/>`).join('')}
        <!-- Legs, Knee-High Socks & Mary-Jane Shoes -->
        <path d="M 248 448 C 252 486, 256 512, 257 528 L 265 648 C 255 664, 254 694, 275 696 C 294 696, 294 664, 286 648 L 288 528 C 291 504, 294 476, 294 452" fill="none" stroke="#1e1b22" stroke-width="2.1"/>
        <path d="M 306 452 C 306 476, 309 504, 312 528 L 314 648 C 306 664, 306 696, 325 696 C 346 694, 345 664, 335 648 L 343 528 C 344 512, 348 486, 352 448" fill="none" stroke="#1e1b22" stroke-width="2.1"/>
        <path d="M 254 551 Q 272 558 289 551 M 311 551 Q 328 558 346 551 M 260 664 Q 275 656 290 664 M 310 664 Q 325 656 340 664" fill="none" stroke="#1e1b22" stroke-width="1.6"/>
      `,
      lineart: `
        <image href="assets/beginner_apose_erin_lineart.jpg" x="30" y="0" width="540" height="720" preserveAspectRatio="xMidYMid meet"/>
      `,
      hatch: `
        <image href="assets/beginner_apose_erin.jpg" x="30" y="0" width="540" height="720" preserveAspectRatio="xMidYMid meet"/>
      `,
    },
  },
  {
    id: 'anime_fullbody',
    hatchUnderlay: true,
    title: '少女全身步驟拆解（3/4 站姿 Erin）',
    tag: '全身教學・Erin 同款',
    sub: '可從骨架→素體→簡化輪廓→去陰影純線稿→Erin 完稿逐步練習',
    steps: [
      { name: '1. 比例＆火柴人骨架', layers: { guide: true,  struct: false, ink: false, lineart: false, hatch: false }, tip: '先定 5.5 頭身比例線與火柴人骨架（頭、肩線、胸腔、骨盆、關節圓點）', sub: '注意肩線與骨盆線微呈反向傾斜，站姿才會自然生動不僵硬！' },
      { name: '2. 幾何圓柱起型',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: false }, tip: '套上 Loomis 頭球、胸腔橢圓、骨盆梯形與圓柱狀四肢，建立全身體積', sub: '還沒穿衣服前先把大腿、小腿與手臂的粗細收斂畫順。' },
      { name: '3. 服裝輪廓＆大外型', layers: { guide: false, struct: true,  ink: true,  lineart: false, hatch: false }, tip: '在素體外圍畫出寬鬆露肩針織衫、A 字百褶裙、長襪與瑪麗珍鞋大剪影', sub: '記住衣服要「包在身體外面」留出寬鬆空隙，袖口與腰際微微垂墜。' },
      { name: '4. 細化純線稿（去陰影）', layers: { guide: false, struct: false, ink: false, lineart: true,  hatch: false }, tip: '進階細化：描繪波浪捲髮、眼神表情、交疊雙手與針織衫衣褶（先不塗陰影！）', sub: '去陰影純線稿幫你專心看清線條走向，不會被暗面排線干擾。' },
      { name: '5. 鋼筆排線完稿（Erin）', layers: { guide: false, struct: false, ink: false, lineart: false, hatch: true  }, tip: '最後加上百褶裙排線、袖口暗部、眼眸色彩與微粉腮紅點綴完成！', sub: '對比第 4 步與第 5 步，一眼看懂排線怎麼讓平面線稿變立體。' },
      { name: '6. 透視疊圖檢視',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: true  }, tip: '骨架＋幾何素體直接疊在 Erin 完稿上，一眼看懂衣服與人體的對應關係！', sub: '可自由調整右側各圖層透明度，照著紙上一步步拆解練習。' },
    ],
    svg: {
      guide: `
        <!-- 5.5-head proportion rulers -->
        ${[
          [44,  '0 頭頂'],
          [170, '1 下巴'],
          [296, '2 胸下'],
          [422, '3 襠底'],
          [548, '4 膝蓋'],
          [688, '5.5 腳底'],
        ].map(([y, lbl]) => `
          <line x1="72" y1="${y}" x2="528" y2="${y}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.1"/>
          <text x="534" y="${y + 4}" font-size="11" fill="#3a79c9" font-weight="600">${lbl}</text>
        `).join('')}
        <!-- Plumb gravity line & S-curve spine -->
        <line x1="296" y1="30" x2="296" y2="705" stroke="#4f94e8" stroke-dasharray="3 5" stroke-width="1"/>
        <path class="flow-anim" d="M 302 108 C 296 170, 286 235, 280 315 C 276 375, 284 425, 294 452" fill="none" stroke="#3a79c9" stroke-width="2.2"/>
        <!-- Stick skeleton: shoulders, hips, arms, legs -->
        <line x1="244" y1="214" x2="344" y2="220" stroke="#3a79c9" stroke-width="2.4"/>
        <line x1="256" y1="392" x2="334" y2="396" stroke="#3a79c9" stroke-width="2.4"/>
        <polyline points="244,214 218,334 226,396" fill="none" stroke="#3a79c9" stroke-width="2.2"/>
        <polyline points="344,220 338,314 248,402" fill="none" stroke="#3a79c9" stroke-width="2.2"/>
        <polyline points="262,394 276,536 284,650 268,682" fill="none" stroke="#3a79c9" stroke-width="2.3"/>
        <polyline points="322,396 318,540 322,662 304,694" fill="none" stroke="#3a79c9" stroke-width="2.3"/>
        <!-- Joint dots -->
        ${[[244,214],[344,220],[218,334],[226,396],[338,314],[248,402],[262,394],[322,396],[276,536],[318,540],[284,650],[322,662]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#faf5ea" stroke="#3a79c9" stroke-width="2.2"/>`).join('')}
      `,
      struct: `
        <!-- Loomis head oval & crosshairs -->
        <ellipse cx="302" cy="108" rx="54" ry="62" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <path d="M 296 48 Q 290 110 292 170 M 248 118 Q 296 126 354 116" fill="none" stroke="#9b72d6" stroke-width="1.3"/>
        <!-- Ribcage oval & Pelvis trapezoid -->
        <ellipse cx="288" cy="268" rx="46" ry="52" transform="rotate(-5 288 268)" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <polygon points="248,336 334,340 348,404 242,400" fill="none" stroke="#9b72d6" stroke-width="2" stroke-linejoin="round"/>
        <!-- Neck & Cylindrical limbs -->
        <path d="M 282 170 L 278 208 M 310 170 L 314 210" fill="none" stroke="#9b72d6" stroke-width="1.7"/>
        <path d="M 232 222 L 204 334 L 216 396 M 256 226 L 234 334 L 238 394" fill="none" stroke="#9b72d6" stroke-width="1.6"/>
        <path d="M 332 228 L 322 308 L 242 392 M 356 228 L 354 322 L 258 410" fill="none" stroke="#9b72d6" stroke-width="1.6"/>
        <path d="M 244 402 L 262 536 L 272 648 M 286 404 L 292 536 L 296 648" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <path d="M 294 404 L 302 540 L 310 660 M 344 404 L 336 540 L 336 660" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
      `,
      ink: `
        <!-- Simplified Clothing & Hair Silhouette Over Mannequin -->
        <path d="M 246 184 C 228 118, 258 42, 308 44 C 358 46, 378 106, 368 172 C 378 196, 368 214, 352 216 M 246 184 C 234 198, 242 214, 258 214" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linecap="round"/>
        <!-- Off-shoulder Cardigan -->
        <path d="M 244 206 C 230 238, 206 320, 202 356 C 202 372, 212 384, 218 392 L 246 390" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
        <path d="M 254 246 Q 302 216 364 218 C 368 258, 368 292, 358 318 C 344 358, 294 394, 254 414 L 236 392 C 266 362, 304 322, 314 294" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- A-line Pleated Skirt -->
        <path d="M 246 346 L 214 448 Q 302 464 388 444 L 352 346" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linejoin="round"/>
        ${[242,266,292,318,342,364].map(x => `<line x1="${x}" y1="362" x2="${x + (x-300)*0.22}" y2="450" stroke="#1e1b22" stroke-width="1.3"/>`).join('')}
        <!-- Legs, Knee-High Socks & Mary-Jane Shoes -->
        <path d="M 248 450 C 254 495, 264 528, 268 552 L 274 646 C 256 664, 242 678, 252 686 C 264 694, 290 680, 300 664 L 296 552 C 294 522, 292 490, 292 454" fill="none" stroke="#1e1b22" stroke-width="2.1"/>
        <path d="M 294 454 C 296 492, 304 528, 308 556 L 312 658 C 292 676, 276 692, 290 698 C 306 704, 336 686, 344 666 L 336 552 C 336 520, 344 486, 346 448" fill="none" stroke="#1e1b22" stroke-width="2.1"/>
        <path d="M 266 556 Q 282 562 296 556 M 306 560 Q 322 566 338 558" fill="none" stroke="#1e1b22" stroke-width="1.7"/>
      `,
      lineart: `
        <image href="assets/beginner_fullbody_erin_lineart.jpg" x="30" y="0" width="540" height="720" preserveAspectRatio="xMidYMid meet"/>
      `,
      hatch: `
        <image href="assets/beginner_fullbody_erin.jpg" x="30" y="0" width="540" height="720" preserveAspectRatio="xMidYMid meet"/>
      `,
    },
  },
];

// ---------- Mode 3: Reference Tracing Studio ----------
const REFERENCES = [
  { id: 'ref_chibi_erin',    title: '★☆☆ Q 版二頭身 Erin（新手首推）', tag: '入門 ★☆☆・全身臨摹', sub: '乾淨大留白＋可愛二頭身，10 分鐘完成第一張作品', src: 'assets/beginner_chibi_erin.jpg' },
  { id: 'ref_apose_erin',    title: '★☆☆ 正面 A 字站姿 Erin（入門全身）', tag: '入門 ★☆☆・左右對稱', sub: '正面自然站姿無遮擋，最適合新手練習全身比例與百褶裙', src: 'assets/beginner_apose_erin.jpg' },
  { id: 'ref_fullbody_erin', title: '★★☆ 簡化版全身 Erin（3/4 站姿）',   tag: '進階 ★★☆・全身臨摹', sub: '乾淨露肩針織衫＋百褶裙，專練六頭身比例與衣褶', src: 'assets/beginner_fullbody_erin.jpg' },
  { id: 'ref_beg_eyes',      title: '★☆☆ 動漫眼睛 4 格練習表',         tag: '入門 ★☆☆・眉眼特寫', sub: '正面／3/4側／迷離半閉／笑彎眼，練筆壓與留白', src: 'assets/beginner_eyes.jpg' },
  { id: 'ref_beg_expr',      title: '★☆☆ Erin 4 格表情練習表',         tag: '入門 ★☆☆・喜怒哀樂', sub: '微笑／害羞／驚訝／閉眼笑，掌握眉眼嘴聯動', src: 'assets/beginner_expressions.jpg' },
  { id: 'ref_beg_hands',     title: '★★☆ 動漫手部 4 格基礎表',         tag: '進階 ★★☆・手部專攻', sub: '微張手掌／托臉／握茶杯／雙手交疊，克服畫手難關', src: 'assets/beginner_hands.jpg' },
  { id: 'ref_erin_intimate', title: '★★☆ Erin 親密貼近・鋼筆畫',       tag: '進階 ★★☆・五官特寫', sub: '學習眼神高光、臉頰紅暈排線與手托臉頰構圖', src: 'assets/erin_intimate_ink.jpg' },
  { id: 'ref_erin_alley',    title: '★★★ Erin 深夜巷弄・鋼筆畫',       tag: '挑戰 ★★★・完整場景', sub: '綜合運用捲髮、針織紋理與巷弄透視建築排線', src: 'assets/erin_alley_ink.jpg' },
];

// ---------- Mode 4: Interactive 3D & Perspective Labs ----------
const LABS = [
  { id: 'lab_loomis', title: '🧠 可旋轉 3D Loomis 頭像', tag: '互動教具・任意角度', sub: '拖曳旋轉 360° 頭像、側切面、精靈耳與即時光影' },
  { id: 'lab_persp',  title: '📐 互動透視實驗室（1點／2點）', tag: '互動教具・拖曳方塊', sub: '自由拖曳消失點、視平線與立體方塊，即時觀察透視變化' },
];

// ---------- Mode 5: 80/20 Core Drawing Principles (Theory Book) ----------
const THEORY = window.THEORY_CHAPTERS || [];

// ---------- App State ----------
const STORAGE_KEY = 'sketch_coach_v1';
const saved = (() => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; } })();

const S = {
  mode: 'drills',       // 'drills' | 'lessons' | 'reference'
  itemId: DRILLS[0].id,
  stepIdx: 4,           // 0..4 (4 = all layers)
  layers: { guide: true, struct: true, ink: true, lineart: false, hatch: true },
  op:     { guide: 85,   struct: 90,   ink: 100,  hatch: 95 },
  flowOn: true,
  grid:   'thirds',
  gridOp: 45,
  flip:   false,
  zoom:   1.0,
  panX:   0,
  panY:   0,
  // Reference studio state
  refFilter: 'original',
  refContrast: 100,
  refAlpha: 100,
  refImg: null,
  refOrigData: null,    // cached ImageData for fast filter switching & luma probe
  // Interactive Lab state
  loomis: { yaw: 32, pitch: -6, roll: 0, light: -40, anime: true, features: true, shade: true, back: true },
  persp: {
    type: '2p',
    horizonY: 302, // 42% of 720
    vp1x: 64,
    vp2x: 536,
    vp1px: 300,
    size: 1.0,
    rays: true,
    xray: true,
    hatch: true,
    boxes: [
      { cx: 305, cy: 485, h: 130, tL: 0.34, tR: 0.34 },
      { cx: 292, cy: 175, h: 105, tL: 0.30, tR: 0.30 },
    ],
  },
  // Progress & Timer
  done: new Set(saved.done || []),
  todaySecs: (saved.date === new Date().toDateString() ? (saved.todaySecs || 0) : 0),
  timerPreset: 300,
  timerSec: 300,
  timerRunning: false,
  timerHandle: null,
};

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    done: [...S.done],
    date: new Date().toDateString(),
    todaySecs: S.todaySecs,
  }));
}

// ---------- Soft WebAudio Chime for Timer Completion ----------
function playGentleChime() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.14);
    g.gain.setValueAtTime(0.0001, now + i * 0.14);
    g.gain.linearRampToValueAtTime(0.12, now + i * 0.14 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.9);
    osc.connect(g).connect(ctx.destination);
    osc.start(now + i * 0.14);
    osc.stop(now + i * 0.14 + 0.95);
  });
}

// ---------- Render Curriculum List ----------
function getListForMode(mode = S.mode) {
  if (mode === 'drills') return DRILLS;
  if (mode === 'lessons') return LESSONS;
  if (mode === 'reference') return REFERENCES;
  if (mode === 'lab') return LABS;
  return THEORY;
}

function renderList() {
  const list = getListForMode();
  const box = $('lessonList');
  box.innerHTML = '';
  const doneCnt = list.filter((it) => S.done.has(it.id)).length;
  $('progressBadge').textContent = `${doneCnt} / ${list.length}`;
  const titles = {
    drills: '線條與排線熱身',
    lessons: '動漫結構分層拆解',
    reference: '鋼筆實圖臨摹參考',
    lab: '互動 3D 與透視教具',
    theory: '日系鋼筆畫・80/20 心法',
  };
  $('listTitle').textContent = titles[S.mode] || '';
  $('uploadBox').hidden = S.mode !== 'reference';

  const groupLabel = (it, idx) => {
    if (S.mode === 'lessons') {
      if (idx === 0) return '頭像、五官與材質';
      if (it.id === 'anime_chibi') return '全身基礎與手部';
      if (it.id === 'asm_face') return '🧩 Erin 全身・分部位組裝流程（6 課連貫）';
      if (it.id === 'anime_fullbody') return '進階全身挑戰';
    }
    if (S.mode === 'reference') {
      if (idx === 0) return '入門臨摹 ★☆☆';
      if (it.id === 'ref_fullbody_erin') return '進階＆完整場景 ★★☆～★★★';
    }
    return null;
  };

  list.forEach((it, idx) => {
    const gl = groupLabel(it, idx);
    if (gl) {
      const h = document.createElement('div');
      h.className = 'list-group-head';
      h.textContent = gl;
      box.appendChild(h);
    }
    const btn = document.createElement('button');
    btn.className = 'lesson-btn' + (it.id === S.itemId ? ' on' : '') + (S.done.has(it.id) ? ' done' : '');
    btn.innerHTML = `
      <span class="num">${S.done.has(it.id) ? '✓' : idx + 1}</span>
      <div class="meta">
        <div class="title">${it.title}</div>
        <div class="sub">${it.sub}</div>
      </div>`;
    btn.onclick = () => {
      selectItem(it.id);
      if (window.innerWidth <= 900) setMobTab('stage');
    };
    box.appendChild(btn);
  });
}

function setStageShellMode(isTheory) {
  $('viewport').hidden = isTheory;
  $('stageTools').hidden = isTheory;
  $('theoryStage').hidden = !isTheory;
  $('theoryControls').hidden = !isTheory;
  $('drawSideExtras').hidden = isTheory;
}

// ---------- Mode 5: Render Theory Chapter ----------
function loadTheoryChapter(item) {
  setStageShellMode(true);
  $('vectorControls').hidden = true;
  $('refControls').hidden = true;
  $('labControls').hidden = true;

  const st = $('theoryStage');
  st.innerHTML = `<div class="theory-sheet">${item.body}</div>`;
  st.scrollTop = 0;

  // Companion right sidebar: mantras + practice jump buttons
  const ul = $('theoryMantras');
  ul.innerHTML = (item.mantras || []).map((m) => `<li>${m}</li>`).join('');
  const jumps = $('theoryJumps');
  jumps.innerHTML = '';
  (item.practice || []).forEach((p) => {
    const b = document.createElement('button');
    b.className = 'th-jump-btn';
    b.textContent = '→ ' + p.label;
    b.onclick = () => {
      setMode(p.mode);
      selectItem(p.id);
      if (window.innerWidth <= 900) setMobTab('stage');
    };
    jumps.appendChild(b);
  });

  // Footer chapter navigation pills
  const idx = THEORY.findIndex((x) => x.id === item.id);
  const pills = $('stepPills');
  pills.innerHTML = '';
  if (idx > 0) {
    const prev = document.createElement('button');
    prev.textContent = '← 上一章';
    prev.onclick = () => selectItem(THEORY[idx - 1].id);
    pills.appendChild(prev);
  }
  if (idx < THEORY.length - 1) {
    const next = document.createElement('button');
    next.className = 'on';
    next.textContent = '下一章 →';
    next.onclick = () => selectItem(THEORY[idx + 1].id);
    pills.appendChild(next);
  }
  const doneBtn = document.createElement('button');
  doneBtn.textContent = S.done.has(item.id) ? '✓ 本章已讀完' : '✓ 標記已讀';
  doneBtn.onclick = () => {
    S.done.add(item.id);
    persist();
    renderList();
    doneBtn.textContent = '✓ 本章已讀完';
  };
  pills.appendChild(doneBtn);

  $('coachTip').textContent = `📖 80/20 核心學科（第 ${idx + 1} / ${THEORY.length} 章）`;
  $('coachSub').textContent = item.sub;
}

// ---------- Render Vector Lesson / Drill ----------
function renderVectorItem(item) {
  setStageShellMode(false);
  const svg = $('vectorStage');
  svg.style.display = 'block';
  $('refCanvas').hidden = true;
  $('labCanvas').hidden = true;
  $('probeBadge').hidden = true;
  $('vectorControls').hidden = false;
  $('refControls').hidden = true;
  $('labControls').hidden = true;

  svg.innerHTML = item.hatchUnderlay ? `
    <g id="layer-hatch">${item.svg.hatch}</g>
    ${item.svg.lineart ? `<g id="layer-lineart">${item.svg.lineart}</g>` : ''}
    <g id="layer-guide">${item.svg.guide}</g>
    <g id="layer-struct">${item.svg.struct}</g>
    <g id="layer-ink">${item.svg.ink}</g>
  ` : `
    <g id="layer-guide">${item.svg.guide}</g>
    <g id="layer-struct">${item.svg.struct}</g>
    <g id="layer-ink">${item.svg.ink}</g>
    <g id="layer-hatch">${item.svg.hatch}</g>
  `;
  applyVectorLayerStyles();

  // Build step pills
  const pills = $('stepPills');
  pills.innerHTML = '';
  item.steps.forEach((st, idx) => {
    const b = document.createElement('button');
    b.textContent = st.name;
    if (idx === S.stepIdx) b.classList.add('on');
    b.onclick = () => applyStep(item, idx);
    pills.appendChild(b);
  });
  if (item.nextLessonId) {
    const nb = document.createElement('button');
    nb.textContent = item.nextLabel || '下一部位 →';
    nb.style.cssText = 'border-color:rgba(224,122,154,0.55);color:#ffd5e5;background:rgba(224,122,154,0.14);font-weight:600;';
    nb.onclick = () => selectItem(item.nextLessonId);
    pills.appendChild(nb);
  }
  const curStep = item.steps[S.stepIdx] || item.steps[item.steps.length - 1];
  $('coachTip').textContent = curStep.tip;
  $('coachSub').textContent = curStep.sub;
}

function applyStep(item, idx) {
  S.stepIdx = idx;
  const st = item.steps[idx];
  S.layers.lineart = !!st.layers.lineart;
  for (const k of ['guide', 'struct', 'ink', 'hatch']) {
    S.layers[k] = !!st.layers[k];
    const cap = k[0].toUpperCase() + k.slice(1);
    $('chk' + cap).checked = S.layers[k];
  }
  applyVectorLayerStyles();
  document.querySelectorAll('#stepPills button').forEach((b, i) => b.classList.toggle('on', i === idx));
  $('coachTip').textContent = st.tip;
  $('coachSub').textContent = st.sub;
}

function applyVectorLayerStyles() {
  for (const k of ['guide', 'struct', 'ink', 'hatch']) {
    const g = document.getElementById('layer-' + k);
    if (!g) continue;
    g.style.display = S.layers[k] ? '' : 'none';
    g.style.opacity = String(S.op[k] / 100);
  }
  const gl = document.getElementById('layer-lineart');
  if (gl) {
    gl.style.display = S.layers.lineart ? '' : 'none';
    gl.style.opacity = String(S.op.ink / 100);
  }
  document.querySelectorAll('#vectorStage .flow-anim').forEach((el) => {
    el.style.animationPlayState = S.flowOn ? 'running' : 'paused';
    el.style.strokeDasharray = S.flowOn ? '9 6' : 'none';
    el.style.strokeWidth = S.flowOn ? '2.6' : '1.4';
    el.style.opacity = S.flowOn ? '1' : '0.45';
  });
}

// ---------- Reference Image Analytical Studio (Real-Time Canvas Filters) ----------
function loadReferenceItem(item) {
  setStageShellMode(false);
  $('vectorStage').style.display = 'none';
  $('refCanvas').hidden = false;
  $('labCanvas').hidden = true;
  $('vectorControls').hidden = true;
  $('refControls').hidden = false;
  $('labControls').hidden = true;

  // Step coaching pills for physical-paper reference study
  const refSteps = [
    { name: '1. 抓大輪廓（3階塊）', filter: 'poster',   grid: 'thirds', tip: '先用「3階明暗塊＋九宮格」抓頭肩大位置與黑白比例', sub: '別急著畫五官細節！先確認頭頂、下巴、肩膀在九宮格中的落點。' },
    { name: '2. 抽線稿對照',       filter: 'edges',    grid: 'fine',   tip: '切換「線稿提取＋細方格」，精準對照五官與髮束走向', sub: '滑鼠移到圖上可查看局部明度與建議排線密度。' },
    { name: '3. 灰階明暗檢查',     filter: 'gray',     grid: 'golden', tip: '切到「灰階明暗」，找出畫面最亮留白與最深暗部', sub: '紙上動筆前，先把亮部（>85%明度）心裡圈出來留白。' },
    { name: '4. 原圖細修排線',     filter: 'original', grid: 'none',   tip: '回到「原圖」精修鋼筆排線方向、眼神高光與針織細節', sub: '每隔 3 分鐘按一下「⇄ 鏡像」，立刻抓出左右臉型微偏差！' },
  ];
  const pills = $('stepPills');
  pills.innerHTML = '';
  refSteps.forEach((st, idx) => {
    const b = document.createElement('button');
    b.textContent = st.name;
    if (idx === 3) b.classList.add('on');
    b.onclick = () => {
      document.querySelectorAll('#stepPills button').forEach((x, i) => x.classList.toggle('on', i === idx));
      setRefFilter(st.filter);
      setGrid(st.grid);
      $('coachTip').textContent = st.tip;
      $('coachSub').textContent = st.sub;
    };
    pills.appendChild(b);
  });
  $('coachTip').textContent = refSteps[3].tip;
  $('coachSub').textContent = refSteps[3].sub;

  const img = new Image();
  img.onload = () => {
    S.refImg = img;
    const cv = $('refCanvas');
    // Fit cleanly at crisp resolution (max 900px) for fast real-time Sobel/Posterize filters
    const maxDim = 860;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    cv.width = Math.round(img.naturalWidth * scale);
    cv.height = Math.round(img.naturalHeight * scale);
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    S.refOrigData = ctx.getImageData(0, 0, cv.width, cv.height);
    renderReferenceCanvas();
  };
  img.src = item.src;
}

function setRefFilter(f) {
  S.refFilter = f;
  document.querySelectorAll('#filterGrid button').forEach((b) => b.classList.toggle('on', b.dataset.filter === f));
  renderReferenceCanvas();
}

function renderReferenceCanvas() {
  if (!S.refOrigData) return;
  const cv = $('refCanvas');
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const src = S.refOrigData;
  const w = src.width, h = src.height;
  const out = ctx.createImageData(w, h);
  const sd = src.data, od = out.data;
  const cFactor = S.refContrast / 100;
  const alphaMix = S.refAlpha / 100; // blends toward warm cream paper (250, 245, 234)

  const applyContrast = (v) => Math.max(0, Math.min(255, (v - 128) * cFactor + 128));

  if (S.refFilter === 'edges') {
    // 3x3 Sobel edge extractor rendered as crisp charcoal ink on warm cream paper
    const lum = new Float32Array(w * h);
    for (let i = 0, p = 0; i < lum.length; i++, p += 4) {
      lum[i] = 0.299 * sd[p] + 0.587 * sd[p + 1] + 0.114 * sd[p + 2];
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
          od[idx] = 250; od[idx + 1] = 245; od[idx + 2] = 234; od[idx + 3] = 255;
          continue;
        }
        const gx = -lum[(y-1)*w+x-1] + lum[(y-1)*w+x+1]
                 - 2*lum[y*w+x-1]   + 2*lum[y*w+x+1]
                 - lum[(y+1)*w+x-1] + lum[(y+1)*w+x+1];
        const gy = -lum[(y-1)*w+x-1] - 2*lum[(y-1)*w+x] - lum[(y-1)*w+x+1]
                 + lum[(y+1)*w+x-1]  + 2*lum[(y+1)*w+x] + lum[(y+1)*w+x+1];
        const mag = Math.min(255, Math.hypot(gx, gy) * 0.72 * cFactor);
        const ink = Math.max(0, 255 - mag);
        const r = 250 * (ink / 255) + 28 * (1 - ink / 255);
        const g = 245 * (ink / 255) + 25 * (1 - ink / 255);
        const b = 234 * (ink / 255) + 32 * (1 - ink / 255);
        od[idx]     = 250 * (1 - alphaMix) + r * alphaMix;
        od[idx + 1] = 245 * (1 - alphaMix) + g * alphaMix;
        od[idx + 2] = 234 * (1 - alphaMix) + b * alphaMix;
        od[idx + 3] = 255;
      }
    }
  } else {
    for (let i = 0; i < sd.length; i += 4) {
      let r = applyContrast(sd[i]);
      let g = applyContrast(sd[i + 1]);
      let b = applyContrast(sd[i + 2]);
      if (S.refFilter === 'gray' || S.refFilter === 'poster') {
        let l = 0.299 * r + 0.587 * g + 0.114 * b;
        if (S.refFilter === 'poster') {
          l = l > 192 ? 246 : l > 118 ? 162 : 48;
        }
        r = g = b = l;
      }
      od[i]     = 250 * (1 - alphaMix) + r * alphaMix;
      od[i + 1] = 245 * (1 - alphaMix) + g * alphaMix;
      od[i + 2] = 234 * (1 - alphaMix) + b * alphaMix;
      od[i + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
}

// ---------- Universal Grid Overlay ----------
function setGrid(g) {
  S.grid = g;
  document.querySelectorAll('#gridChips button').forEach((b) => b.classList.toggle('on', b.dataset.grid === g));
  renderGrid();
}

function renderGrid() {
  const svg = $('gridOverlay');
  svg.style.opacity = String(S.gridOp / 100);
  if (S.grid === 'none') { svg.innerHTML = ''; return; }
  let lines = '';
  const col = '#d95b84';
  if (S.grid === 'thirds') {
    for (const x of [200, 400]) lines += `<line x1="${x}" y1="0" x2="${x}" y2="720" stroke="${col}" stroke-width="1.2"/>`;
    for (const y of [240, 480]) lines += `<line x1="0" y1="${y}" x2="600" y2="${y}" stroke="${col}" stroke-width="1.2"/>`;
    lines += `<line x1="300" y1="0" x2="300" y2="720" stroke="#4f94e8" stroke-dasharray="5 5" stroke-width="1"/>`;
  } else if (S.grid === 'fine') {
    for (let i = 1; i < 6; i++) lines += `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="720" stroke="${col}" stroke-width="${i === 3 ? 1.5 : 0.9}"/>`;
    for (let j = 1; j < 8; j++) lines += `<line x1="0" y1="${j * 90}" x2="600" y2="${j * 90}" stroke="${col}" stroke-width="${j === 4 ? 1.5 : 0.9}"/>`;
  } else if (S.grid === 'golden') {
    lines += `<line x1="0" y1="0" x2="600" y2="720" stroke="${col}" stroke-width="1.1"/>`;
    lines += `<line x1="600" y1="0" x2="0" y2="720" stroke="${col}" stroke-width="1.1"/>`;
    lines += `<line x1="300" y1="0" x2="300" y2="720" stroke="#4f94e8" stroke-width="1.3"/>`;
    lines += `<line x1="0" y1="360" x2="600" y2="360" stroke="#4f94e8" stroke-width="1.3"/>`;
  }
  svg.innerHTML = lines;
}

// ---------- Mode 4: Interactive 3D Loomis Head & Perspective Lab ----------
function loadLabItem(item) {
  setStageShellMode(false);
  $('vectorStage').style.display = 'none';
  $('refCanvas').hidden = true;
  $('labCanvas').hidden = false;
  $('probeBadge').hidden = true;
  $('vectorControls').hidden = true;
  $('refControls').hidden = true;
  $('labControls').hidden = false;

  const isLoomis = item.id === 'lab_loomis';
  $('loomisPanel').hidden = !isLoomis;
  $('perspPanel').hidden = isLoomis;

  const pills = $('stepPills');
  pills.innerHTML = '';
  if (isLoomis) {
    [
      ['正面', [0, 0, 0]],
      ['3/4 側面', [32, -6, 0]],
      ['仰視', [22, 26, 0]],
      ['俯視', [-26, -26, 0]],
      ['正側面', [84, 0, 0]],
      ['歪頭可愛', [18, -8, 14]],
    ].forEach(([lbl, ang]) => {
      const b = document.createElement('button');
      b.textContent = lbl;
      b.onclick = () => setLoomisAngles(ang[0], ang[1], ang[2]);
      pills.appendChild(b);
    });
    $('coachTip').textContent = '直接在畫紙上拖曳旋轉 3D 頭像，觀察「側切面橢圓、十字中軸與下巴」隨角度的透視變化';
    $('coachSub').textContent = '小技巧：先轉到你想畫的角度，照著藍線球體＋紫線下顎在紙上起稿，就再也不怕畫歪！';
  } else {
    [
      ['一點透視', () => setPerspType('1p')],
      ['二點透視', () => setPerspType('2p')],
      ['＋ 新增方塊', () => addPerspBox()],
      ['↺ 重置透視', () => resetPersp()],
    ].forEach(([lbl, fn]) => {
      const b = document.createElement('button');
      b.textContent = lbl;
      b.onclick = fn;
      pills.appendChild(b);
    });
    $('coachTip').textContent = '拖曳紅點（消失點）、藍線（視平線）或方塊本身，觀察「視平線以上看底面、以下看頂面」';
    $('coachSub').textContent = '把方塊拖過視平線看看！所有平行邊永遠會收斂回同一個消失點。';
  }
  renderLabCanvas();
}

function setLoomisAngles(yaw, pitch, roll) {
  S.loomis.yaw = yaw; S.loomis.pitch = pitch; S.loomis.roll = roll;
  $('lmYaw').value = yaw;     $('lmYawV').textContent = `${Math.round(yaw)}°`;
  $('lmPitch').value = pitch; $('lmPitchV').textContent = `${Math.round(pitch)}°`;
  $('lmRoll').value = roll;   $('lmRollV').textContent = `${Math.round(roll)}°`;
  renderLabCanvas();
}

function setPerspType(pt) {
  S.persp.type = pt;
  document.querySelectorAll('#perspType button').forEach((b) => b.classList.toggle('on', b.dataset.pt === pt));
  renderLabCanvas();
}

function addPerspBox() {
  if (S.persp.boxes.length >= 4) S.persp.boxes.shift();
  const isAbove = S.persp.boxes.length % 2 === 1;
  S.persp.boxes.push({
    cx: 170 + Math.random() * 260,
    cy: isAbove ? Math.max(100, S.persp.horizonY - 120) : Math.min(600, S.persp.horizonY + 150),
    h: 95 + Math.random() * 45,
    tL: 0.28 + Math.random() * 0.1,
    tR: 0.28 + Math.random() * 0.1,
  });
  renderLabCanvas();
}

function resetPersp() {
  S.persp.horizonY = 302;
  S.persp.vp1x = 64; S.persp.vp2x = 536; S.persp.vp1px = 300;
  S.persp.size = 1.0;
  $('psHor').value = 42; $('psHorV').textContent = '42%';
  $('psSize').value = 100; $('psSizeV').textContent = '100%';
  S.persp.boxes = [
    { cx: 305, cy: 485, h: 130, tL: 0.34, tR: 0.34 },
    { cx: 292, cy: 175, h: 105, tL: 0.30, tR: 0.30 },
  ];
  renderLabCanvas();
}

function renderLabCanvas() {
  const cv = $('labCanvas');
  if (!cv || cv.hidden) return;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (S.itemId === 'lab_loomis') renderLoomis3D(ctx, cv.width, cv.height);
  else renderPerspective2D(ctx, cv.width, cv.height);
}

// --- 3D Rotatable Loomis Head Renderer ---
function renderLoomis3D(ctx, W, H) {
  const L = S.loomis;
  const cx = W * 0.5, cy = H * 0.45;
  const R = 148;
  const fov = 760;

  const rad = (d) => (d * Math.PI) / 180;
  const cyaw = Math.cos(rad(L.yaw)), syaw = Math.sin(rad(L.yaw));
  const cpit = Math.cos(rad(L.pitch)), spit = Math.sin(rad(L.pitch));
  const crol = Math.cos(rad(L.roll)), srol = Math.sin(rad(L.roll));

  // Rotate 3D point (x=right, y=down, z=front) -> camera space
  const rot = (x, y, z) => {
    // 1. Yaw around Y
    let x1 = x * cyaw + z * syaw;
    let z1 = -x * syaw + z * cyaw;
    let y1 = y;
    // 2. Pitch around X (positive pitch = look up -> tilt head back)
    let y2 = y1 * cpit + z1 * spit;
    let z2 = -y1 * spit + z1 * cpit;
    let x2 = x1;
    // 3. Roll around Z
    let x3 = x2 * crol - y2 * srol;
    let y3 = x2 * srol + y2 * crol;
    return { x: x3, y: y3, z: z2 };
  };

  const proj = (p) => {
    const k = fov / (fov - p.z);
    return { sx: cx + p.x * k, sy: cy + p.y * k, z: p.z, k };
  };

  const draw3DPath = (pts3, color, width = 1.8, dashBack = true) => {
    const pts = pts3.map((p) => proj(rot(p[0], p[1], p[2])));
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const isBack = (a.z + b.z) * 0.5 < -12;
      if (isBack && !L.back) continue;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = isBack ? Math.max(0.9, width * 0.65) : width;
      ctx.globalAlpha = isBack ? 0.28 : 0.95;
      if (isBack && dashBack) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
      ctx.restore();
    }
  };

  // 1. Subtle 3D Neck Cylinder behind head
  const neckTop = [], neckBot = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const nr = L.anime ? R * 0.30 : R * 0.36;
    neckTop.push([Math.cos(a) * nr, R * 0.95, Math.sin(a) * nr - R * 0.12]);
    neckBot.push([Math.cos(a) * nr * 1.12, R * 1.78, Math.sin(a) * nr * 1.12 - R * 0.16]);
  }
  draw3DPath(neckTop, '#7d6c62', 1.2);
  draw3DPath(neckBot, '#7d6c62', 1.4);
  for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    const nr = L.anime ? R * 0.30 : R * 0.36;
    draw3DPath([
      [Math.cos(ang) * nr, R * 0.95, Math.sin(ang) * nr - R * 0.12],
      [Math.cos(ang) * nr * 1.12, R * 1.78, Math.sin(ang) * nr * 1.12 - R * 0.16],
    ], '#5e4f47', 1.6);
  }

  // 2. Main Cranium Sphere Silhouette & Live Directional Shading
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  if (L.shade) {
    const la = rad(L.light);
    const lx = cx + Math.sin(la) * R * 0.52;
    const ly = cy - Math.cos(la) * R * 0.42;
    const grad = ctx.createRadialGradient(lx, ly, R * 0.08, cx, cy, R * 1.05);
    grad.addColorStop(0, 'rgba(255, 252, 244, 0.92)');
    grad.addColorStop(0.58, 'rgba(232, 220, 202, 0.65)');
    grad.addColorStop(0.86, 'rgba(138, 114, 102, 0.46)');
    grad.addColorStop(1, 'rgba(92, 74, 68, 0.58)');
    ctx.fillStyle = grad;
    ctx.fill();
  }
  ctx.strokeStyle = '#3a79c9';
  ctx.lineWidth = 2.0;
  ctx.stroke();
  ctx.restore();

  // 3. Loomis Great Circles: Brow Equator (y=0) & Center Meridian (x=0)
  const ringBrow = [], ringHair = [], ringNose = [], ringMeridian = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    ringBrow.push([Math.cos(a) * R, 0, Math.sin(a) * R]);
    const rSub = Math.sqrt(1 - 0.56 * 0.56) * R;
    ringHair.push([Math.cos(a) * rSub, -0.56 * R, Math.sin(a) * rSub]);
    ringNose.push([Math.cos(a) * rSub, 0.56 * R, Math.sin(a) * rSub]);
    ringMeridian.push([0, Math.sin(a) * R, Math.cos(a) * R]);
  }
  draw3DPath(ringBrow, '#3a79c9', 2.0);
  draw3DPath(ringHair, '#4f94e8', 1.15);
  draw3DPath(ringNose, '#4f94e8', 1.15);
  draw3DPath(ringMeridian, '#3a79c9', 2.0);

  // 4. Flattened Loomis Side-Plane Cut Circles (x = ±0.80R, r = 0.60R) + Side Crosshairs!
  for (const side of [-1, 1]) {
    const sx = side * 0.80 * R;
    const sr = 0.60 * R;
    const cut = [];
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      cut.push([sx, Math.sin(a) * sr, Math.cos(a) * sr]);
    }
    draw3DPath(cut, '#8b5cd6', 1.8);
    // Horizontal & vertical cross inside side plane
    draw3DPath([[sx, 0, -sr], [sx, 0, sr]], '#8b5cd6', 1.3);
    draw3DPath([[sx, -sr, 0], [sx, sr, 0]], '#8b5cd6', 1.3);
  }

  // 5. 3D Jaw Wedge & Chin Contour (Anime vs Realistic proportions!)
  const chinY = L.anime ? R * 1.24 : R * 1.42;
  const chinZ = L.anime ? R * 0.78 : R * 0.84;
  const jawY  = L.anime ? R * 0.82 : R * 0.94;
  const jawX  = L.anime ? R * 0.56 : R * 0.62;
  const jawZ  = L.anime ? R * 0.16 : R * 0.10;

  // Front face centerline from brow -> nose -> chin
  draw3DPath([[0, 0, R], [0, R * 0.56, R * 0.92], [0, chinY, chinZ]], '#d95b84', 2.2, false);
  // Left & Right jawline + cheek edge
  for (const s of [-1, 1]) {
    draw3DPath([
      [s * 0.80 * R, 0, 0],
      [s * jawX, jawY, jawZ],
      [0, chinY, chinZ],
    ], '#201d24', 2.4, true);
    // Cheekbone structural ridge from temple corner to chin
    draw3DPath([
      [s * 0.80 * R, 0, 0.52 * R],
      [s * 0.64 * R, R * 0.62, R * 0.62],
      [0, chinY, chinZ],
    ], '#9b72d6', 1.35, true);
  }

  // 6. Optional 3D Anime Eyes, Nose Pyramid, Mouth & Pointed Elf Ears
  if (L.features) {
    const eyeY = L.anime ? R * 0.30 : R * 0.16;
    const eyeR = L.anime ? R * 0.18 : R * 0.12;
    // Eye horizontal guide arc
    const eyeLine = [];
    for (let i = -8; i <= 8; i++) {
      const a = (i / 8) * 0.82;
      eyeLine.push([Math.sin(a) * R * 0.94, eyeY, Math.cos(a) * R * 0.94]);
    }
    draw3DPath(eyeLine, '#d95b84', 1.2);

    // Left & Right foreshortened 3D eye ovals
    for (const s of [-1, 1]) {
      const eyePts = [];
      for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const ex = s * R * 0.36 + Math.cos(a) * eyeR * 0.95;
        const ey = eyeY + Math.sin(a) * eyeR * (L.anime ? 0.95 : 0.52);
        const ez = Math.sqrt(Math.max(0.1, R * R * 0.96 - ex * ex - ey * ey * 0.45));
        eyePts.push([ex, ey, ez]);
      }
      draw3DPath(eyePts, '#201d24', 2.2, false);
    }

    // 3D Nose wedge & Mouth
    draw3DPath([
      [0, eyeY - R * 0.06, R * 0.94],
      [0, R * 0.60, R * (L.anime ? 1.06 : 1.12)],
      [0, R * 0.68, R * 0.92],
    ], '#201d24', 2.0, false);
    const mouthY = L.anime ? R * 0.92 : R * 0.98;
    draw3DPath([
      [-R * 0.18, mouthY, R * 0.84],
      [0, mouthY + R * 0.04, R * 0.88],
      [R * 0.18, mouthY, R * 0.84],
    ], '#d95b84', 2.0, false);

    // Pointed Elf Ears (anime) or Curved Ears (realistic)
    for (const s of [-1, 1]) {
      const earBaseX = s * 0.81 * R;
      if (L.anime) {
        draw3DPath([
          [earBaseX, R * 0.15, -R * 0.08],
          [s * 1.26 * R, -R * 0.04, -R * 0.24],
          [earBaseX, R * 0.54, -R * 0.06],
        ], '#201d24', 2.1, true);
      } else {
        draw3DPath([
          [earBaseX, R * 0.05, -R * 0.06],
          [s * 0.96 * R, R * 0.25, -R * 0.16],
          [earBaseX, R * 0.56, -R * 0.06],
        ], '#201d24', 2.0, true);
      }
    }
  }

  // On-canvas subtle angle HUD
  ctx.fillStyle = '#6c6258';
  ctx.font = '600 12px "Microsoft JhengHei", sans-serif';
  ctx.fillText(`Yaw ${Math.round(L.yaw)}° · Pitch ${Math.round(L.pitch)}° · Roll ${Math.round(L.roll)}°  (拖曳任意旋轉)`, 16, H - 18);
}

// --- Interactive 1-Point & 2-Point Perspective Lab Renderer ---
function lineIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
  const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(denom) < 1e-4) return { x: (x2 + x4) * 0.5, y: (y2 + y4) * 0.5 };
  const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / denom;
  const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / denom;
  return { x: px, y: py };
}

function drawClippedHatch(ctx, poly, spacing = 9, angle = 0.78, color = 'rgba(72,52,40,0.42)') {
  ctx.save();
  ctx.beginPath();
  poly.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.clip();
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of poly) {
    if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.1;
  const diag = Math.hypot(maxX - minX, maxY - minY) + 40;
  const cx = (minX + maxX) * 0.5, cy = (minY + maxY) * 0.5;
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  for (let x = -diag; x <= diag; x += spacing) {
    ctx.beginPath(); ctx.moveTo(x, -diag); ctx.lineTo(x, diag); ctx.stroke();
  }
  ctx.restore();
}

function renderPerspective2D(ctx, W, H) {
  const P = S.persp;
  const hy = P.horizonY;

  // 1. Horizon Line
  ctx.save();
  ctx.strokeStyle = '#3a79c9';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  ctx.fillStyle = '#3a79c9';
  ctx.font = '600 12px "Microsoft JhengHei", sans-serif';
  ctx.fillText('視平線（可上下拖曳）', 14, hy - 8);
  ctx.restore();

  const drawRay = (x1, y1, x2, y2) => {
    if (!P.rays) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(79, 148, 232, 0.34)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.restore();
  };

  const drawPoly = (pts, fill, stroke = '#1e1b22', lw = 2.1) => {
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
  };

  if (P.type === '1p') {
    const vp = { x: P.vp1px, y: hy };
    // Subtle 1-point room converging rays
    if (P.rays) {
      for (const [rx, ry] of [[0,0],[W,0],[0,H],[W,H],[W*0.5,0],[W*0.5,H],[0,H*0.7],[W,H*0.7]]) {
        drawRay(rx, ry, vp.x, vp.y);
      }
    }
    for (const b of P.boxes) {
      const bw = 115 * P.size, bh = b.h * P.size;
      const fl = b.cx - bw * 0.5, fr = b.cx + bw * 0.5;
      const ft = b.cy - bh * 0.5, fb = b.cy + bh * 0.5;
      const depth = 0.34;
      const lerpP = (x, y) => ({ x: x + (vp.x - x) * depth, y: y + (vp.y - y) * depth });
      const fTL = { x: fl, y: ft }, fTR = { x: fr, y: ft }, fBR = { x: fr, y: fb }, fBL = { x: fl, y: fb };
      const bTL = lerpP(fl, ft), bTR = lerpP(fr, ft), bBR = lerpP(fr, fb), bBL = lerpP(fl, fb);

      [fTL, fTR, fBR, fBL].forEach((p) => drawRay(p.x, p.y, vp.x, vp.y));
      // Visible side faces
      if (vp.y < ft) drawPoly([fTL, fTR, bTR, bTL], 'rgba(255,252,245,0.85)');
      if (vp.y > fb) {
        drawPoly([fBL, fBR, bBR, bBL], 'rgba(210,196,184,0.65)');
        if (P.hatch) drawClippedHatch(ctx, [fBL, fBR, bBR, bBL], 8, 0.25);
      }
      if (vp.x < fl) drawPoly([fTL, fBL, bBL, bTL], 'rgba(232,222,208,0.75)');
      if (vp.x > fr) {
        drawPoly([fTR, fBR, bBR, bTR], 'rgba(220,206,192,0.72)');
        if (P.hatch) drawClippedHatch(ctx, [fTR, fBR, bBR, bTR], 8, 0.9);
      }
      if (P.xray) {
        ctx.save(); ctx.strokeStyle = 'rgba(155,114,214,0.5)'; ctx.setLineDash([4,4]); ctx.lineWidth = 1.2;
        drawPoly([bTL, bTR, bBR, bBL], null, 'rgba(155,114,214,0.5)', 1.2);
        ctx.restore();
      }
      drawPoly([fTL, fTR, fBR, fBL], 'rgba(250,245,234,0.88)');
      // Center drag dot
      ctx.fillStyle = '#9b72d6'; ctx.beginPath(); ctx.arc(b.cx, b.cy, 5, 0, Math.PI * 2); ctx.fill();
    }
    // Draw VP handle
    ctx.fillStyle = '#e0527a'; ctx.beginPath(); ctx.arc(vp.x, vp.y, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#c43b63'; ctx.font = '700 12px sans-serif'; ctx.fillText('VP', vp.x - 9, vp.y - 14);
  } else {
    const vp1 = { x: P.vp1x, y: hy }, vp2 = { x: P.vp2x, y: hy };
    for (const b of P.boxes) {
      const hh = (b.h * P.size) * 0.5;
      const fT = { x: b.cx, y: b.cy - hh };
      const fB = { x: b.cx, y: b.cy + hh };
      const tL = Math.min(0.65, b.tL * P.size), tR = Math.min(0.65, b.tR * P.size);
      const lT = { x: fT.x + (vp1.x - fT.x) * tL, y: fT.y + (vp1.y - fT.y) * tL };
      const lB = { x: fB.x + (vp1.x - fB.x) * tL, y: fB.y + (vp1.y - fB.y) * tL };
      const rT = { x: fT.x + (vp2.x - fT.x) * tR, y: fT.y + (vp2.y - fT.y) * tR };
      const rB = { x: fB.x + (vp2.x - fB.x) * tR, y: fB.y + (vp2.y - fB.y) * tR };
      const bkT = lineIntersect(lT.x, lT.y, vp2.x, vp2.y, rT.x, rT.y, vp1.x, vp1.y);
      const bkB = lineIntersect(lB.x, lB.y, vp2.x, vp2.y, rB.x, rB.y, vp1.x, vp1.y);

      // Rays to VP1 & VP2
      drawRay(fT.x, fT.y, vp1.x, vp1.y); drawRay(fB.x, fB.y, vp1.x, vp1.y);
      drawRay(fT.x, fT.y, vp2.x, vp2.y); drawRay(fB.x, fB.y, vp2.x, vp2.y);
      if (fT.y > hy) { drawRay(lT.x, lT.y, vp2.x, vp2.y); drawRay(rT.x, rT.y, vp1.x, vp1.y); }
      if (fB.y < hy) { drawRay(lB.x, lB.y, vp2.x, vp2.y); drawRay(rB.x, rB.y, vp1.x, vp1.y); }

      // X-ray internal back edges
      if (P.xray) {
        ctx.save(); ctx.strokeStyle = 'rgba(155,114,214,0.52)'; ctx.setLineDash([4,4]); ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(bkT.x, bkT.y); ctx.lineTo(bkB.x, bkB.y);
        ctx.moveTo(lT.x, lT.y); ctx.lineTo(bkT.x, bkT.y); ctx.lineTo(rT.x, rT.y);
        ctx.moveTo(lB.x, lB.y); ctx.lineTo(bkB.x, bkB.y); ctx.lineTo(rB.x, rB.y);
        ctx.stroke(); ctx.restore();
      }

      // Top face (visible if box top is below horizon) or Bottom face (if box bottom is above horizon)
      if (fT.y > hy) drawPoly([fT, lT, bkT, rT], 'rgba(255,253,247,0.92)');
      if (fB.y < hy) {
        drawPoly([fB, lB, bkB, rB], 'rgba(205,190,178,0.78)');
        if (P.hatch) drawClippedHatch(ctx, [fB, lB, bkB, rB], 7, 0.2);
      }
      // Left (lit) & Right (shadow) faces
      drawPoly([fT, lT, lB, fB], 'rgba(248,242,230,0.90)');
      drawPoly([fT, rT, rB, fB], 'rgba(224,210,196,0.85)');
      if (P.hatch) drawClippedHatch(ctx, [fT, rT, rB, fB], 8, 1.57);

      // Center drag handle
      ctx.fillStyle = '#9b72d6'; ctx.beginPath(); ctx.arc(b.cx, b.cy, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    // Draw VP1 & VP2 handles
    for (const [lbl, vp] of [['VP1', vp1], ['VP2', vp2]]) {
      ctx.fillStyle = '#e0527a'; ctx.beginPath(); ctx.arc(vp.x, vp.y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#c43b63'; ctx.font = '700 12px sans-serif'; ctx.fillText(lbl, vp.x - 11, vp.y - 14);
    }
  }
}

// ---------- Select Item / Switch Mode ----------
function selectItem(id) {
  const list = getListForMode();
  const item = list.find((x) => x.id === id) || list[0];
  S.itemId = item.id;
  $('currentTitle').textContent = item.title;
  $('currentTag').textContent = item.tag;
  renderList();

  if (S.mode === 'theory') {
    loadTheoryChapter(item);
  } else if (S.mode === 'reference') {
    loadReferenceItem(item);
  } else if (S.mode === 'lab') {
    loadLabItem(item);
  } else {
    renderVectorItem(item);
    applyStep(item, item.steps.length - 1);
  }
}

function setMode(mode) {
  S.mode = mode;
  document.querySelectorAll('#modeTabs button').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
  const list = getListForMode(mode);
  selectItem(list[0].id);
}

// ---------- Pan, Zoom & Mirror Transform ----------
function applyBoardTransform() {
  const sx = S.flip ? -S.zoom : S.zoom;
  $('paperBoard').style.transform = `translate(${S.panX}px, ${S.panY}px) scale(${sx}, ${S.zoom})`;
  $('zoomVal').textContent = `${Math.round(S.zoom * 100)}%`;
  $('flipBtn').classList.toggle('on', S.flip);
}

function resetView() {
  S.zoom = 1.0; S.panX = 0; S.panY = 0; S.flip = false;
  applyBoardTransform();
}

// ---------- Practice Timer ----------
function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function updateTimerUI() {
  const t = fmtTime(S.timerSec);
  $('timerDisplay').textContent = t;
  if ($('timerMiniDisplay')) $('timerMiniDisplay').textContent = t;
  $('todayMins').textContent = String(Math.floor(S.todaySecs / 60));
  $('timerToggle').textContent = S.timerRunning ? '⏸ 暫停' : '▶ 開始練習';
  if ($('timerToggleMini')) $('timerToggleMini').textContent = S.timerRunning ? '⏸' : '▶';
}

function stopTimer() {
  S.timerRunning = false;
  clearInterval(S.timerHandle);
  S.timerHandle = null;
  updateTimerUI();
}

function toggleTimer() {
  if (S.timerRunning) { stopTimer(); return; }
  S.timerRunning = true;
  updateTimerUI();
  S.timerHandle = setInterval(() => {
    S.todaySecs += 1;
    if (S.timerPreset > 0) {
      S.timerSec -= 1;
      if (S.timerSec <= 0) {
        S.timerSec = 0;
        stopTimer();
        playGentleChime();
      }
    } else {
      S.timerSec += 1;
    }
    if (S.todaySecs % 10 === 0) persist();
    updateTimerUI();
  }, 1000);
}

// ---------- Event Wiring ----------
function wireEvents() {
  document.querySelectorAll('#modeTabs button').forEach((b) => {
    b.onclick = () => setMode(b.dataset.mode);
  });

  // Vector layers
  for (const k of ['guide', 'struct', 'ink', 'hatch']) {
    const cap = k[0].toUpperCase() + k.slice(1);
    $('chk' + cap).onchange = (e) => { S.layers[k] = e.target.checked; applyVectorLayerStyles(); };
    $('op' + cap).oninput = (e) => {
      S.op[k] = +e.target.value;
      $('op' + cap + 'V').textContent = `${S.op[k]}%`;
      applyVectorLayerStyles();
    };
  }
  const setPreset = (g, s, i, h) => {
    S.layers = { guide: g, struct: s, ink: i, hatch: h };
    for (const k of ['guide', 'struct', 'ink', 'hatch']) $('chk' + k[0].toUpperCase() + k.slice(1)).checked = S.layers[k];
    applyVectorLayerStyles();
  };
  $('presetDraft').onclick = () => setPreset(true, true, false, false);
  $('presetLine').onclick  = () => setPreset(false, false, true, false);
  $('presetAll').onclick   = () => setPreset(true, true, true, true);
  $('chkFlow').onchange    = (e) => { S.flowOn = e.target.checked; applyVectorLayerStyles(); };

  // Reference filters & local upload
  document.querySelectorAll('#filterGrid button').forEach((b) => {
    b.onclick = () => setRefFilter(b.dataset.filter);
  });
  $('refContrast').oninput = (e) => { S.refContrast = +e.target.value; $('refContrastV').textContent = `${S.refContrast}%`; renderReferenceCanvas(); };
  $('refAlpha').oninput    = (e) => { S.refAlpha = +e.target.value; $('refAlphaV').textContent = `${S.refAlpha}%`; renderReferenceCanvas(); };

  const addLocalFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    const id = 'ref_custom_' + Date.now();
    REFERENCES.unshift({ id, title: file.name.replace(/\.[^.]+$/, ''), tag: '本機參考圖', sub: '已載入至臨摹畫室', src: url });
    setMode('reference');
    selectItem(id);
  };
  $('fileInput').onchange = (e) => addLocalFile(e.target.files[0]);
  $('viewport').addEventListener('dragover', (e) => e.preventDefault());
  $('viewport').addEventListener('drop', (e) => { e.preventDefault(); addLocalFile(e.dataTransfer.files[0]); });

  // Grid controls
  document.querySelectorAll('#gridChips button').forEach((b) => {
    b.onclick = () => setGrid(b.dataset.grid);
  });
  $('gridOp').oninput = (e) => { S.gridOp = +e.target.value; $('gridOpV').textContent = `${S.gridOp}%`; renderGrid(); };

  // Viewport Zoom / Pan / Mirror
  $('flipBtn').onclick = () => { S.flip = !S.flip; applyBoardTransform(); };
  $('zoomInBtn').onclick  = () => { S.zoom = Math.min(3.0, +(S.zoom + 0.15).toFixed(2)); applyBoardTransform(); };
  $('zoomOutBtn').onclick = () => { S.zoom = Math.max(0.5, +(S.zoom - 0.15).toFixed(2)); applyBoardTransform(); };
  $('resetViewBtn').onclick = resetView;

  const vp = $('viewport');
  let dragging = false, lx = 0, ly = 0;
  vp.addEventListener('pointerdown', (e) => {
    if (e.target === $('labCanvas')) return; // labCanvas handles its own 3D/perspective drag!
    dragging = true; lx = e.clientX; ly = e.clientY; vp.setPointerCapture(e.pointerId);
  });

  // --- Interactive Lab Canvas Dragging (Loomis 3D Rotate & Perspective Handles) ---
  const labCv = $('labCanvas');
  let labDrag = null;
  const toLabXY = (e) => {
    const r = labCv.getBoundingClientRect();
    let nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    if (S.flip) nx = 1 - nx;
    return { x: nx * labCv.width, y: ny * labCv.height };
  };
  labCv.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    labCv.setPointerCapture(e.pointerId);
    const pt = toLabXY(e);
    if (S.itemId === 'lab_loomis') {
      labDrag = { kind: 'loomis', sx: e.clientX, sy: e.clientY, yaw0: S.loomis.yaw, pitch0: S.loomis.pitch };
    } else {
      const P = S.persp;
      if (P.type === '1p' && Math.hypot(pt.x - P.vp1px, pt.y - P.horizonY) < 26) {
        labDrag = { kind: 'vp1p' };
      } else if (P.type === '2p' && Math.hypot(pt.x - P.vp1x, pt.y - P.horizonY) < 26) {
        labDrag = { kind: 'vp1' };
      } else if (P.type === '2p' && Math.hypot(pt.x - P.vp2x, pt.y - P.horizonY) < 26) {
        labDrag = { kind: 'vp2' };
      } else {
        // Check if grabbing any cube
        let hitBox = null;
        for (let i = P.boxes.length - 1; i >= 0; i--) {
          const b = P.boxes[i];
          if (Math.abs(pt.x - b.cx) < 75 * P.size && Math.abs(pt.y - b.cy) < (b.h * P.size) * 0.6) {
            hitBox = b; break;
          }
        }
        if (hitBox) {
          labDrag = { kind: 'box', box: hitBox, ox: pt.x - hitBox.cx, oy: pt.y - hitBox.cy };
        } else if (Math.abs(pt.y - P.horizonY) < 24) {
          labDrag = { kind: 'horizon' };
        } else {
          // Dragging empty area also adjusts horizon smoothly!
          labDrag = { kind: 'horizon' };
        }
      }
    }
  });
  labCv.addEventListener('pointermove', (e) => {
    if (!labDrag) return;
    if (labDrag.kind === 'loomis') {
      const dx = (e.clientX - labDrag.sx) * (S.flip ? -0.55 : 0.55);
      const dy = (e.clientY - labDrag.sy) * -0.45;
      let yaw = ((labDrag.yaw0 + dx + 180) % 360 + 360) % 360 - 180;
      let pitch = Math.max(-60, Math.min(60, labDrag.pitch0 + dy));
      setLoomisAngles(yaw, pitch, S.loomis.roll);
    } else {
      const pt = toLabXY(e);
      const P = S.persp;
      if (labDrag.kind === 'vp1p') {
        P.vp1px = Math.max(40, Math.min(560, pt.x));
        P.horizonY = Math.max(100, Math.min(620, pt.y));
      } else if (labDrag.kind === 'vp1') {
        P.vp1x = Math.max(20, Math.min(P.vp2x - 140, pt.x));
        P.horizonY = Math.max(100, Math.min(620, pt.y));
      } else if (labDrag.kind === 'vp2') {
        P.vp2x = Math.min(580, Math.max(P.vp1x + 140, pt.x));
        P.horizonY = Math.max(100, Math.min(620, pt.y));
      } else if (labDrag.kind === 'horizon') {
        P.horizonY = Math.max(100, Math.min(620, pt.y));
      } else if (labDrag.kind === 'box') {
        labDrag.box.cx = Math.max(70, Math.min(530, pt.x - labDrag.ox));
        labDrag.box.cy = Math.max(70, Math.min(650, pt.y - labDrag.oy));
      }
      const hp = Math.round((P.horizonY / 720) * 100);
      $('psHor').value = hp; $('psHorV').textContent = `${hp}%`;
      renderLabCanvas();
    }
  });
  window.addEventListener('pointerup', () => { labDrag = null; });

  // Lab Panel Controls Wiring
  document.querySelectorAll('#loomisPresets button').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('#loomisPresets button').forEach((x) => x.classList.toggle('on', x === b));
      const [y, p, r] = b.dataset.ang.split(',').map(Number);
      setLoomisAngles(y, p, r);
    };
  });
  $('lmYaw').oninput   = (e) => { S.loomis.yaw = +e.target.value; $('lmYawV').textContent = `${S.loomis.yaw}°`; renderLabCanvas(); };
  $('lmPitch').oninput = (e) => { S.loomis.pitch = +e.target.value; $('lmPitchV').textContent = `${S.loomis.pitch}°`; renderLabCanvas(); };
  $('lmRoll').oninput  = (e) => { S.loomis.roll = +e.target.value; $('lmRollV').textContent = `${S.loomis.roll}°`; renderLabCanvas(); };
  $('lmLight').oninput = (e) => { S.loomis.light = +e.target.value; $('lmLightV').textContent = `${S.loomis.light}°`; renderLabCanvas(); };
  $('lmAnime').onchange    = (e) => { S.loomis.anime = e.target.checked; renderLabCanvas(); };
  $('lmFeatures').onchange = (e) => { S.loomis.features = e.target.checked; renderLabCanvas(); };
  $('lmShade').onchange    = (e) => { S.loomis.shade = e.target.checked; renderLabCanvas(); };
  $('lmBack').onchange     = (e) => { S.loomis.back = e.target.checked; renderLabCanvas(); };

  document.querySelectorAll('#perspType button').forEach((b) => {
    b.onclick = () => setPerspType(b.dataset.pt);
  });
  $('psHor').oninput  = (e) => { S.persp.horizonY = (+e.target.value / 100) * 720; $('psHorV').textContent = `${e.target.value}%`; renderLabCanvas(); };
  $('psSize').oninput = (e) => { S.persp.size = +e.target.value / 100; $('psSizeV').textContent = `${e.target.value}%`; renderLabCanvas(); };
  $('psRays').onchange  = (e) => { S.persp.rays = e.target.checked; renderLabCanvas(); };
  $('psXray').onchange  = (e) => { S.persp.xray = e.target.checked; renderLabCanvas(); };
  $('psHatch').onchange = (e) => { S.persp.hatch = e.target.checked; renderLabCanvas(); };
  $('psAddBox').onclick = addPerspBox;
  $('psReset').onclick  = resetPersp;
  vp.addEventListener('pointerup', () => { dragging = false; });
  vp.addEventListener('pointermove', (e) => {
    if (dragging) {
      S.panX += e.clientX - lx;
      S.panY += e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      applyBoardTransform();
    }
    // Reference luminance probe on hover!
    if (S.mode === 'reference' && S.refOrigData && !dragging) {
      const cv = $('refCanvas');
      const rect = cv.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        const px = Math.min(cv.width - 1, Math.max(0, Math.floor((S.flip ? 1 - nx : nx) * cv.width)));
        const py = Math.min(cv.height - 1, Math.max(0, Math.floor(ny * cv.height)));
        const idx = (py * cv.width + px) * 4;
        const r = S.refOrigData.data[idx], g = S.refOrigData.data[idx + 1], b = S.refOrigData.data[idx + 2];
        const luma = Math.round(((0.299 * r + 0.587 * g + 0.114 * b) / 255) * 100);
        $('probeBadge').hidden = false;
        $('probeSwatch').style.background = `rgb(${r},${g},${b})`;
        $('probeLuma').textContent = `${luma}%`;
        $('probeAdvice').textContent = luma >= 85 ? '建議：高光留白' : luma >= 60 ? '建議：輕單向排線' : luma >= 32 ? '建議：45° 交叉排線' : '建議：三層重疊深暗部';
      } else {
        $('probeBadge').hidden = true;
      }
    }
  });
  vp.addEventListener('wheel', (e) => {
    e.preventDefault();
    S.zoom = Math.max(0.5, Math.min(3.0, +(S.zoom - e.deltaY * 0.001).toFixed(2)));
    applyBoardTransform();
  }, { passive: false });

  // Mobile bottom tabs + pinch-to-zoom support
  const appEl = document.querySelector('.app');
  window.setMobTab = (tab) => {
    if (appEl) appEl.dataset.mob = tab;
    document.querySelectorAll('#mobNav button').forEach((b) => b.classList.toggle('on', b.dataset.mob === tab));
  };
  setMobTab('stage');
  document.querySelectorAll('#mobNav button').forEach((b) => {
    b.onclick = () => setMobTab(b.dataset.mob);
  });

  // Two-finger pinch-to-zoom on mobile touchscreens
  let pinchDist0 = 0, pinchZoom0 = 1;
  vp.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      dragging = false;
      pinchDist0 = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      pinchZoom0 = S.zoom;
    }
  }, { passive: true });
  vp.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && pinchDist0 > 0) {
      e.preventDefault();
      const d = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      S.zoom = Math.max(0.5, Math.min(3.0, +(pinchZoom0 * (d / pinchDist0)).toFixed(2)));
      applyBoardTransform();
    }
  }, { passive: false });

  // Timer & Check-in
  if ($('timerCollapseBtn')) {
    $('timerCollapseBtn').onclick = () => $('timerCard').classList.toggle('collapsed');
  }
  if ($('timerToggleMini')) {
    $('timerToggleMini').onclick = toggleTimer;
  }
  document.querySelectorAll('#timerPresets button').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('#timerPresets button').forEach((x) => x.classList.toggle('on', x === b));
      stopTimer();
      S.timerPreset = +b.dataset.sec;
      S.timerSec = S.timerPreset;
      updateTimerUI();
    };
  });
  $('timerToggle').onclick = toggleTimer;
  $('timerReset').onclick = () => { stopTimer(); S.timerSec = S.timerPreset; updateTimerUI(); };
  $('markDoneBtn').onclick = () => {
    if (S.done.has(S.itemId)) S.done.delete(S.itemId); else S.done.add(S.itemId);
    persist();
    renderList();
  };

  window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'r') resetView();
    if (e.key === ' ') { e.preventDefault(); toggleTimer(); }
  });
}

// ---------- Boot ----------
wireEvents();
renderGrid();
updateTimerUI();
setMode('drills');
