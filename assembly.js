/* SketchCoach — Erin 正面全身「分部位組裝流程」（5 課局部特寫連貫 → 總組裝） */
(function () {
  // Exact linear mapper: full-body A-pose SVG (600x720, image at x=30..570, y=0..720) -> 600x720 cropped part SVG
  function makeMapper(box) {
    const [x0, y0, x1, y1] = box;
    const bw = x1 - x0, bh = y1 - y0;
    const mx = (fx) => +((((fx - 30) / 540) * 768 - x0) / bw * 600).toFixed(1);
    const my = (fy) => +(((fy / 720) * 1024 - y0) / bh * 720).toFixed(1);
    const sc = (r) => +(r * (768 / 540) * (600 / bw)).toFixed(1);
    const pts = (arr) => arr.map(([x, y]) => `${mx(x)},${my(y)}`).join(' ');
    return { mx, my, sc, pts };
  }

  // ---------- Part 1: Face, Hair & Elf Ears ----------
  const F = makeMapper([214, 20, 554, 428]);
  const asm_face = {
    id: 'asm_face',
    nextLessonId: 'asm_torso',
    nextLabel: '下一課：組裝 ② 頸肩與上衣 →',
    hatchUnderlay: true,
    title: '組裝 ①：臉型、五官與精靈耳細化',
    tag: '部位組裝 1/5・頭部特寫',
    sub: '從圓球起型一步步細化到瀏海絲帶、日系大眼、微粉腮紅與精靈耳',
    steps: [
      { name: '1. 頭球＆十字定位',   layers: { guide: true,  struct: false, ink: false, lineart: false, hatch: false }, tip: '先畫頭球橢圓＋正中央垂直軸，眼線定在頭球中線略偏下（額頭佔 1/2 才可愛！）', sub: '同時點出耳朵上下緣高度（對齊眉眼之間）與下巴尖端。' },
      { name: '2. 臉頰收尖＆髮量外框', layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: false }, tip: '臉頰下半部微微向內收成柔和弧線；頭髮外輪廓要比頭球「高出 12%」像戴安全帽！', sub: '兩側精靈耳從太陽穴微微斜向上伸出，呈現細長三角形。' },
      { name: '3. 瀏海絲帶＆五官草稿', layers: { guide: false, struct: true,  ink: true,  lineart: false, hatch: false }, tip: '先分出「中瀏海、兩側修飾臉頰的鬢角、外捲後髮」三大絲帶，再壓重上睫毛！', sub: '記住 80/20 法則：上睫毛最重、下眼線留白斷開、鼻子只點一小點。' },
      { name: '4. 細化純線稿（去陰影）', layers: { guide: false, struct: false, ink: false, lineart: true,  hatch: false }, tip: '對照純線稿精修髮梢微捲弧度、雙眼皮線、瞳孔外圈與領口小蝴蝶結！', sub: '把每束頭髮的尖端畫得輕盈收尖，不要畫成鈍鈍的香腸。' },
      { name: '5. 排線完稿（Erin）',  layers: { guide: false, struct: false, ink: false, lineart: false, hatch: true  }, tip: '補上瞳孔上暗下亮漸層＋雙高光、眼下輕微腮紅，與下巴下方柔和陰影！', sub: '完成頭部就能進到下一課「組裝 ②：頸肩與上衣」。' },
      { name: '6. 透視疊圖檢視',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: true  }, tip: '把藍色十字線與紫色髮量框直接疊在完稿上，確認五官與臉型落點！', sub: '可調整右側透明度，當成局部透寫台細細觀察。' },
    ],
    svg: {
      guide: `
        <line x1="${F.mx(300)}" y1="24" x2="${F.mx(300)}" y2="696" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <ellipse cx="${F.mx(300)}" cy="${F.my(108)}" rx="${F.sc(48)}" ry="${F.sc(62)}" fill="none" stroke="#4f94e8" stroke-width="2.1"/>
        <line x1="88" y1="${F.my(123)}" x2="512" y2="${F.my(123)}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <text x="518" y="${F.my(123) + 4}" font-size="12" fill="#3a79c9" font-weight="700">眼線</text>
        <line x1="120" y1="${F.my(142)}" x2="480" y2="${F.my(142)}" stroke="#4f94e8" stroke-dasharray="3 4" stroke-width="1.1"/>
        <text x="486" y="${F.my(142) + 4}" font-size="11" fill="#3a79c9">鼻點</text>
        <line x1="120" y1="${F.my(155)}" x2="480" y2="${F.my(155)}" stroke="#4f94e8" stroke-dasharray="3 4" stroke-width="1.1"/>
        <text x="486" y="${F.my(155) + 4}" font-size="11" fill="#3a79c9">微笑線</text>
        <line x1="98" y1="${F.my(170)}" x2="502" y2="${F.my(170)}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.3"/>
        <text x="508" y="${F.my(170) + 4}" font-size="12" fill="#3a79c9" font-weight="700">下巴</text>
      `,
      struct: `
        <!-- Hair volume dome (+12% above skull) & Elf Ear wedges -->
        <path class="flow-anim" d="M ${F.mx(240)} ${F.my(135)} C ${F.mx(232)} ${F.my(64)}, ${F.mx(264)} ${F.my(40)}, ${F.mx(300)} ${F.my(40)} C ${F.mx(336)} ${F.my(40)}, ${F.mx(368)} ${F.my(64)}, ${F.mx(360)} ${F.my(135)}" fill="none" stroke="#9b72d6" stroke-width="2.1"/>
        <polygon points="${F.pts([[248,118],[226,122],[247,136]])}" fill="none" stroke="#9b72d6" stroke-width="1.9" stroke-linejoin="round"/>
        <polygon points="${F.pts([[352,118],[374,122],[353,136]])}" fill="none" stroke="#9b72d6" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Tapered Anime Jaw & Neck Cylinder -->
        <path d="M ${F.mx(254)} ${F.my(116)} C ${F.mx(255)} ${F.my(148)}, ${F.mx(276)} ${F.my(168)}, ${F.mx(300)} ${F.my(171)} C ${F.mx(324)} ${F.my(168)}, ${F.mx(345)} ${F.my(148)}, ${F.mx(346)} ${F.my(116)}" fill="none" stroke="#9b72d6" stroke-width="2.1"/>
        <rect x="${F.mx(286)}" y="${F.my(170)}" width="${F.sc(28)}" height="${F.sc(34)}" rx="8" fill="none" stroke="#9b72d6" stroke-width="1.7"/>
        <text x="${F.mx(300) + 74}" y="${F.my(52)}" font-size="11.5" fill="#7c56b8" font-weight="600">髮量高於頭球 12%</text>
      `,
      ink: `
        <!-- Bangs Ribbons + Eyes Anchor + Smile + Hair Silhouette -->
        <path d="M ${F.mx(248)} ${F.my(118)} L ${F.mx(228)} ${F.my(122)} L ${F.mx(246)} ${F.my(135)} M ${F.mx(352)} ${F.my(118)} L ${F.mx(372)} ${F.my(122)} L ${F.mx(354)} ${F.my(135)}" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M ${F.mx(242)} ${F.my(176)} C ${F.mx(228)} ${F.my(130)}, ${F.mx(236)} ${F.my(64)}, ${F.mx(272)} ${F.my(46)} C ${F.mx(288)} ${F.my(40)}, ${F.mx(312)} ${F.my(40)}, ${F.mx(328)} ${F.my(46)} C ${F.mx(364)} ${F.my(64)}, ${F.mx(372)} ${F.my(130)}, ${F.mx(358)} ${F.my(176)} C ${F.mx(366)} ${F.my(194)}, ${F.mx(350)} ${F.my(204)}, ${F.mx(336)} ${F.my(194)} M ${F.mx(242)} ${F.my(176)} C ${F.mx(234)} ${F.my(194)}, ${F.mx(250)} ${F.my(204)}, ${F.mx(264)} ${F.my(194)}" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M ${F.mx(254)} ${F.my(115)} Q ${F.mx(272)} ${F.my(84)} ${F.mx(288)} ${F.my(113)} Q ${F.mx(302)} ${F.my(80)} ${F.mx(314)} ${F.my(113)} Q ${F.mx(328)} ${F.my(84)} ${F.mx(346)} ${F.my(115)}" fill="none" stroke="#1e1b22" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M ${F.mx(256)} ${F.my(116)} C ${F.mx(256)} ${F.my(147)}, ${F.mx(276)} ${F.my(168)}, ${F.mx(300)} ${F.my(171)} C ${F.mx(324)} ${F.my(168)}, ${F.mx(344)} ${F.my(147)}, ${F.mx(344)} ${F.my(116)}" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M ${F.mx(264)} ${F.my(123)} Q ${F.mx(276)} ${F.my(114)} ${F.mx(289)} ${F.my(123)} M ${F.mx(311)} ${F.my(123)} Q ${F.mx(324)} ${F.my(114)} ${F.mx(336)} ${F.my(123)}" fill="none" stroke="#1e1b22" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="${F.mx(277)}" cy="${F.my(128)}" rx="${F.sc(7)}" ry="${F.sc(7.5)}" fill="none" stroke="#1e1b22" stroke-width="1.9"/>
        <ellipse cx="${F.mx(323)}" cy="${F.my(128)}" rx="${F.sc(7)}" ry="${F.sc(7.5)}" fill="none" stroke="#1e1b22" stroke-width="1.9"/>
        <path d="M ${F.mx(299)} ${F.my(141)} L ${F.mx(301)} ${F.my(143)} M ${F.mx(291)} ${F.my(154)} Q ${F.mx(300)} ${F.my(160)} ${F.mx(309)} ${F.my(154)}" fill="none" stroke="#1e1b22" stroke-width="1.9" stroke-linecap="round"/>
      `,
      lineart: `<image href="assets/erin_part_face_lineart.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
      hatch:   `<image href="assets/erin_part_face.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
    },
  };

  // ---------- Part 2: Neck, Shoulders, Collar Ribbon & T-Shirt ----------
  const T = makeMapper([214, 155, 554, 563]);
  const asm_torso = {
    id: 'asm_torso',
    nextLessonId: 'asm_arms',
    nextLabel: '下一課：組裝 ③ 雙臂與手掌 →',
    hatchUnderlay: true,
    title: '組裝 ②：頸肩、領口蝴蝶結與寬鬆短袖',
    tag: '部位組裝 2/5・上半身特寫',
    sub: '搞懂脖子粗細、斜肩弧度、領口環繞感，與「衣服包在素體外面」的空隙',
    steps: [
      { name: '1. 頸柱＆水平肩線',   layers: { guide: true,  struct: false, ink: false, lineart: false, hatch: false }, tip: '先定中軸線與水平肩線；少女脖子寬度約只有臉寬的 1/3，畫太粗會立刻顯壯！', sub: '注意肩線從脖子兩側微微向下斜（斜方肌），再連到肩膀圓點。' },
      { name: '2. 胸腔梯形＆袖口空隙', layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: false }, tip: '畫出上寬下窄的胸腔梯形與手臂圓柱——注意袖口與腰側都比紫色素體「寬出一圈」！', sub: '這圈空氣感空隙，就是衣服看起來蓬鬆自然、不像緊身衣的秘密！' },
      { name: '3. 領口環繞＆蝴蝶結',  layers: { guide: false, struct: true,  ink: true,  lineart: false, hatch: false }, tip: '圓領畫成順著脖子的微笑弧線（Wrap-around），正中央加上小蝴蝶結與自然垂墜衣襬', sub: '衣襬紮進裙腰時會有微微鼓起的小布袋感（Blousing），別畫成死板直線！' },
      { name: '4. 細化純線稿（去陰影）', layers: { guide: false, struct: false, ink: false, lineart: true,  hatch: false }, tip: '對照純線稿細修袖口捲邊、鎖骨輕線、蝴蝶結緞帶折轉與腰際小褶皺！', sub: '觀察衣褶只從「腋下」與「腰帶束口」兩個受力點微微拉出來。' },
      { name: '5. 排線完稿（Erin）',  layers: { guide: false, struct: false, ink: false, lineart: false, hatch: true  }, tip: '只在家脖子下方、袖口內側與胸下弧面加極輕排線，大片受光 T 恤保持 70% 留白！', sub: '完成上半身後，接著進到「組裝 ③：雙臂與手掌」。' },
      { name: '6. 透視疊圖檢視',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: true  }, tip: '直接透視檢視：紫色胸腔與手臂圓柱 vs 實際寬鬆短袖的距離差！', sub: '記住這個「外擴距離」，以後自己畫任何上衣都能套用。' },
    ],
    svg: {
      guide: `
        <line x1="${T.mx(300)}" y1="20" x2="${T.mx(300)}" y2="700" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <line x1="70" y1="${T.my(210)}" x2="530" y2="${T.my(210)}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <text x="536" y="${T.my(210) + 4}" font-size="11.5" fill="#3a79c9" font-weight="700">肩線</text>
        <line x1="70" y1="${T.my(317)}" x2="530" y2="${T.my(317)}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <text x="536" y="${T.my(317) + 4}" font-size="11.5" fill="#3a79c9" font-weight="700">腰線</text>
        <line class="flow-anim" x1="${T.mx(248)}" y1="${T.my(210)}" x2="${T.mx(352)}" y2="${T.my(210)}" stroke="#3a79c9" stroke-width="2.6"/>
        <polyline points="${T.pts([[248,210],[227,308]])}" fill="none" stroke="#3a79c9" stroke-width="2.4"/>
        <polyline points="${T.pts([[352,210],[373,308]])}" fill="none" stroke="#3a79c9" stroke-width="2.4"/>
        ${[[248,210],[352,210],[227,308],[373,308]].map(([x,y]) => `<circle cx="${T.mx(x)}" cy="${T.my(y)}" r="6" fill="#faf5ea" stroke="#3a79c9" stroke-width="2.4"/>`).join('')}
      `,
      struct: `
        <rect x="${T.mx(286)}" y="${T.my(170)}" width="${T.sc(28)}" height="${T.sc(34)}" rx="8" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <polygon points="${T.pts([[252,210],[348,210],[338,314],[262,314]])}" fill="none" stroke="#9b72d6" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M ${T.mx(238)} ${T.my(214)} L ${T.mx(214)} ${T.my(308)} M ${T.mx(258)} ${T.my(220)} L ${T.mx(238)} ${T.my(310)}" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <path d="M ${T.mx(362)} ${T.my(214)} L ${T.mx(386)} ${T.my(308)} M ${T.mx(342)} ${T.my(220)} L ${T.mx(362)} ${T.my(310)}" fill="none" stroke="#9b72d6" stroke-width="1.8"/>
        <text x="${T.mx(214) - 52}" y="${T.my(265)}" font-size="11.5" fill="#7c56b8" font-weight="600">袖口留空隙</text>
      `,
      ink: `
        <path d="M ${T.mx(288)} ${T.my(170)} L ${T.mx(286)} ${T.my(204)} M ${T.mx(312)} ${T.my(170)} L ${T.mx(314)} ${T.my(204)}" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
        <path d="M ${T.mx(282)} ${T.my(204)} Q ${T.mx(300)} ${T.my(221)} ${T.mx(318)} ${T.my(204)}" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
        <!-- Collar Ribbon -->
        <path d="M ${T.mx(294)} ${T.my(218)} L ${T.mx(284)} ${T.my(232)} L ${T.mx(296)} ${T.my(228)} Z M ${T.mx(306)} ${T.my(218)} L ${T.mx(316)} ${T.my(232)} L ${T.mx(304)} ${T.my(228)} Z" fill="none" stroke="#1e1b22" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Loose Short-Sleeve T-Shirt -->
        <path d="M ${T.mx(282)} ${T.my(204)} L ${T.mx(244)} ${T.my(210)} L ${T.mx(214)} ${T.my(274)} L ${T.mx(244)} ${T.my(286)} L ${T.mx(254)} ${T.my(260)} L ${T.mx(256)} ${T.my(318)} Q ${T.mx(300)} ${T.my(324)} ${T.mx(344)} ${T.my(318)} L ${T.mx(346)} ${T.my(260)} L ${T.mx(356)} ${T.my(286)} L ${T.mx(386)} ${T.my(274)} L ${T.mx(356)} ${T.my(210)} L ${T.mx(318)} ${T.my(204)}" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linejoin="round"/>
      `,
      lineart: `<image href="assets/erin_part_torso_lineart.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
      hatch:   `<image href="assets/erin_part_torso.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
    },
  };

  // ---------- Part 3: Arms Taper & Open Hands ----------
  const A = makeMapper([154, 220, 614, 772]);
  const asm_arms = {
    id: 'asm_arms',
    nextLessonId: 'asm_skirt',
    nextLabel: '下一課：組裝 ④ A 字百褶裙 →',
    hatchUnderlay: true,
    title: '組裝 ③：雙臂收斂與自然張開的手掌',
    tag: '部位組裝 3/5・手臂與手部',
    sub: '用「負空間三角形」抓準手臂張開角度，再把連指手套切出自然五指',
    steps: [
      { name: '1. 骨架＆負空間三角', layers: { guide: true,  struct: false, ink: false, lineart: false, hatch: false }, tip: '看粉色「負空間三角形」！比對雙臂與裙子之間夾出的空白寬窄，張開角度一秒對準', sub: '手肘位置剛好對齊腰線附近，手腕落在襠底與裙襬之間。' },
      { name: '2. 圓柱收斂＆手掌塊', layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: false }, tip: '上手臂到前臂漸漸收細、手肘內側微收；手掌先畫一個小梯形＋拇指三角塊！', sub: '別急著直接畫五根手指，先把整個手掌當成「連指手套」定位。' },
      { name: '3. 連指手套切五指弧', layers: { guide: false, struct: true,  ink: true,  lineart: false, hatch: false }, tip: '沿著手套外緣切出大拇指，另外四指順著微微向內彎曲的扇形弧線自然分開', sub: '放鬆狀態的手指不會筆直僵硬，中指最長、無名指與小指微收。' },
      { name: '4. 細化純線稿（去陰影）', layers: { guide: false, struct: false, ink: false, lineart: true,  hatch: false }, tip: '對照純線稿精修手肘微凹關節線、腕部收窄與每根手指的細長弧度！', sub: '手指線條保持輕細，指縫交界處稍微加深一點點就很有立體感。' },
      { name: '5. 排線完稿（Erin）',  layers: { guide: false, struct: false, ink: false, lineart: false, hatch: true  }, tip: '手臂亮面完全留白，只在袖口下方加一小段柔和投影，皮膚立刻顯得細嫩！', sub: '雙臂過關後，接著進到「組裝 ④：腰帶與 A 字百褶裙」。' },
      { name: '6. 透視疊圖檢視',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: true  }, tip: '觀察紫色圓柱與實際手臂輪廓的重合度，感受「粗→細→收腕」的節奏！', sub: '可點選右側圖層透明度逐層比對。' },
    ],
    svg: {
      guide: `
        <!-- Highlighted Negative Space Triangles between Arms & Skirt! -->
        <polygon points="${A.pts([[246,286],[254,318],[218,442],[196,390]])}" fill="#e07a9a" opacity="0.16" stroke="#e07a9a" stroke-dasharray="4 3" stroke-width="1.3"/>
        <polygon points="${A.pts([[354,286],[346,318],[382,442],[404,390]])}" fill="#e07a9a" opacity="0.16" stroke="#e07a9a" stroke-dasharray="4 3" stroke-width="1.3"/>
        <text x="${A.mx(224) - 42}" y="${A.my(368)}" font-size="11.5" fill="#c44b74" font-weight="700">負空間三角</text>
        <polyline class="flow-anim" points="${A.pts([[248,210],[227,308],[198,387]])}" fill="none" stroke="#3a79c9" stroke-width="2.4"/>
        <polyline class="flow-anim" points="${A.pts([[352,210],[373,308],[402,387]])}" fill="none" stroke="#3a79c9" stroke-width="2.4"/>
        ${[[248,210],[352,210],[227,308],[373,308],[198,387],[402,387]].map(([x,y]) => `<circle cx="${A.mx(x)}" cy="${A.my(y)}" r="5.5" fill="#faf5ea" stroke="#3a79c9" stroke-width="2.2"/>`).join('')}
      `,
      struct: `
        <path d="M ${A.mx(238)} ${A.my(214)} L ${A.mx(214)} ${A.my(308)} L ${A.mx(188)} ${A.my(386)} M ${A.mx(258)} ${A.my(220)} L ${A.mx(238)} ${A.my(310)} L ${A.mx(208)} ${A.my(390)}" fill="none" stroke="#9b72d6" stroke-width="1.9"/>
        <path d="M ${A.mx(362)} ${A.my(214)} L ${A.mx(386)} ${A.my(308)} L ${A.mx(412)} ${A.my(386)} M ${A.mx(342)} ${A.my(220)} L ${A.mx(362)} ${A.my(310)} L ${A.mx(392)} ${A.my(390)}" fill="none" stroke="#9b72d6" stroke-width="1.9"/>
        <!-- Mitten hand trapezoids -->
        <polygon points="${A.pts([[188,386],[208,390],[194,426],[172,420]])}" fill="none" stroke="#9b72d6" stroke-width="1.9" stroke-linejoin="round"/>
        <polygon points="${A.pts([[412,386],[392,390],[406,426],[428,420]])}" fill="none" stroke="#9b72d6" stroke-width="1.9" stroke-linejoin="round"/>
      `,
      ink: `
        <path d="M ${A.mx(222)} ${A.my(278)} L ${A.mx(194)} ${A.my(382)} C ${A.mx(180)} ${A.my(398)}, ${A.mx(174)} ${A.my(416)}, ${A.mx(182)} ${A.my(422)} C ${A.mx(190)} ${A.my(426)}, ${A.mx(200)} ${A.my(412)}, ${A.mx(206)} ${A.my(396)} L ${A.mx(242)} ${A.my(285)}" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M ${A.mx(378)} ${A.my(278)} L ${A.mx(406)} ${A.my(382)} C ${A.mx(420)} ${A.my(398)}, ${A.mx(426)} ${A.my(416)}, ${A.mx(418)} ${A.my(422)} C ${A.mx(410)} ${A.my(426)}, ${A.mx(400)} ${A.my(412)}, ${A.mx(394)} ${A.my(396)} L ${A.mx(358)} ${A.my(285)}" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linejoin="round"/>
      `,
      lineart: `<image href="assets/erin_part_arms_lineart.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
      hatch:   `<image href="assets/erin_part_arms.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
    },
  };

  // ---------- Part 4: Waistband & Pleated A-Line Skirt ----------
  const S4 = makeMapper([194, 360, 574, 816]);
  const asm_skirt = {
    id: 'asm_skirt',
    nextLessonId: 'asm_legs',
    nextLabel: '下一課：組裝 ⑤ 大腿、長襪與鞋 →',
    hatchUnderlay: true,
    title: '組裝 ④：腰帶與 A 字百褶裙立體畫法',
    tag: '部位組裝 4/5・百褶裙專攻',
    sub: '徹底搞懂「上窄下寬放射分格、波浪折線裙襬、45° 統一排線與大腿投影」',
    steps: [
      { name: '1. 骨盆＆腰帶弧線',   layers: { guide: true,  struct: false, ink: false, lineart: false, hatch: false }, tip: '先畫骨盆梯形與「微微向下彎的腰帶弧線」，左右兩側向外拉出 A 字扇形外框！', sub: '腰帶絕不是筆直水平線，微彎才能表現腰部的圓柱立體感。' },
      { name: '2. 放射狀百褶分格',   layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: false }, tip: '從腰帶往裙襬放射畫出每一片百褶——越靠近裙襬每一片越寬，中間片正面最寬、兩側變窄！', sub: '這就是圓柱透視的「近寬遠窄」，讓裙子瞬間有蓬鬆圓弧感！' },
      { name: '3. 波浪折線裙襬',     layers: { guide: false, struct: true,  ink: true,  lineart: false, hatch: false }, tip: '裙襬底邊不是一條平滑大圓弧，而是微微一高一低的「Z 字折線」表現布料折疊厚度！', sub: '同時預留大腿上方被裙襬遮住的陰影區。' },
      { name: '4. 細化純線稿（去陰影）', layers: { guide: false, struct: false, ink: false, lineart: true,  hatch: false }, tip: '對照純線稿檢查每一條褶線是否順暢收進腰帶、折角是否俐落不毛躁！', sub: '注意左右對稱的扇形角度與裙襬高低起伏。' },
      { name: '5. 排線完稿（Erin）',  layers: { guide: false, struct: false, ink: false, lineart: false, hatch: true  }, tip: '整件百褶裙用統一方向的斜排線壓灰，褶縫內側再疊重一層，最後在大腿上加一條裙襬投影！', sub: '百褶裙畫順了，接著進到最後一個局部「組裝 ⑤：大腿、長襪與鞋」！' },
      { name: '6. 透視疊圖檢視',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: true  }, tip: '疊圖核對紫色放射分格線與實際百褶邊界的對應關係！', sub: '一看就懂每一片百褶是怎麼繞著骨盆展開的。' },
    ],
    svg: {
      guide: `
        <line x1="${S4.mx(300)}" y1="24" x2="${S4.mx(300)}" y2="696" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <polygon points="${S4.pts([[262,320],[338,320],[352,418],[248,418]])}" fill="none" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.8"/>
        <path class="flow-anim" d="M ${S4.mx(254)} ${S4.my(322)} Q ${S4.mx(300)} ${S4.my(332)} ${S4.mx(346)} ${S4.my(322)}" fill="none" stroke="#3a79c9" stroke-width="2.6"/>
        <text x="${S4.mx(354)}" y="${S4.my(324)}" font-size="11.5" fill="#3a79c9" font-weight="700">腰帶微彎弧線</text>
      `,
      struct: `
        <path d="M ${S4.mx(256)} ${S4.my(318)} L ${S4.mx(218)} ${S4.my(446)} Q ${S4.mx(300)} ${S4.my(460)} ${S4.mx(382)} ${S4.my(446)} L ${S4.mx(344)} ${S4.my(318)}" fill="none" stroke="#9b72d6" stroke-width="2.2"/>
        ${[262,275,288,300,312,325,338].map(x => `<line x1="${S4.mx(x)}" y1="${S4.my(326)}" x2="${S4.mx(x + (x - 300) * 0.72)}" y2="${S4.my(452)}" stroke="#9b72d6" stroke-dasharray="4 3" stroke-width="1.6"/>`).join('')}
        <text x="${S4.mx(382) + 8}" y="${S4.my(448)}" font-size="11.5" fill="#7c56b8" font-weight="600">上窄下寬放射展開</text>
      `,
      ink: `
        <path d="M ${S4.mx(256)} ${S4.my(318)} Q ${S4.mx(300)} ${S4.my(325)} ${S4.mx(344)} ${S4.my(318)} L ${S4.mx(346)} ${S4.my(328)} Q ${S4.mx(300)} ${S4.my(335)} ${S4.mx(254)} ${S4.my(328)} Z" fill="none" stroke="#1e1b22" stroke-width="2.2"/>
        <path d="M ${S4.mx(254)} ${S4.my(328)} L ${S4.mx(218)} ${S4.my(444)} L ${S4.mx(238)} ${S4.my(450)} L ${S4.mx(260)} ${S4.my(448)} L ${S4.mx(282)} ${S4.my(454)} L ${S4.mx(300)} ${S4.my(452)} L ${S4.mx(318)} ${S4.my(454)} L ${S4.mx(340)} ${S4.my(448)} L ${S4.mx(362)} ${S4.my(450)} L ${S4.mx(382)} ${S4.my(444)} L ${S4.mx(346)} ${S4.my(328)}" fill="none" stroke="#1e1b22" stroke-width="2.3" stroke-linejoin="round"/>
        ${[264,278,292,308,322,336].map(x => `<line x1="${S4.mx(x)}" y1="${S4.my(330)}" x2="${S4.mx(x + (x - 300) * 0.68)}" y2="${S4.my(450)}" stroke="#1e1b22" stroke-width="1.6"/>`).join('')}
      `,
      lineart: `<image href="assets/erin_part_skirt_lineart.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
      hatch:   `<image href="assets/erin_part_skirt.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
    },
  };

  // ---------- Part 5: Legs, Knees, Knee-High Socks & Mary-Jane Shoes ----------
  const L = makeMapper([204, 588, 564, 1020]);
  const asm_legs = {
    id: 'asm_legs',
    nextLessonId: 'anime_fullbody_simple',
    nextLabel: '🎉 前往總組裝：正面全身合體 →',
    hatchUnderlay: true,
    title: '組裝 ⑤：大腿、膝蓋、長襪與瑪麗珍鞋',
    tag: '部位組裝 5/5・腿部與鞋子',
    sub: '掌握腿部「大腿收窄→膝蓋微收→小腿肚微弧→細腳踝」與亮面瑪麗珍鞋畫法',
    steps: [
      { name: '1. 腿軸＆膝踝刻度',   layers: { guide: true,  struct: false, ink: false, lineart: false, hatch: false }, tip: '畫出雙腿中軸線與「膝蓋、襪口、腳踝、地面」四條水平基準線，雙腳才不會一高一低！', sub: '注意雙腿站直時中間留有一小條自然縫隙，在大腿與小腿處各收放一次。' },
      { name: '2. 腿部曲線＆膝蓋菱形', layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: false }, tip: '小腿不是直桶！外側小腿肚弧度略高、內側略低，腳踝收到最細處再接鞋面', sub: '膝蓋只用兩筆極輕的短括號線暗示，畫太重會顯老氣哦！' },
      { name: '3. 襪口弧線＆瑪麗珍鞋', layers: { guide: false, struct: true,  ink: true,  lineart: false, hatch: false }, tip: '長襪上緣畫成貼合小腿的微笑弧線；鞋頭飽滿圓潤，加上弧形腳背扣帶', sub: '鞋底貼齊同一條地面基準線，才不會像浮在空中。' },
      { name: '4. 細化純線稿（去陰影）', layers: { guide: false, struct: false, ink: false, lineart: true,  hatch: false }, tip: '對照純線稿修順大腿到腳踝的長曲線（記得用手肘一筆拉順！）與鞋帶小扣環', sub: '把鞋頭外緣線微微加粗，重心會更穩。' },
      { name: '5. 排線完稿（Erin）',  layers: { guide: false, struct: false, ink: false, lineart: false, hatch: true  }, tip: '鞋面排線壓暗並刻意「留出一塊橢圓白色高光」，最後在鞋底補上水平地面投影完成！', sub: '5 個部位全部練完啦！點右邊按鈕回到「正面全身合體」把整隻 Erin 串起來畫一次吧！' },
      { name: '6. 透視疊圖檢視',     layers: { guide: true,  struct: true,  ink: false, lineart: false, hatch: true  }, tip: '透視對照雙腿中軸、圓柱收斂與實際少女腿部線條的微妙弧度！', sub: '看懂這個曲線節奏，以後畫任何站姿雙腿都能一次畫順。' },
    ],
    svg: {
      guide: `
        <line x1="${L.mx(300)}" y1="20" x2="${L.mx(300)}" y2="700" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.3"/>
        <line x1="76" y1="${L.my(524)}" x2="524" y2="${L.my(524)}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.3"/>
        <text x="530" y="${L.my(524) + 4}" font-size="11.5" fill="#3a79c9" font-weight="700">膝蓋</text>
        <line x1="76" y1="${L.my(551)}" x2="524" y2="${L.my(551)}" stroke="#4f94e8" stroke-dasharray="3 4" stroke-width="1.2"/>
        <text x="530" y="${L.my(551) + 4}" font-size="11" fill="#3a79c9">襪口</text>
        <line x1="76" y1="${L.my(648)}" x2="524" y2="${L.my(648)}" stroke="#4f94e8" stroke-dasharray="3 4" stroke-width="1.2"/>
        <text x="530" y="${L.my(648) + 4}" font-size="11" fill="#3a79c9">腳踝</text>
        <line x1="76" y1="${L.my(696)}" x2="524" y2="${L.my(696)}" stroke="#4f94e8" stroke-dasharray="5 4" stroke-width="1.4"/>
        <text x="530" y="${L.my(696) + 4}" font-size="11.5" fill="#3a79c9" font-weight="700">地面</text>
        <polyline class="flow-anim" points="${L.pts([[270,430],[272,524],[275,648],[274,692]])}" fill="none" stroke="#3a79c9" stroke-width="2.4"/>
        <polyline class="flow-anim" points="${L.pts([[330,430],[328,524],[325,648],[326,692]])}" fill="none" stroke="#3a79c9" stroke-width="2.4"/>
        ${[[272,524],[328,524],[275,648],[325,648]].map(([x,y]) => `<circle cx="${L.mx(x)}" cy="${L.my(y)}" r="6" fill="#faf5ea" stroke="#3a79c9" stroke-width="2.4"/>`).join('')}
      `,
      struct: `
        <path d="M ${L.mx(248)} ${L.my(435)} L ${L.mx(257)} ${L.my(524)} L ${L.mx(265)} ${L.my(648)} M ${L.mx(292)} ${L.my(435)} L ${L.mx(288)} ${L.my(524)} L ${L.mx(285)} ${L.my(648)}" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <path d="M ${L.mx(308)} ${L.my(435)} L ${L.mx(312)} ${L.my(524)} L ${L.mx(315)} ${L.my(648)} M ${L.mx(352)} ${L.my(435)} L ${L.mx(343)} ${L.my(524)} L ${L.mx(335)} ${L.my(648)}" fill="none" stroke="#9b72d6" stroke-width="2"/>
        <ellipse cx="${L.mx(274)}" cy="${L.my(676)}" rx="${L.sc(18)}" ry="${L.sc(20)}" fill="none" stroke="#9b72d6" stroke-width="1.9"/>
        <ellipse cx="${L.mx(326)}" cy="${L.my(676)}" rx="${L.sc(18)}" ry="${L.sc(20)}" fill="none" stroke="#9b72d6" stroke-width="1.9"/>
      `,
      ink: `
        <path d="M ${L.mx(248)} ${L.my(448)} C ${L.mx(252)} ${L.my(486)}, ${L.mx(256)} ${L.my(512)}, ${L.mx(257)} ${L.my(528)} L ${L.mx(265)} ${L.my(648)} C ${L.mx(255)} ${L.my(664)}, ${L.mx(254)} ${L.my(694)}, ${L.mx(275)} ${L.my(696)} C ${L.mx(294)} ${L.my(696)}, ${L.mx(294)} ${L.my(664)}, ${L.mx(286)} ${L.my(648)} L ${L.mx(288)} ${L.my(528)} C ${L.mx(291)} ${L.my(504)}, ${L.mx(294)} ${L.my(476)}, ${L.mx(294)} ${L.my(452)}" fill="none" stroke="#1e1b22" stroke-width="2.3"/>
        <path d="M ${L.mx(306)} ${L.my(452)} C ${L.mx(306)} ${L.my(476)}, ${L.mx(309)} ${L.my(504)}, ${L.mx(312)} ${L.my(528)} L ${L.mx(314)} ${L.my(648)} C ${L.mx(306)} ${L.my(664)}, ${L.mx(306)} ${L.my(696)}, ${L.mx(325)} ${L.my(696)} C ${L.mx(346)} ${L.my(694)}, ${L.mx(345)} ${L.my(664)}, ${L.mx(335)} ${L.my(648)} L ${L.mx(343)} ${L.my(528)} C ${L.mx(344)} ${L.my(512)}, ${L.mx(348)} ${L.my(486)}, ${L.mx(352)} ${L.my(448)}" fill="none" stroke="#1e1b22" stroke-width="2.3"/>
        <path d="M ${L.mx(254)} ${L.my(551)} Q ${L.mx(272)} ${L.my(559)} ${L.mx(289)} ${L.my(551)} M ${L.mx(311)} ${L.my(551)} Q ${L.mx(328)} ${L.my(559)} ${L.mx(346)} ${L.my(551)}" fill="none" stroke="#1e1b22" stroke-width="2.1"/>
        <path d="M ${L.mx(259)} ${L.my(664)} Q ${L.mx(275)} ${L.my(655)} ${L.mx(290)} ${L.my(664)} M ${L.mx(310)} ${L.my(664)} Q ${L.mx(325)} ${L.my(655)} ${L.mx(341)} ${L.my(664)}" fill="none" stroke="#1e1b22" stroke-width="2"/>
      `,
      lineart: `<image href="assets/erin_part_legs_lineart.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
      hatch:   `<image href="assets/erin_part_legs.jpg" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/>`,
    },
  };

  window.ASSEMBLY_LESSONS = [asm_face, asm_torso, asm_arms, asm_skirt, asm_legs];
})();
