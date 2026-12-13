/* SketchCoach — 日系鋼筆畫「八二法則」核心學科（那關鍵的 20%） */
window.THEORY_CHAPTERS = [
  {
    id: 'th_8020',
    title: '1. 八二法則總覽：決定 80% 成品感的 20% 核心',
    tag: '必讀心法・起手式',
    sub: '為什麼練一百張還是怪？先抓準這 3 個最划算的核心支柱',
    mantras: [
      '先大後小：大輪廓對了，五官隨便畫都順眼；大比例歪了，眼睛畫再美也救不回。',
      '先方後圓：用直線與幾何方塊定角度，最後才修出柔順曲線。',
      '先暗後亮：鋼筆畫靠「留白」發光，亮面留得越乾淨，畫面越像插畫。',
    ],
    practice: [
      { label: '去練：直線與兩點連線', mode: 'drills', id: 'drill_lines' },
      { label: '去練：正面 A 字全身課', mode: 'lessons', id: 'anime_fullbody_simple' },
      { label: '去玩：3D Loomis 轉頭', mode: 'lab', id: 'lab_loomis' },
    ],
    body: `
      <div class="th-hero">
        <div class="th-kicker">PARETO PRINCIPLE FOR ANIME INK DRAWING</div>
        <h3>畫畫也有「八二法則」：不用背完整本解剖學，也能畫出好看的日系鋼筆插畫</h3>
        <p>多數新手卡關，是因為把 80% 的力氣花在「摳睫毛、畫每根頭髮、狂塗衣服紋理」，卻忽略了真正決定畫面 80% 觀感的那 <b>20% 底層結構</b>。只要先穩住下面三大支柱，你的畫就會瞬間脫離「塗鴉感」，進入「插畫感」。</p>
      </div>

      <div class="th-diagram">
        <svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="624" height="174" rx="12" fill="#f5ede0" stroke="#dfd2bc"/>
          <!-- 3 Pillars -->
          <rect x="26" y="30" width="182" height="130" rx="10" fill="#fffdf8" stroke="#4f94e8" stroke-width="1.8"/>
          <text x="117" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#2c63ad">① 大比例與剪影 (40%)</text>
          <text x="117" y="82" text-anchor="middle" font-size="11.5" fill="#443d38">頭身比、五官落點、重心線</text>
          <text x="117" y="102" text-anchor="middle" font-size="11.5" fill="#443d38">外輪廓塗黑也看得懂動作</text>
          <rect x="48" y="118" width="138" height="24" rx="12" fill="#e6f0fc"/>
          <text x="117" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#2c63ad">決定「像不像、歪不歪」</text>

          <rect x="229" y="30" width="182" height="130" rx="10" fill="#fffdf8" stroke="#9b72d6" stroke-width="1.8"/>
          <text x="320" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#6b45a8">② 線條筆壓與疏密 (30%)</text>
          <text x="320" y="82" text-anchor="middle" font-size="11.5" fill="#443d38">外粗內細、一筆畫長線</text>
          <text x="320" y="102" text-anchor="middle" font-size="11.5" fill="#443d38">眼睛細節密、大面積留空</text>
          <rect x="251" y="118" width="138" height="24" rx="12" fill="#f1eafc"/>
          <text x="320" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#6b45a8">決定「精不精緻、乾不乾淨」</text>

          <rect x="432" y="30" width="182" height="130" rx="10" fill="#fffdf8" stroke="#c9587e" stroke-width="1.8"/>
          <text x="523" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#a83b60">③ 二分光影與留白 (30%)</text>
          <text x="523" y="82" text-anchor="middle" font-size="11.5" fill="#443d38">70% 留白 / 20% 灰 / 10% 暗</text>
          <text x="523" y="102" text-anchor="middle" font-size="11.5" fill="#443d38">只排背光面＋閉塞暗角</text>
          <rect x="454" y="118" width="138" height="24" rx="12" fill="#fce8ef"/>
          <text x="523" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#a83b60">決定「立不立體、高不高級」</text>
        </svg>
      </div>

      <div class="th-grid">
        <div class="th-card">
          <h4>📌 每一張畫都照這個「三步驟順序」</h4>
          <ol>
            <li><b>前 20% 時間（定骨架與比例）</b>：用最輕的筆先定頭頂、下巴、肩膀、腰線、腳底。這一步歪了不要硬畫下去，直接重定點最快！</li>
            <li><b>中間 50% 時間（乾淨主線與剪影）</b>：只畫明確的大輪廓（頭髮大塊面、衣服外框、五官位置），先忽略小皺褶。</li>
            <li><b>最後 30% 時間（焦點細化＋排線）</b>：把最細緻的筆壓留在<b>眼睛、髮梢、下巴陰影、裙襬暗面</b>，其餘大膽留白。</li>
          </ol>
        </div>
        <div class="th-card">
          <h4>⏱ 每天 15 分鐘「最高效」紙筆課表</h4>
          <ul>
            <li><b>3 分鐘熱身</b>：畫 10 條長直線＋5 個流暢橢圓，喚醒手肘運筆。</li>
            <li><b>9 分鐘主題</b>：只專攻一個弱點（今天練頭像、明天練百褶裙或正面全身）。</li>
            <li><b>3 分鐘復盤</b>：打開手機自拍鏡像（或按右上角 <code>⇄ 鏡像</code>），只圈出「最想修正的 1 個點」，明天再改！</li>
          </ul>
        </div>
      </div>

      <div class="th-compare">
        <div class="th-bad">
          <h5>✗ 新手最容易掉進的坑（花 80% 力氣卻沒加分）</h5>
          <ul>
            <li>從左眼一路「掃描式」畫到衣服，完全沒先定頭與身體比例。</li>
            <li>一筆沒畫準就重複描 5、6 次變成「毛毛蟲蹭線」。</li>
            <li>怕畫面太空，把臉頰、額頭、亮部衣服全都排滿雜亂線條。</li>
          </ul>
        </div>
        <div class="th-good">
          <h5>✓ 像 Erin 這類日系鋼筆插畫的真正秘訣</h5>
          <ul>
            <li>動筆前先輕點「頭頂、下巴、肩寬、腳底」幾個錨點。</li>
            <li>外輪廓果斷一筆拉順，交界暗處稍微加重筆壓。</li>
            <li><b>70% 以上紙面保持乾淨留白</b>，視覺重心自然鎖死在眼睛與表情！</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    id: 'th_line',
    title: '2. 線條與筆壓美學：鋼筆畫的靈魂',
    tag: '控筆心法・線寬法則',
    sub: '消滅毛毛蟲蹭線、掌握「外粗內細、暗粗亮細、閉塞加重、斷線留氣」',
    mantras: [
      '先點兩點、空中預演兩次、一筆果斷拉過去！',
      '外輪廓粗、內部衣褶細；背光線重、受光線輕。',
      '兩條線交會的「T 字／Y 字夾角」補一點墨，立體感立刻翻倍（AO 閉塞）。',
    ],
    practice: [
      { label: '去練：直線與兩點連線', mode: 'drills', id: 'drill_lines' },
      { label: '去練：S／C 流暢動態線', mode: 'drills', id: 'drill_curves' },
      { label: '去練：波浪捲髮分組', mode: 'lessons', id: 'anime_hair' },
    ],
    body: `
      <div class="th-hero">
        <div class="th-kicker">LINE WEIGHT & PEN CONTROL</div>
        <h3>為什麼別人的線稿看起來「很貴」，自己的看起來「毛毛躁躁」？</h3>
        <p>鋼筆畫沒有橡皮擦與厚塗遮醜，<b>「線條品質」本身就是 80% 的質感來源</b>。只要改掉蹭線習慣，並讓線條有「粗細輕重」的節奏，哪怕只畫一個簡單圓臉都會瞬間變專業。</p>
      </div>

      <div class="th-diagram">
        <svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="624" height="179" rx="12" fill="#f5ede0" stroke="#dfd2bc"/>
          <!-- Left: Chicken Scratch vs Confident Stroke -->
          <text x="115" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#a83b60">✗ 毛毛蟲蹭線 vs ✓ 自信長線</text>
          <path d="M 32 72 L 54 68 M 48 74 L 74 66 M 68 73 L 96 68 M 90 74 L 122 67 M 116 74 L 148 68 M 142 73 L 178 70 M 172 72 L 198 69" stroke="#9e4358" stroke-width="1.8" stroke-linecap="round"/>
          <text x="115" y="94" text-anchor="middle" font-size="10.5" fill="#7a5e5a">只動手指慢慢磨 → 畫面髒亂沒自信</text>
          <path d="M 32 134 Q 115 112 198 134" fill="none" stroke="#1e1b22" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="32" cy="134" r="3" fill="#4f94e8"/><circle cx="198" cy="134" r="3" fill="#4f94e8"/>
          <text x="115" y="156" text-anchor="middle" font-size="10.5" fill="#2c63ad">先點起終點＋手肘帶動 → 一次拉順</text>

          <!-- Middle: Outer thick / Inner thin & AO -->
          <line x1="222" y1="24" x2="222" y2="170" stroke="#dfd2bc" stroke-dasharray="4 4"/>
          <text x="330" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2c63ad">外粗內細 ＋ 交界閉塞 (AO)</text>
          <path d="M 272 152 C 260 112, 274 64, 330 62 C 386 64, 400 112, 388 152" fill="none" stroke="#1e1b22" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 294 74 Q 312 104 304 142 M 332 66 Q 348 102 342 146" fill="none" stroke="#1e1b22" stroke-width="1.2" stroke-linecap="round"/>
          <!-- AO darkened wedges -->
          <polygon points="304,132 312,148 298,146" fill="#1e1b22"/>
          <polygon points="342,136 350,150 336,148" fill="#1e1b22"/>
          <text x="330" y="170" text-anchor="middle" font-size="10.5" fill="#443d38">外剪影粗、內部細節細、夾角補小黑三角</text>

          <!-- Right: Broken Line (Breath) -->
          <line x1="438" y1="24" x2="438" y2="170" stroke="#dfd2bc" stroke-dasharray="4 4"/>
          <text x="536" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6b45a8">日系「斷線留氣」心法</text>
          <path d="M 476 72 C 474 106, 492 134, 526 146" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M 548 145 C 578 134, 594 108, 594 74" fill="none" stroke="#1e1b22" stroke-width="2.1" stroke-linecap="round"/>
          <circle cx="537" cy="147" r="10" fill="none" stroke="#e07a9a" stroke-dasharray="3 2" stroke-width="1.4"/>
          <text x="536" y="108" text-anchor="middle" font-size="11" fill="#443d38">受光處故意</text>
          <text x="536" y="124" text-anchor="middle" font-size="11" fill="#443d38">留小缺口</text>
          <text x="536" y="170" text-anchor="middle" font-size="10.5" fill="#6b45a8">大腦自動補完 → 畫面輕盈通透</text>
        </svg>
      </div>

      <div class="th-grid">
        <div class="th-card">
          <h4>🖋 線條粗細的「四大黃金法則」</h4>
          <ol>
            <li><b>外粗內細</b>：角色與背景分離的「最外圍剪影」線條最穩重；裡面的衣褶、髮絲線、臉頰細節用極細線。</li>
            <li><b>暗粗亮細</b>：面向光源那一側線條輕到像快斷掉；背光側（下巴下緣、裙襬底、腋下）稍微壓重。</li>
            <li><b>近粗遠細</b>：越靠近鏡頭的手、前髮線條略粗；後腦勺、遠景建築線條變輕變細，立刻產生景深！</li>
            <li><b>AO 閉塞加重</b>：兩條線相交的夾角（例如頭髮貼近脖子、兩片百褶相疊、指縫根部）把交點輕微加粗，畫面會瞬間變立體。</li>
          </ol>
        </div>
        <div class="th-card">
          <h4>✋ 怎麼練出「一筆到底不抖」的線？</h4>
          <ul>
            <li><b>換關節發力</b>：畫短細節用手指、畫中長線用手腕、畫大外輪廓（頭髮大弧線、長腿）鎖住手腕改用<b>手肘與肩膀</b>帶動！</li>
            <li><b>旋轉畫紙</b>：手天生只擅長畫「由左下往右上」或「順時針微弧」——畫不順時<b>直接轉動你的筆記本</b>，不要硬扭手腕！</li>
            <li><b>空氣預演（Ghosting）</b>：筆尖懸空離紙 2mm 先空畫 2 次抓手感，第 3 次順勢落下，準確率直接翻倍。</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    id: 'th_value',
    title: '3. 二分光影與留白哲學（70 / 20 / 10 法則）',
    tag: '光影核心・鋼筆排線',
    sub: 'Erin 畫風「乾淨又高級」的終極秘密：大膽留白、明確二分、順結構排線',
    mantras: [
      '70% 紙白（亮部）＋ 20% 輕排線（灰面）＋ 10% 重壓（暗角與瞳孔）＝ 最耐看的鋼筆畫。',
      '動筆排線前，先在心裡畫出一條「明暗交界線」：亮面完全不碰，只排背光面！',
      '排線永遠保持同方向 45°、起落筆輕盈；交叉排線夾角 30°–45°，絕不畫 90° 鐵絲網。',
    ],
    practice: [
      { label: '去練：四階鋼筆排線', mode: 'drills', id: 'drill_hatch' },
      { label: '去練：球體五大明暗調', mode: 'drills', id: 'drill_sphere' },
      { label: '去觀察：Erin 3 階明暗塊', mode: 'reference', id: 'ref_fullbody_erin' },
    ],
    body: `
      <div class="th-hero">
        <div class="th-kicker">VALUE HIERARCHY & NEGATIVE WHITE SPACE</div>
        <h3>鋼筆畫不是鉛筆素描：真正讓畫面「會發光」的是你「沒畫的地方」</h3>
        <p>觀察 Erin 的鋼筆畫你會發現：她的臉頰、額頭、針織衫亮面、大腿受光面<b>幾乎都是 100% 乾淨的紙白</b>，只在「眼眶、下巴下方、袖口內側、百褶裙背光面」用整齊的斜排線壓出層次。這就是日系插畫最經典的 <b>70 / 20 / 10 黑白灰配比</b>。</p>
      </div>

      <div class="th-diagram">
        <svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="624" height="144" rx="12" fill="#f5ede0" stroke="#dfd2bc"/>
          <text x="320" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#2e2724">日系鋼筆插畫黃金黑白灰比例（70 / 20 / 10）</text>
          <!-- 70% White -->
          <rect x="28" y="48" width="408" height="48" rx="6" fill="#fffdf8" stroke="#cbbca4" stroke-width="1.5"/>
          <text x="232" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="#544940">70% 乾淨留白（臉部、受光頭髮、衣服亮面）</text>
          <!-- 20% Midtone Hatch -->
          <rect x="442" y="48" width="116" height="48" rx="6" fill="#dfd2c0" stroke="#9e8770" stroke-width="1.5"/>
          <text x="500" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#4f3b2c">20% 輕排線</text>
          <!-- 10% Dark Accent -->
          <rect x="564" y="48" width="48" height="48" rx="6" fill="#2a2328" stroke="#1a1518" stroke-width="1.5"/>
          <text x="588" y="77" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff8ee">10%</text>

          <text x="232" y="122" text-anchor="middle" font-size="11" fill="#6b5e54">保留透氣感與皮膚嫩白感，絕不亂塗</text>
          <text x="500" y="122" text-anchor="middle" font-size="11" fill="#6b5e54">裙子、陰影、投影</text>
          <text x="588" y="122" text-anchor="middle" font-size="11" fill="#6b5e54">睫毛・閉塞</text>
        </svg>
      </div>

      <div class="th-grid">
        <div class="th-card">
          <h4>🌗 「二分法」快速上手（不怕找不到陰影）</h4>
          <ol>
            <li>先設定一個固定光源（新手萬用：<b>左上方 45° 打光</b>）。</li>
            <li>只找「被上面物體蓋住的地方」畫投影：<b>瀏海蓋額頭、下巴蓋脖子、袖口蓋手臂、裙襬蓋大腿</b>——只要畫這 4 塊投影，人物馬上就立體了！</li>
            <li>善用本程式 <code>③ 實圖臨摹 → 3階明暗塊</code>，把任何參考圖一鍵壓縮成白／灰／黑三塊，直接照著抄它的暗面形狀！</li>
          </ol>
        </div>
        <div class="th-card">
          <h4>✏️ 鋼筆排線 4 條鐵律</h4>
          <ul>
            <li><b>同方向一致</b>：同一塊陰影（例如百褶裙）全部保持同一傾斜角，整齊就會顯高級。</li>
            <li><b>順著形狀微彎（Cross-contour）</b>：畫圓柱手臂或裙子時，排線微微跟著弧度走，體積感瞬間出來。</li>
            <li><b>兩頭輕、中間實</b>：下筆與收筆都快速提筆飛白，不要在排線末端留下小黑點或鉤子！</li>
            <li><b>只疊 30°–45° 交叉</b>：需要更深暗面時，第二層斜度只偏轉 30° 左右，千萬不要畫 90° 十字格（會像紗窗）。</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    id: 'th_face',
    title: '4. 日系萌系比例與五官心法',
    tag: '頭像靈魂・Erin 萌系公式',
    sub: '為什麼頭像會畫得老氣或詭異？掌握幼態比例、眼眶焦點與頭髮大絲帶',
    mantras: [
      '可愛公式：大額頭（佔頭高 1/2）＋ 低眼位 ＋ 極簡小鼻點 ＋ 圓潤微收下巴。',
      '整張臉 80% 的墨水都投資在「上睫毛與瞳孔」，鼻子與下眼線越簡化越可愛！',
      '畫頭髮永遠先分「前髮・側髮・後髮」3 大絲帶，最後才切小髮梢，絕不一根根畫！',
    ],
    practice: [
      { label: '去練：正面 Loomis 頭像', mode: 'lessons', id: 'anime_head_front' },
      { label: '去練：日系大眼與睫毛', mode: 'lessons', id: 'anime_eyes' },
      { label: '去練：3/4 側面與精靈耳', mode: 'lessons', id: 'anime_head_34' },
    ],
    body: `
      <div class="th-hero">
        <div class="th-kicker">ANIME PROPORTIONS & FACIAL FOCAL POINT</div>
        <h3>日系美少女好看的本質：不是寫實，而是「精準的簡化與誇張」</h3>
        <p>寫實頭像講究顴骨、鼻翼、人中與厚唇；但日系動漫鋼筆畫剛好相反——<b>「該省的一筆都不多畫，該重的一筆壓到底」</b>。把鼻子簡化成一個小點、嘴巴簡化成一條微笑弧線，所有的精緻度全部集中到<b>雙眼與頭髮絲帶</b>。</p>
      </div>

      <div class="th-grid">
        <div class="th-card">
          <h4>👀 眼睛決定 80% 靈魂（4 個細節）</h4>
          <ol>
            <li><b>上睫毛最厚最黑</b>：它是整張臉的視覺錨點，外側眼尾微微上揚或下垂決定性格（溫柔／元氣）。</li>
            <li><b>下眼線留白斷開</b>：千萬別把眼睛用黑線框成一整圈（會像熊貓或呆滯），下眼線只輕輕點外側 1/3 即可。</li>
            <li><b>瞳孔「上暗下亮」</b>：上半部受上眼皮投影最深，下半部透出柔和玫瑰棕漸層。</li>
            <li><b>一大一小雙高光</b>：大高光點在受光側上方（通常壓在瞳孔邊緣），對角補一顆小反光點，眼神立刻有水光感！</li>
          </ol>
        </div>
        <div class="th-card">
          <h4>💇‍♀️ 頭髮「三大塊面」口訣（不再畫成鋼絲球）</h4>
          <ol>
            <li><b>先戴安全帽</b>：頭髮是有厚度的！頭頂外輪廓一定要比光頭頭球<b>高出 10–15%</b>，不然頭會看起來扁掉。</li>
            <li><b>只分三區</b>：① 瀏海（從頭頂髮旋放射出來、中間長兩側順著太陽穴收）、② 鬢角側髮（遮住臉頰兩側修飾臉型）、③ 後髮（蓬鬆外擴的 S 型大捲）。</li>
            <li><b>天使環高光</b>：沿著頭球弧度留一條空白帶，上下用輕細髮絲排線夾住它，不用塗白就有光澤！</li>
          </ol>
        </div>
      </div>

      <div class="th-compare">
        <div class="th-bad">
          <h5>✗ 容易讓少女看起來「老氣／恐怖谷」的錯誤</h5>
          <ul>
            <li>把眼睛畫在頭球太上方（額頭太窄、臉下半部太長）。</li>
            <li>把鼻樑、鼻孔、上下嘴唇線全都用黑線描死。</li>
            <li>脖子畫得跟耳朵一樣寬（少女脖子約只有臉寬的 1/3 哦！）。</li>
          </ul>
        </div>
        <div class="th-good">
          <h5>✓ 立刻變溫柔萌系的調整小撇步</h5>
          <ul>
            <li>眉眼落在頭球水平中線<b>略偏下</b>，耳朵高度對齊眉眼之間。</li>
            <li>耳尖（尤其是精靈耳）與臉頰邊緣保持細膩收尖。</li>
            <li>腮紅只需在眼下兩側畫 4–5 條極輕微粉斜線，溫柔度直接拉滿！</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    id: 'th_body',
    title: '5. 人體動態與衣褶力學',
    tag: '全身結構・衣服不貼肉',
    sub: '重心鉛垂線、肩胯反向傾斜、衣服厚度包覆感，與「只從 3 個受力點長褶皺」',
    mantras: [
      '重心線從「鎖骨窩」垂直往下落到兩腳之間或支撐腳，人物才站得穩不會倒。',
      '衣服永遠畫在素體「外面」留出空隙，領口與袖口都要畫出環繞弧度（Wrap-around）。',
      '衣褶不是隨機裝飾！只從「肩膀懸掛、手肘彎曲、腰帶束口」這 3 個點長出放射褶皺。',
    ],
    practice: [
      { label: '去練：入門正面 A 字站姿', mode: 'lessons', id: 'anime_fullbody_simple' },
      { label: '去練：Erin 全身四步驟', mode: 'lessons', id: 'anime_fullbody' },
      { label: '去練：針織衫摺皺與排線', mode: 'lessons', id: 'anime_folds' },
    ],
    body: `
      <div class="th-hero">
        <div class="th-kicker">GESTURE, WEIGHT & CLOTHING FOLDS</div>
        <h3>從「火柴人」到「穿得好看的全身角色」，只差這三個觀念</h3>
        <p>初學畫全身最容易出現兩個問題：<b>站姿僵硬像木頭</b>，以及<b>衣服貼在皮膚上像人體彩繪</b>。記住下面這三個最實用的力學規律，就能用最少的線條畫出自然又蓬鬆的少女穿搭。</p>
      </div>

      <div class="th-grid">
        <div class="th-card">
          <h4>⚖️ 站姿自然不僵硬的 2 個秘密</h4>
          <ol>
            <li><b>先練正面 A 字，再練微側 3/4</b>：第 8 課的正面站姿幫你建立 5–5.5 頭身的記憶；熟了之後進到第 9 課，把身體微微轉 20°、重心移到單腳。</li>
            <li><b>肩線與骨盆「微微反向傾斜」</b>：當重量踩在右腳時，右側骨盆會微微抬高，為了保持平衡，右側肩膀會微微下沉——這一正一反的小角度（Contrapposto），就是少女站姿自然優雅的關鍵！</li>
          </ol>
        </div>
        <div class="th-card">
          <h4>👗 衣服「不貼肉」與「衣褶不亂畫」</h4>
          <ol>
            <li><b>先畫素體再穿衣</b>：永遠先用紫線／輕線畫出圓柱手臂與梯形軀幹，衣服輪廓畫在素體外面 3–8mm 處（寬鬆針織衫甚至更外擴）。</li>
            <li><b>環繞弧線（Wrap-around）</b>：領口、袖口、腰帶、膝上襪口都不是水平直線！順著身體圓柱微微彎成弧線，厚度感立刻出來。</li>
            <li><b>百褶裙秘訣</b>：腰部收窄、下襬像扇子放射展開；裙襬邊緣畫成微微起伏的波浪折線，再把凹進去的陰影面統一用 45° 排線壓暗。</li>
          </ol>
        </div>
      </div>
    `,
  },
  {
    id: 'th_debug',
    title: '6. 抓型除錯與高效臨摹法',
    tag: '進步加速器・高手習慣',
    sub: '為什麼自己看不出畫歪？善用鏡像翻轉、負空間觀察與「有效臨摹 4 步驟」',
    mantras: [
      '大腦會自動幫你把畫歪的臉「腦補扶正」——每 3 分鐘鏡像翻轉一次，問題瞬間原形畢露！',
      '抓不準姿勢時，不要看物體本身，改看「手臂與身體夾出來的白色空白形狀（負空間）」。',
      '臨摹不是當影印機：看一眼 → 蓋住憑結構畫 → 疊圖抓誤差 → 紅筆只改最痛的那 1 點！',
    ],
    practice: [
      { label: '去臨摹：正面 A 字 Erin', mode: 'reference', id: 'ref_apose_erin' },
      { label: '去臨摹：Erin 深夜巷弄', mode: 'reference', id: 'ref_erin_alley' },
      { label: '去玩：互動透視實驗室', mode: 'lab', id: 'lab_persp' },
    ],
    body: `
      <div class="th-hero">
        <div class="th-kicker">OBSERVATION, DEBUGGING & DELIBERATE PRACTICE</div>
        <h3>同樣臨摹 10 張圖，為什麼有人突飛猛進、有人原地踏步？</h3>
        <p>差別在於你有沒有做<b>「主動觀察」與「誤差回饋」</b>。只盯著原圖一小塊慢慢照抄，大腦學到的只是搬運像素；用對以下三個方法，每畫一張都能真正把結構裝進自己腦子裡。</p>
      </div>

      <div class="th-diagram">
        <svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="624" height="149" rx="12" fill="#f5ede0" stroke="#dfd2bc"/>
          <text x="160" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2c63ad">負空間觀察法（看空白形狀！）</text>
          <!-- Simple torso + arms showing highlighted negative space triangles -->
          <polygon points="120,66 135,66 135,126 102,126" fill="#fce0ea" stroke="#e07a9a" stroke-dasharray="3 2" stroke-width="1.3"/>
          <polygon points="200,66 185,66 185,126 218,126" fill="#fce0ea" stroke="#e07a9a" stroke-dasharray="3 2" stroke-width="1.3"/>
          <path d="M 135 56 L 185 56 L 182 128 L 138 128 Z" fill="none" stroke="#1e1b22" stroke-width="2"/>
          <path d="M 135 58 L 100 132 M 185 58 L 220 132" fill="none" stroke="#1e1b22" stroke-width="2.2" stroke-linecap="round"/>
          <text x="160" y="146" text-anchor="middle" font-size="10.5" fill="#a83b60">核對粉紅色「空白三角形」的寬窄，比例瞬間對準！</text>

          <line x1="320" y1="24" x2="320" y2="144" stroke="#dfd2bc" stroke-dasharray="4 4"/>
          <text x="480" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6b45a8">有效臨摹 4 步驟循環</text>
          ${[
            [348, '①', '抓大框比例'],
            [416, '②', '拆骨架起型'],
            [484, '③', '鏡像找誤差'],
            [552, '④', '重畫修 1 點'],
          ].map(([x, n, t], i) => `
            <rect x="${x}" y="54" width="58" height="62" rx="9" fill="#fffdf8" stroke="#9b72d6" stroke-width="1.5"/>
            <text x="${x + 29}" y="78" text-anchor="middle" font-size="15" font-weight="700" fill="#6b45a8">${n}</text>
            <text x="${x + 29}" y="102" text-anchor="middle" font-size="10" fill="#3a333c">${t}</text>
            ${i < 3 ? `<text x="${x + 63}" y="89" text-anchor="middle" font-size="13" fill="#9b72d6">→</text>` : ''}
          `).join('')}
          <text x="480" y="146" text-anchor="middle" font-size="10.5" fill="#443d38">每次只修正 1 個最大誤差，畫 5 張就明顯蛻變</text>
        </svg>
      </div>

      <div class="th-grid">
        <div class="th-card">
          <h4>🪞 3 個零成本抓歪神技</h4>
          <ol>
            <li><b>鏡像翻轉</b>：紙上畫完草稿，拿手機自拍鏡頭照一下（或把紙翻面舉起來對燈看），左右臉不對稱、頭身歪斜會一秒現形！</li>
            <li><b>鉛垂線對齊法</b>：用筆桿當直尺垂直比對——「她的耳垂正下方對到哪裡？手腕跟骨盆哪裡齊平？腳尖有沒有在頭頂正下方？」</li>
            <li><b>退後 50 公分瞇眼看</b>：瞇起眼睛看整張紙，細節消失後，你只會看到黑白灰塊與大剪影，馬上就知道哪裡太暗或太空。</li>
          </ol>
        </div>
        <div class="th-card">
          <h4>🧭 給初學者的防挫折心態</h4>
          <ul>
            <li><b>畫醜是正常的「眼高手低期」</b>：當你覺得自己畫得很怪時，其實代表你的<b>審美眼光已經升級了</b>，只是手還沒跟上！</li>
            <li><b>畫錯別撕紙</b>：在紙邊直接寫一行「下次眼睛再往下一點」，翻頁繼續畫，一個月後回頭翻本子會超有成就感。</li>
            <li><b>善用本工具的順序</b>：先用 <code>⑤ 畫風心法</code> 看懂觀念 → <code>④ 互動教具</code> 轉懂立體 → <code>② 結構拆解</code> 跟著疊圖畫 → <code>③ 實圖臨摹</code> 獨立完成！</li>
          </ul>
        </div>
      </div>
    `,
  },
];
