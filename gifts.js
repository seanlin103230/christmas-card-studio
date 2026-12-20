/**
 * Geometric Christmas Gift Catalog & Name+Interest Matching Engine
 * Style: Minimalist Bauhaus / Japanese Graphic Design — hairlines, circles, tilted ellipses, soft gradients.
 */

window.ChristmasGifts = (function () {
  const DEFAULT_PALETTE = {
    red: '#D83226',
    redDeep: '#B92419',
    green: '#2C7B38',
    greenDeep: '#1E6129',
    peach: '#EF9A6E',
    peachSoft: '#F6C7AE',
    ink: '#262626',
    muted: '#767676',
    paper: '#FFFFFF',
  };

  /**
   * Deterministic hash from string so Name + Interest yields consistent yet personalized picks
   */
  function hashString(str) {
    let h = 2166136261;
    const clean = (str || '').trim().toLowerCase();
    for (let i = 0; i < clean.length; i++) {
      h ^= clean.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  /**
   * Derive a subtle personality cadence from the recipient's name
   */
  function getNameAura(name) {
    const auras = [
      { label: '溫潤俐落', trait: '細膩而明朗的節奏', tone: '願這份幾何心意，為你的日常添上一抹剛剛好的冬日暖光。' },
      { label: '自由舒展', trait: '自在不拘的靈感氣質', tone: '願每個靜謐的冬夜，都有靈感與微光輕輕落在你身旁。' },
      { label: '澄澈專注', trait: '純粹而篤定的品味', tone: '把繁複留給過去的一年，只留下最單純美好的幾何瞬間。' },
      { label: '明亮輕快', trait: '溫暖又帶點俏皮的氣息', tone: '願新的季節像這張卡片的弧線一樣，輕盈展開更多驚喜。' },
    ];
    const cleanName = (name || '朋友').trim();
    return auras[hashString(cleanName) % auras.length];
  }

  /**
   * 20 Bespoke Minimalist Geometric Gift Definitions
   * Each `renderSvg(p, id)` outputs clean SVG markup inside a 160x160 coordinate system.
   */
  const GIFTS = [
    {
      id: 'analog-camera',
      name: '幾何底片相機',
      en: 'Analog Camera',
      category: '攝影',
      keywords: ['攝影', '拍照', '相機', '底片', '街拍', '鏡頭', '紀錄', 'photo', 'camera', 'film'],
      reasonTemplate: (name, interest) =>
        `為熱愛「${interest}」的 ${name} 挑選幾何底片相機，用俐落框線收錄每個值得珍藏的冬日光影。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，在這個冬天用這台幾何底片相機，定格所有溫暖、清澈與不期而遇的好風景。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-cam-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.peach}" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="${p.paper}" stop-opacity="0.95"/>
          </linearGradient>
          <linearGradient id="${id}-cam-lens" x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="65%" stop-color="${p.green}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Decorative diagonal hairlines -->
        <line x1="16" y1="36" x2="36" y2="56" stroke="${p.ink}" stroke-width="1.15" opacity="0.65"/>
        <line x1="126" y1="112" x2="144" y2="130" stroke="${p.ink}" stroke-width="1.15" opacity="0.65"/>
        <!-- Viewfinder prism -->
        <path d="M52 50 L62 36 L98 36 L108 50 Z" fill="none" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Shutter button red pill -->
        <ellipse cx="116" cy="44" rx="10" ry="4.2" fill="${p.red}"/>
        <!-- Main body -->
        <rect x="26" y="50" width="108" height="68" rx="7" fill="url(#${id}-cam-body)" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Accent horizontal line -->
        <line x1="26" y1="64" x2="134" y2="64" stroke="${p.ink}" stroke-width="0.95" opacity="0.45"/>
        <!-- Offset outer lens hairline ring -->
        <circle cx="83" cy="87" r="24" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Main gradient lens -->
        <circle cx="80" cy="84" r="23" fill="url(#${id}-cam-lens)"/>
        <!-- Inner aperture rings -->
        <circle cx="80" cy="84" r="12" fill="none" stroke="${p.paper}" stroke-width="1.2"/>
        <circle cx="80" cy="84" r="4.5" fill="${p.red}"/>
        <!-- Viewfinder dot -->
        <circle cx="43" cy="76" r="4.5" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
      `,
    },
    {
      id: 'pour-over-kettle',
      name: '手沖幾何咖啡壺',
      en: 'Pour-Over Carafe',
      category: '咖啡',
      keywords: ['咖啡', '手沖', '拿鐵', '美式', '下午茶', '茶', '咖啡廳', '品茶', 'coffee', 'cafe', 'tea'],
      reasonTemplate: (name, interest) =>
        `送給喜歡「${interest}」的 ${name} 一只手沖幾何壺，讓溫熱的弧線與香氣陪你度過悠閒的聖誕午後。`,
      messageTemplate: (name, interest) =>
        `願這只幾何手沖壺，陪伴喜愛${interest}的你，在寒冷冬日裡慢沖出一杯溫度剛好的日常幸福。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-cof-liq" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="55%" stop-color="${p.peach}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-cof-drip" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Steam geometric arcs -->
        <path d="M68 32 Q62 22 68 14" fill="none" stroke="${p.ink}" stroke-width="1.15" stroke-linecap="round"/>
        <path d="M82 28 Q88 18 82 10" fill="none" stroke="${p.red}" stroke-width="1.15" stroke-linecap="round"/>
        <!-- V60 geometric dripper cone -->
        <polygon points="48,38 112,38 86,70 74,70" fill="url(#${id}-cof-drip)"/>
        <polygon points="50,41 114,41 88,73 76,73" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Carafe glass body -->
        <path d="M64 72 L96 72 L112 126 Q113 132 106 132 L54 132 Q47 132 48 126 Z" fill="none" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Coffee liquid tilted ellipse inside -->
        <path d="M55 104 L105 104 L110 124 Q111 129 105 129 L55 129 Q49 129 50 124 Z" fill="url(#${id}-cof-liq)" opacity="0.92"/>
        <ellipse cx="80" cy="104" rx="25" ry="5.5" fill="${p.red}" opacity="0.88"/>
        <!-- Handle ring -->
        <path d="M101 82 C126 82 128 114 108 118" fill="none" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Minimalist base line -->
        <line x1="34" y1="138" x2="126" y2="138" stroke="${p.ink}" stroke-width="1.1" opacity="0.7"/>
      `,
    },
    {
      id: 'vinyl-record',
      name: '幾何黑膠唱片',
      en: 'Minimalist Vinyl',
      category: '音樂',
      keywords: ['音樂', '聽歌', '黑膠', '爵士', '樂團', '唱歌', '鋼琴', '吉他', '聽音樂', 'music', 'vinyl', 'jazz', 'guitar', 'piano'],
      reasonTemplate: (name, interest) =>
        `專為沉醉於「${interest}」的 ${name} 挑一張幾何黑膠，讓圓弧轉動出屬於今年冬天的專屬配樂。`,
      messageTemplate: (name, interest) =>
        `願喜愛${interest}的你，這個聖誕被溫柔的旋律包圍，每一圈光陰都轉出清脆悅耳的好節奏。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-vin-disc" x1="10%" y1="0%" x2="95%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="58%" stop-color="${p.green}" stop-opacity="0.78"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-vin-sleeve" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.peach}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Square sleeve behind -->
        <rect x="20" y="34" width="76" height="92" fill="url(#${id}-vin-sleeve)" stroke="${p.ink}" stroke-width="1.25"/>
        <line x1="32" y1="48" x2="54" y2="48" stroke="${p.ink}" stroke-width="1.15"/>
        <line x1="32" y1="56" x2="46" y2="56" stroke="${p.ink}" stroke-width="1.15" opacity="0.55"/>
        <!-- Vinyl disc peeking out right -->
        <circle cx="94" cy="80" r="44" fill="url(#${id}-vin-disc)"/>
        <circle cx="97" cy="82" r="44" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Grooves -->
        <circle cx="94" cy="80" r="32" fill="none" stroke="${p.paper}" stroke-width="0.9" opacity="0.75"/>
        <circle cx="94" cy="80" r="23" fill="none" stroke="${p.paper}" stroke-width="0.9" opacity="0.55"/>
        <!-- Red center label -->
        <circle cx="94" cy="80" r="14" fill="${p.red}"/>
        <circle cx="94" cy="80" r="3.5" fill="${p.paper}"/>
        <!-- Geometric tonearm -->
        <circle cx="136" cy="36" r="5" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <line x1="133" y1="40" x2="112" y2="96" stroke="${p.ink}" stroke-width="1.4"/>
        <rect x="108" y="94" width="7" height="11" transform="rotate(20 111 99)" fill="${p.ink}"/>
      `,
    },
    {
      id: 'minimal-headphones',
      name: '極簡線條耳機',
      en: 'Studio Headphones',
      category: '音樂',
      keywords: ['音樂', '聽音樂', '耳機', 'podcast', '廣播', '編曲', '音響', '電音', '聽歌', 'audio', 'headphones'],
      reasonTemplate: (name, interest) =>
        `送給重視「${interest}」的 ${name} 一副極簡線條耳機，把世界調成你最自在的頻率。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，戴上這份幾何靜謐，聽見冬夜裡最動人的故事與心底的回響。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-hp-l" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="100%" stop-color="${p.peachSoft}"/>
          </linearGradient>
          <linearGradient id="${id}-hp-r" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Headband double hairline arcs -->
        <path d="M36 92 A44 48 0 0 1 124 92" fill="none" stroke="${p.ink}" stroke-width="1.5"/>
        <path d="M43 92 A37 41 0 0 1 117 92" fill="none" stroke="${p.ink}" stroke-width="1" opacity="0.55"/>
        <!-- Left earcup tilted ellipse -->
        <ellipse cx="38" cy="104" rx="14" ry="24" transform="rotate(-8 38 104)" fill="url(#${id}-hp-l)"/>
        <ellipse cx="41" cy="105" rx="14" ry="24" transform="rotate(-8 41 105)" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Right earcup tilted ellipse -->
        <ellipse cx="122" cy="104" rx="14" ry="24" transform="rotate(8 122 104)" fill="url(#${id}-hp-r)"/>
        <ellipse cx="119" cy="105" rx="14" ry="24" transform="rotate(8 119 105)" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Sound wave arcs in center -->
        <path d="M68 96 Q80 86 92 96" fill="none" stroke="${p.red}" stroke-width="1.2"/>
        <path d="M73 106 Q80 100 87 106" fill="none" stroke="${p.green}" stroke-width="1.2"/>
        <circle cx="80" cy="115" r="2.5" fill="${p.ink}"/>
      `,
    },
    {
      id: 'hardcover-book',
      name: '精裝書與幾何書籤',
      en: 'Hardcover & Ribbon',
      category: '閱讀',
      keywords: ['閱讀', '看書', '書', '小說', '詩', '寫作', '文學', '書店', '散文', '哲學', '學習', 'reading', 'book', 'writing'],
      reasonTemplate: (name, interest) =>
        `獻給喜歡「${interest}」的 ${name} 一冊幾何精裝書與書籤，陪你翻閱新年的第一頁靈感。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，在字裡行間遇見溫柔的共鳴，讓每個冬季夜晚都安靜而豐盈。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-bk-cov" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="70%" stop-color="${p.green}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-bk-rib" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="100%" stop-color="${p.peach}"/>
          </linearGradient>
        </defs>
        <!-- Back page block -->
        <rect x="46" y="34" width="76" height="96" rx="2" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Front tilted geometric cover -->
        <rect x="34" y="26" width="76" height="98" rx="2" fill="url(#${id}-bk-cov)"/>
        <rect x="38" y="30" width="76" height="98" rx="2" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Spine vertical hairline -->
        <line x1="48" y1="26" x2="48" y2="124" stroke="${p.paper}" stroke-width="1.2" opacity="0.85"/>
        <!-- Geometric cover motif -->
        <circle cx="76" cy="64" r="14" fill="none" stroke="${p.paper}" stroke-width="1.2"/>
        <ellipse cx="76" cy="84" rx="18" ry="6" transform="rotate(-12 76 84)" fill="${p.red}"/>
        <!-- Bookmark ribbon extending out -->
        <polygon points="88,118 100,118 100,146 94,139 88,146" fill="url(#${id}-bk-rib)"/>
        <line x1="126" y1="42" x2="138" y2="54" stroke="${p.ink}" stroke-width="1.15" opacity="0.6"/>
      `,
    },
    {
      id: 'a-frame-tent',
      name: '山林幾何帳篷',
      en: 'A-Frame Tent',
      category: '露營',
      keywords: ['露營', '登山', '爬山', '山', '健行', '戶外', '野餐', '自然', '森林', '營火', 'camping', 'hiking', 'mountain', 'outdoor'],
      reasonTemplate: (name, interest) =>
        `送給嚮往「${interest}」的 ${name} 一座山林幾何帳篷，把整片星光與松林折進賀卡裡。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，隨時保有出發的勇氣，在山野微風與暖陽之間遇見最遼闊的自己。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-tnt-g" x1="0%" y1="100%" x2="85%" y2="0%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="70%" stop-color="${p.green}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-tnt-sun" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="100%" stop-color="${p.peachSoft}"/>
          </linearGradient>
        </defs>
        <!-- Sun / moon circle -->
        <circle cx="114" cy="40" r="15" fill="url(#${id}-tnt-sun)"/>
        <circle cx="117" cy="42" r="15" fill="none" stroke="${p.ink}" stroke-width="1.1"/>
        <!-- Distant mountain wireframe -->
        <polyline points="16,118 46,66 76,118" fill="none" stroke="${p.ink}" stroke-width="1.1" opacity="0.45"/>
        <!-- Main A-frame tent -->
        <polygon points="82,42 30,122 134,122" fill="url(#${id}-tnt-g)"/>
        <polygon points="85,45 34,124 136,124" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Inner glowing doorway triangle -->
        <polygon points="82,76 64,122 100,122" fill="${p.paper}"/>
        <polygon points="82,82 70,122 94,122" fill="${p.peach}" opacity="0.55"/>
        <!-- Tent pole extension -->
        <line x1="82" y1="30" x2="82" y2="122" stroke="${p.ink}" stroke-width="1.15"/>
        <!-- Ground hairline & tilted ellipse meadow -->
        <line x1="18" y1="128" x2="142" y2="128" stroke="${p.ink}" stroke-width="1.2"/>
        <ellipse cx="44" cy="134" rx="22" ry="4" fill="${p.red}" opacity="0.75"/>
      `,
    },
    {
      id: 'brass-compass',
      name: '幾何旅人指南針',
      en: 'Traveler Compass',
      category: '旅行',
      keywords: ['旅行', '旅遊', '出國', '環島', '探索', '探險', '背包', '飛機', '海邊', '散步', '開車', '兜風', 'travel', 'trip', 'flight', 'explore'],
      reasonTemplate: (name, interest) =>
        `送給熱愛「${interest}」的 ${name} 一只幾何指南針，指引下一段充滿驚喜與自由的旅程。`,
      messageTemplate: (name, interest) =>
        `願喜愛${interest}的你，新的一年步履輕快，無論指向哪個座標，都有好天氣與溫柔的人相伴。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-cmp-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.peach}" stop-opacity="0.82"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-cmp-g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Top ring -->
        <circle cx="80" cy="24" r="8" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Outer circle with gradient & offset hairline -->
        <circle cx="80" cy="84" r="46" fill="url(#${id}-cmp-bg)"/>
        <circle cx="83" cy="86" r="46" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Inner latitude ellipse -->
        <ellipse cx="80" cy="84" rx="44" ry="15" transform="rotate(-18 80 84)" fill="none" stroke="${p.ink}" stroke-width="1" opacity="0.5"/>
        <!-- Cardinal tick marks -->
        <line x1="80" y1="44" x2="80" y2="52" stroke="${p.ink}" stroke-width="1.3"/>
        <line x1="80" y1="116" x2="80" y2="124" stroke="${p.ink}" stroke-width="1.3"/>
        <line x1="40" y1="84" x2="48" y2="84" stroke="${p.ink}" stroke-width="1.3"/>
        <line x1="112" y1="84" x2="120" y2="84" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Diamond needle tilted NE -->
        <g transform="rotate(34 80 84)">
          <polygon points="80,46 89,84 71,84" fill="${p.red}"/>
          <polygon points="80,122 89,84 71,84" fill="url(#${id}-cmp-g)" stroke="${p.ink}" stroke-width="1.1"/>
        </g>
        <circle cx="80" cy="84" r="4.2" fill="${p.paper}" stroke="${p.ink}" stroke-width="1.3"/>
      `,
    },
    {
      id: 'strawberry-cake',
      name: '幾何草莓蛋糕',
      en: 'Geometric Shortcake',
      category: '烘焙',
      keywords: ['烘焙', '甜點', '蛋糕', '麵包', '餅乾', '料理', '烹飪', '下廚', '美食', '吃', '拉麵', '抹茶', 'baking', 'cake', 'dessert', 'cook', 'food'],
      reasonTemplate: (name, interest) =>
        `為喜愛「${interest}」的 ${name} 端上一塊幾何草莓蛋糕，用最輕盈的紅白層次慶祝聖誕節。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，把生活過成一道色香味俱全的甜點，每天都有剛出爐般的微甜好心情。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-ck-layer" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.peach}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-ck-jam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="75%" stop-color="${p.red}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Plate ellipse -->
        <ellipse cx="80" cy="124" rx="56" ry="12" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Cake slice isometric geometric wedge -->
        <polygon points="36,72 122,58 122,116 36,116" fill="url(#${id}-ck-layer)" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Cream top plane -->
        <polygon points="36,72 80,46 122,58 80,72" fill="${p.paper}" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Jam layer stripe -->
        <polygon points="36,90 122,82 122,94 36,100" fill="url(#${id}-ck-jam)"/>
        <!-- Geometric strawberry on top -->
        <circle cx="80" cy="46" r="13" fill="${p.red}"/>
        <circle cx="83" cy="48" r="13" fill="none" stroke="${p.ink}" stroke-width="1.15"/>
        <!-- Minimalist green leaf ellipses -->
        <ellipse cx="72" cy="33" rx="9" ry="3.5" transform="rotate(-24 72 33)" fill="${p.green}"/>
        <ellipse cx="88" cy="34" rx="8" ry="3.2" transform="rotate(20 88 34)" fill="${p.green}"/>
        <!-- Minimal fork hairline -->
        <line x1="22" y1="138" x2="136" y2="138" stroke="${p.ink}" stroke-width="1" opacity="0.5"/>
      `,
    },
    {
      id: 'bauhaus-palette',
      name: '包浩斯幾何色盤',
      en: 'Bauhaus Sculpture',
      category: '設計',
      keywords: ['設計', '繪畫', '畫畫', '插畫', '藝術', '美術', '建築', '平面', '攝影設計', '視覺', '排版', '展覽', 'design', 'art', 'draw', 'paint', 'ui', 'ux'],
      reasonTemplate: (name, interest) =>
        `送給擁有「${interest}」眼光的 ${name} 一組包浩斯幾何色盤，致敬你對比例、線條與留白的敏銳直覺。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，新的一年靈感源源不絕，每一筆構圖都自在優雅、恰如其分。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-art-g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-art-r" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="100%" stop-color="${p.peachSoft}"/>
          </linearGradient>
        </defs>
        <!-- Sculptural overlapping primary geometry -->
        <rect x="28" y="42" width="60" height="82" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <circle cx="96" cy="64" r="32" fill="url(#${id}-art-r)"/>
        <polygon points="34,124 84,48 128,124" fill="url(#${id}-art-g)" opacity="0.88"/>
        <polygon points="39,126 88,52 132,126" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Floating tilted accent ellipse -->
        <ellipse cx="64" cy="54" rx="22" ry="7.5" transform="rotate(-18 64 54)" fill="${p.red}"/>
        <!-- Ruler hairlines -->
        <line x1="20" y1="136" x2="140" y2="136" stroke="${p.ink}" stroke-width="1.2"/>
        <circle cx="48" cy="92" r="5" fill="${p.paper}" stroke="${p.ink}" stroke-width="1.2"/>
      `,
    },
    {
      id: 'minimal-bicycle',
      name: '極簡線條單車',
      en: 'Geometric Bicycle',
      category: '運動',
      keywords: ['單車', '腳踏車', '騎車', '運動', '跑步', '慢跑', '馬拉松', '健身', '重訓', '瑜珈', '游泳', '羽球', '網球', '籃球', '棒球', '足球', '衝浪', 'bike', 'cycling', 'run', 'sport', 'fitness', 'yoga'],
      reasonTemplate: (name, interest) =>
        `送給充滿活力的「${interest}」愛好者 ${name} 一台極簡幾何單車，願你乘著清冽冬風一路暢行。`,
      messageTemplate: (name, interest) =>
        `願享受${interest}的你，永遠保有輕盈的步伐與強壯的心跳，奔向每一個值得期待的終點線。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-bk-w1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-bk-w2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.red}" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Speed lines -->
        <line x1="20" y1="48" x2="48" y2="48" stroke="${p.ink}" stroke-width="1.1" opacity="0.55"/>
        <line x1="14" y1="58" x2="36" y2="58" stroke="${p.red}" stroke-width="1.1" opacity="0.7"/>
        <!-- Rear wheel -->
        <circle cx="42" cy="102" r="24" fill="url(#${id}-bk-w1)"/>
        <circle cx="44" cy="103" r="24" fill="none" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Front wheel -->
        <circle cx="118" cy="102" r="24" fill="url(#${id}-bk-w2)"/>
        <circle cx="120" cy="103" r="24" fill="none" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Minimalist diamond frame -->
        <polyline points="42,102 74,102 104,64 62,64 42,102" fill="none" stroke="${p.ink}" stroke-width="1.5" stroke-linejoin="round"/>
        <line x1="62" y1="64" x2="74" y2="102" stroke="${p.ink}" stroke-width="1.4"/>
        <!-- Fork & handlebar -->
        <line x1="118" y1="102" x2="100" y2="50" stroke="${p.ink}" stroke-width="1.5"/>
        <path d="M100 50 L114 50 Q120 50 118 58" fill="none" stroke="${p.ink}" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Saddle -->
        <line x1="56" y1="54" x2="62" y2="64" stroke="${p.ink}" stroke-width="1.4"/>
        <ellipse cx="56" cy="53" rx="9" ry="2.8" fill="${p.red}"/>
        <!-- Ground line -->
        <line x1="16" y1="130" x2="144" y2="130" stroke="${p.ink}" stroke-width="1.1" opacity="0.65"/>
      `,
    },
    {
      id: 'film-projector',
      name: '復古幾何放映機',
      en: 'Cinema Projector',
      category: '電影',
      keywords: ['電影', '看電影', '追劇', '影集', '動畫', '動漫', '紀錄片', '戲劇', '舞台劇', '影展', 'netflix', 'movie', 'film', 'cinema', 'anime'],
      reasonTemplate: (name, interest) =>
        `為喜歡「${interest}」的 ${name} 送上幾何放映機，將今年最閃耀的片刻投映成溫柔的冬日銀幕。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，新的一年就像一部好電影，節奏迷人、光影動人，處處藏著暖心彩蛋。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-prj-beam" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${p.peach}" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${p.paper}" stop-opacity="0.08"/>
          </linearGradient>
          <linearGradient id="${id}-prj-r1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Light projection cone -->
        <polygon points="104,84 152,54 152,124 104,98" fill="url(#${id}-prj-beam)"/>
        <!-- Twin film reels -->
        <circle cx="48" cy="52" r="20" fill="url(#${id}-prj-r1)"/>
        <circle cx="50" cy="54" r="20" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <circle cx="48" cy="52" r="5" fill="${p.paper}"/>
        <circle cx="88" cy="56" r="15" fill="${p.red}" opacity="0.9"/>
        <circle cx="90" cy="58" r="15" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <circle cx="88" cy="56" r="4" fill="${p.paper}"/>
        <!-- Projector body -->
        <rect x="34" y="74" width="62" height="38" rx="4" fill="${p.paper}" stroke="${p.ink}" stroke-width="1.35"/>
        <polygon points="96,82 108,76 108,104 96,98" fill="${p.green}" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Minimalist tripod legs -->
        <line x1="54" y1="112" x2="40" y2="138" stroke="${p.ink}" stroke-width="1.3"/>
        <line x1="76" y1="112" x2="90" y2="138" stroke="${p.ink}" stroke-width="1.3"/>
        <line x1="65" y1="112" x2="65" y2="134" stroke="${p.ink}" stroke-width="1.1" opacity="0.6"/>
      `,
    },
    {
      id: 'geometric-monstera',
      name: '幾何觀葉植栽',
      en: 'Botanical Pot',
      category: '園藝',
      keywords: ['植物', '園藝', '種花', '花藝', '插花', '植栽', '多肉', '鹿角蕨', '花', '綠植', 'plant', 'garden', 'flower', 'botanical'],
      reasonTemplate: (name, interest) =>
        `送給細心照料「${interest}」的 ${name} 一盆幾何觀葉植栽，讓常綠的葉弧為空間注入靜謐生機。`,
      messageTemplate: (name, interest) =>
        `願喜愛${interest}的你，如同向陽舒展的新葉，在每一個季節裡都被溫柔滋養、自在生長。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-pl-pot" x1="0%" y1="0%" x2="100%" y2="90%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="65%" stop-color="${p.peach}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-pl-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Overlapping tilted botanical ellipses (echoing the card's signature motif!) -->
        <ellipse cx="62" cy="52" rx="28" ry="12" transform="rotate(-32 62 52)" fill="${p.green}"/>
        <ellipse cx="102" cy="48" rx="26" ry="11" transform="rotate(28 102 48)" fill="url(#${id}-pl-leaf)"/>
        <ellipse cx="105" cy="50" rx="26" ry="11" transform="rotate(28 105 50)" fill="none" stroke="${p.ink}" stroke-width="1.15"/>
        <ellipse cx="82" cy="34" rx="18" ry="9" transform="rotate(-8 82 34)" fill="none" stroke="${p.red}" stroke-width="1.2"/>
        <!-- Stems -->
        <path d="M80 90 Q74 68 64 54" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <path d="M80 90 Q88 68 100 50" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <line x1="80" y1="90" x2="82" y2="38" stroke="${p.ink}" stroke-width="1.15"/>
        <!-- Geometric tapered pot -->
        <polygon points="52,90 108,90 98,134 62,134" fill="url(#${id}-pl-pot)"/>
        <polygon points="55,92 111,92 101,136 65,136" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <line x1="46" y1="90" x2="114" y2="90" stroke="${p.ink}" stroke-width="1.4"/>
      `,
    },
    {
      id: 'geometric-cat',
      name: '幾何小貓雕塑',
      en: 'Geometric Cat',
      category: '寵物',
      keywords: ['貓', '貓咪', '吸貓', '撸貓', '狗', '狗狗', '柴犬', '寵物', '動物', '毛孩', '兔', 'cat', 'dog', 'pet', 'animal'],
      reasonTemplate: (name, interest) =>
        `送給喜歡「${interest}」的 ${name} 一隻幾何小貓擺飾，用最純粹的圓弧與三角，陪你窩過暖暖冬夜。`,
      messageTemplate: (name, interest) =>
        `願喜愛${interest}的你，今年冬天像蜷在陽光裡的小貓一樣，慵懶、安心、被滿滿溫柔包圍。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-cat-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.peach}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-cat-accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Graceful hairline tail -->
        <path d="M104 126 C134 126 138 96 120 88 C110 84 108 94 114 98" fill="none" stroke="${p.ink}" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Body sleek geometric triangle/cone -->
        <path d="M52 130 L64 72 L96 72 L108 130 Z" fill="url(#${id}-cat-body)"/>
        <path d="M55 132 L67 74 L99 74 L111 132 Z" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Scarf tilted green ellipse -->
        <ellipse cx="80" cy="74" rx="22" ry="6" transform="rotate(-6 80 74)" fill="url(#${id}-cat-accent)"/>
        <!-- Ears triangles -->
        <polygon points="58,52 62,28 74,44" fill="${p.red}"/>
        <polygon points="102,52 98,28 86,44" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Head circle -->
        <circle cx="80" cy="54" r="19" fill="${p.paper}" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Minimalist eyes & whiskers -->
        <circle cx="73" cy="53" r="1.8" fill="${p.ink}"/>
        <circle cx="87" cy="53" r="1.8" fill="${p.ink}"/>
        <polygon points="78,57 82,57 80,60" fill="${p.red}"/>
        <line x1="48" y1="54" x2="62" y2="56" stroke="${p.ink}" stroke-width="1" opacity="0.6"/>
        <line x1="98" y1="56" x2="112" y2="54" stroke="${p.ink}" stroke-width="1" opacity="0.6"/>
      `,
    },
    {
      id: 'retro-controller',
      name: '幾何遊戲手把',
      en: 'Minimalist Gamepad',
      category: '電玩',
      keywords: ['電玩', '遊戲', '電動', 'switch', 'ps5', 'xbox', 'steam', '桌遊', '電競', '程式', '寫程式', '工程師', '科技', 'ai', 'game', 'gaming', 'code', 'tech'],
      reasonTemplate: (name, interest) =>
        `送給熱愛「${interest}」的 ${name} 一只幾何遊戲手把，祝你明年每個關卡都能漂亮破關、收穫滿分驚喜。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，在生活這場大冒險裡一直保有玩心與好隊友，解鎖所有隱藏彩蛋！`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-gm-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.peach}" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Cord curve -->
        <path d="M80 56 Q80 30 98 22" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Capsule body -->
        <rect x="24" y="56" width="112" height="54" rx="27" fill="url(#${id}-gm-body)"/>
        <rect x="27" y="59" width="112" height="54" rx="27" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- D-pad geometric crosshair -->
        <line x1="46" y1="83" x2="68" y2="83" stroke="${p.ink}" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="57" y1="72" x2="57" y2="94" stroke="${p.ink}" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Center tilted pills -->
        <line x1="76" y1="88" x2="82" y2="80" stroke="${p.ink}" stroke-width="1.4" stroke-linecap="round"/>
        <line x1="85" y1="88" x2="91" y2="80" stroke="${p.ink}" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Action buttons in Christmas red & green -->
        <circle cx="110" cy="76" r="6.5" fill="${p.red}"/>
        <circle cx="101" cy="90" r="6.5" fill="${p.green}"/>
        <circle cx="118" cy="89" r="5" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Floating spark accents -->
        <line x1="34" y1="126" x2="64" y2="126" stroke="${p.ink}" stroke-width="1.1" opacity="0.55"/>
      `,
    },
    {
      id: 'minimal-wineglass',
      name: '幾何高腳酒杯',
      en: 'Minimalist Goblet',
      category: '品酒',
      keywords: ['品酒', '紅酒', '白酒', '調酒', '微醺', '酒吧', '威士忌', '清酒', '啤酒', '香檳', 'wine', 'cocktail', 'bar', 'whisky', 'sake'],
      reasonTemplate: (name, interest) =>
        `為懂得「${interest}」韻味的 ${name} 斟上一杯幾何高腳酒杯，敬這一年的收穫與微醺好時光。`,
      messageTemplate: (name, interest) =>
        `願喜愛${interest}的你，在聖誕夜裡舉杯微笑，讓所有的奔波都化作餘韻悠長的甘醇。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-wn-fill" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="68%" stop-color="${p.red}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${p.peachSoft}"/>
          </linearGradient>
        </defs>
        <!-- Floating bubbles -->
        <circle cx="72" cy="28" r="3" fill="none" stroke="${p.red}" stroke-width="1.15"/>
        <circle cx="88" cy="20" r="4.5" fill="${p.green}" opacity="0.8"/>
        <circle cx="94" cy="34" r="2.2" fill="${p.ink}"/>
        <!-- Wine liquid semicircle inside bowl -->
        <path d="M51 64 A29 30 0 0 0 109 64 Z" fill="url(#${id}-wn-fill)"/>
        <ellipse cx="80" cy="64" rx="29" ry="6" fill="${p.red}" opacity="0.88"/>
        <!-- Glass bowl wireframe (offset hairline style) -->
        <path d="M48 42 L112 42 L112 62 A32 34 0 0 1 48 62 Z" fill="none" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Ultra-thin stem -->
        <line x1="80" y1="96" x2="80" y2="132" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Base ellipse -->
        <ellipse cx="80" cy="133" rx="26" ry="5.5" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Green accent arc -->
        <path d="M34 86 Q26 62 38 40" fill="none" stroke="${p.green}" stroke-width="1.15" opacity="0.75"/>
      `,
    },
    {
      id: 'orrery-saturn',
      name: '幾何行星儀',
      en: 'Celestial Orrery',
      category: '天文',
      keywords: ['天文', '星空', '觀星', '星象', '宇宙', '行星', '占星', '星座', '科學', '物理', '數學', '太空', 'astronomy', 'space', 'star', 'science', 'math'],
      reasonTemplate: (name, interest) =>
        `獻給仰望「${interest}」的 ${name} 一座幾何行星儀，在純粹的軌道與圓弧之間收藏整個冬夜星海。`,
      messageTemplate: (name, interest) =>
        `願著迷於${interest}的你，永遠保有好奇的眼神，在浩瀚日常裡找到屬於自己的閃耀軌道。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-sat-p" x1="15%" y1="15%" x2="90%" y2="90%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="60%" stop-color="${p.peach}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Back orbital ring -->
        <ellipse cx="80" cy="80" rx="60" ry="18" transform="rotate(-22 80 80)" fill="none" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Secondary vertical orbit -->
        <ellipse cx="80" cy="80" rx="24" ry="54" transform="rotate(24 80 80)" fill="none" stroke="${p.ink}" stroke-width="1" opacity="0.45"/>
        <!-- Central planet sphere -->
        <circle cx="80" cy="80" r="28" fill="url(#${id}-sat-p)"/>
        <circle cx="83" cy="82" r="28" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Front overlapping ring arc -->
        <path d="M25 102 A60 18 -22 0 0 135 58" fill="none" stroke="${p.green}" stroke-width="2.2"/>
        <!-- Orbiting moon -->
        <circle cx="122" cy="46" r="7" fill="${p.green}"/>
        <circle cx="38" cy="116" r="4" fill="none" stroke="${p.red}" stroke-width="1.2"/>
        <!-- Tiny 4-point geometric star -->
        <path d="M40 32 L42 38 L48 40 L42 42 L40 48 L38 42 L32 40 L38 38 Z" fill="${p.ink}" opacity="0.75"/>
      `,
    },
    {
      id: 'scented-candle',
      name: '幾何香氛蠟燭',
      en: 'Scented Candle',
      category: '香氛',
      keywords: ['香氛', '蠟燭', '精油', '香水', '手作', '編織', '居家', '佈置', '冥想', '睡覺', '療癒', '放鬆', '溫泉', 'candle', 'fragrance', 'craft', 'home', 'relax'],
      reasonTemplate: (name, interest) =>
        `送給重視「${interest}」儀式感的 ${name} 一盞幾何香氛蠟燭，點亮冬夜裡最安穩柔和的微光。`,
      messageTemplate: (name, interest) =>
        `願喜愛${interest}的你，在這個十二月卸下所有疲憊，讓暖光與淡淡松木香伴你好好休息。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-cnd-jar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="55%" stop-color="${p.green}" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-cnd-flm" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="100%" stop-color="${p.peach}"/>
          </linearGradient>
        </defs>
        <!-- Glow halo circle -->
        <circle cx="80" cy="40" r="24" fill="${p.peachSoft}" opacity="0.45"/>
        <circle cx="80" cy="40" r="28" fill="none" stroke="${p.red}" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.6"/>
        <!-- Geometric teardrop flame -->
        <path d="M80 20 C90 34 90 48 80 54 C70 48 70 34 80 20 Z" fill="url(#${id}-cnd-flm)"/>
        <!-- Wick -->
        <line x1="80" y1="54" x2="80" y2="68" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Frosted vessel cylinder -->
        <rect x="48" y="68" width="64" height="62" rx="3" fill="url(#${id}-cnd-jar)"/>
        <rect x="52" y="71" width="64" height="62" rx="3" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Top rim ellipse -->
        <ellipse cx="80" cy="68" rx="32" ry="7" fill="${p.paper}" stroke="${p.ink}" stroke-width="1.2"/>
        <!-- Minimal label rectangle -->
        <rect x="64" y="88" width="32" height="22" fill="${p.paper}" stroke="${p.ink}" stroke-width="1"/>
        <line x1="71" y1="96" x2="89" y2="96" stroke="${p.ink}" stroke-width="1"/>
        <line x1="74" y1="102" x2="86" y2="102" stroke="${p.red}" stroke-width="1"/>
      `,
    },
    {
      id: 'snow-globe',
      name: '冬日幾何水晶球',
      en: 'Winter Snow Globe',
      category: '冬日',
      keywords: ['滑雪', '雪', '冬天', '冬季', '聖誕', '節日', '收藏', '公仔', '模型', '玩具', 'ski', 'snow', 'winter', 'christmas', 'collect'],
      reasonTemplate: (name, interest) =>
        `為喜歡「${interest}」的 ${name} 封存一顆冬日幾何水晶球，輕輕搖晃就能看見細雪落在松樹尖上。`,
      messageTemplate: (name, interest) =>
        `願喜愛${interest}的你，今年冬天保有最純粹的欣喜，每個平凡日子都像水晶球裡一樣閃閃發亮。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-sg-base" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="70%" stop-color="${p.peach}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-sg-dome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.paper}" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="${p.peachSoft}" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        <!-- Glass dome -->
        <circle cx="80" cy="68" r="44" fill="url(#${id}-sg-dome)" stroke="${p.ink}" stroke-width="1.35"/>
        <!-- Mini signature tilted-ellipse tree inside! -->
        <ellipse cx="80" cy="54" rx="14" ry="5" transform="rotate(-12 80 54)" fill="${p.red}"/>
        <ellipse cx="82" cy="68" rx="19" ry="6" transform="rotate(8 82 68)" fill="${p.green}"/>
        <ellipse cx="78" cy="83" rx="22" ry="6.5" transform="rotate(-10 78 83)" fill="${p.green}" opacity="0.72"/>
        <!-- Geometric snow dots -->
        <circle cx="56" cy="48" r="2.2" fill="${p.red}"/>
        <circle cx="104" cy="52" r="2.5" fill="none" stroke="${p.ink}" stroke-width="1.1"/>
        <circle cx="62" cy="76" r="1.8" fill="${p.ink}"/>
        <circle cx="102" cy="78" r="2" fill="${p.red}"/>
        <!-- Trapezoid base -->
        <polygon points="50,108 110,108 118,132 42,132" fill="url(#${id}-sg-base)"/>
        <polygon points="53,110 113,110 121,134 45,134" fill="none" stroke="${p.ink}" stroke-width="1.25"/>
      `,
    },
    {
      id: 'ribbon-giftbox',
      name: '幾何緞帶禮盒',
      en: 'Bauhaus Gift Box',
      category: '驚喜',
      keywords: ['禮物', '驚喜', '穿搭', '時尚', '購物', '生活', '朋友', '派對', 'gift', 'fashion', 'style', 'party'],
      reasonTemplate: (name, interest) =>
        `為獨特的「${interest}」愛好者 ${name} 繫上一只幾何緞帶禮盒，把祝福摺成簡約俐落的紅綠線條。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，拆開這份專屬於你的冬日心意，迎接一整年的好運與光彩！`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-gb-box" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.peach}" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-gb-rib" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
        </defs>
        <!-- Geometric bow ellipses -->
        <ellipse cx="64" cy="42" rx="18" ry="8" transform="rotate(24 64 42)" fill="none" stroke="${p.red}" stroke-width="1.4"/>
        <ellipse cx="96" cy="42" rx="18" ry="8" transform="rotate(-24 96 42)" fill="${p.red}"/>
        <!-- Box body -->
        <rect x="34" y="54" width="92" height="74" fill="url(#${id}-gb-box)"/>
        <rect x="38" y="58" width="92" height="74" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Lid line -->
        <rect x="28" y="50" width="104" height="16" fill="${p.paper}" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Vertical & horizontal ribbon -->
        <rect x="74" y="50" width="12" height="78" fill="${p.green}"/>
        <rect x="34" y="86" width="92" height="11" fill="url(#${id}-gb-rib)" opacity="0.85"/>
        <!-- Bow center knot -->
        <circle cx="80" cy="48" r="5" fill="${p.red}"/>
      `,
    },
    {
      id: 'geometric-hourglass',
      name: '幾何時光沙漏',
      en: 'Minimalist Hourglass',
      category: '靜謐',
      keywords: ['思考', '發呆', '時間', '手錶', '日記', '手帳', '投資', '創業', '工作', '效率', 'time', 'watch', 'journal'],
      reasonTemplate: (name, interest) =>
        `送給懂得品味「${interest}」的 ${name} 一座幾何時光沙漏，願每粒流動的光陰都溫柔而有意義。`,
      messageTemplate: (name, interest) =>
        `願熱愛${interest}的你，把時間留給最珍貴的人與事，在新的一年裡從容前行、收穫豐碩。`,
      renderSvg: (p, id) => `
        <defs>
          <linearGradient id="${id}-hg-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.green}"/>
            <stop offset="100%" stop-color="${p.paper}"/>
          </linearGradient>
          <linearGradient id="${id}-hg-bot" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.red}"/>
            <stop offset="100%" stop-color="${p.peachSoft}"/>
          </linearGradient>
        </defs>
        <!-- Top & bottom frame bars -->
        <line x1="40" y1="26" x2="120" y2="26" stroke="${p.ink}" stroke-width="1.6"/>
        <line x1="40" y1="134" x2="120" y2="134" stroke="${p.ink}" stroke-width="1.6"/>
        <!-- Outer wireframe triangles -->
        <polygon points="46,26 114,26 80,80" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <polygon points="80,80 114,134 46,134" fill="none" stroke="${p.ink}" stroke-width="1.3"/>
        <!-- Sand inside top & bottom -->
        <polygon points="58,46 102,46 80,76" fill="url(#${id}-hg-top)"/>
        <polygon points="80,100 108,132 52,132" fill="url(#${id}-hg-bot)"/>
        <!-- Falling sand dots -->
        <circle cx="80" cy="86" r="1.8" fill="${p.red}"/>
        <circle cx="80" cy="94" r="1.8" fill="${p.red}"/>
        <!-- Orbiting side arc -->
        <path d="M32 52 Q20 80 32 108" fill="none" stroke="${p.ink}" stroke-width="1" opacity="0.5"/>
        <path d="M128 52 Q140 80 128 108" fill="none" stroke="${p.ink}" stroke-width="1" opacity="0.5"/>
      `,
    },
  ];

  /**
   * Curated quick-pick interest chips shown in the editor
   */
  const INTEREST_CHIPS = [
    '攝影', '咖啡', '音樂', '閱讀', '露營', '旅行',
    '烘焙', '設計', '跑步', '電影', '園藝', '貓咪',
    '電玩', '品酒', '天文', '香氛', '滑雪', '手帳',
  ];

  /**
   * Pick a gift using BOTH Name and Interest.
   * - Interest scores candidate gifts by keyword match (exact & partial).
   * - Name acts as a deterministic personal selector among top candidates (or across the full gallery when interest is open-ended),
   *   and offsetIndex allows the user to cycle ("換一個推薦").
   */
  function recommendGift(name, interest, offsetIndex = 0) {
    const cleanName = (name || '').trim() || '摯友';
    const cleanInterest = (interest || '').trim() || '生活美學';
    const lowerInterest = cleanInterest.toLowerCase();

    // Score each gift against the interest string
    const scored = GIFTS.map((gift) => {
      let score = 0;
      for (const kw of gift.keywords) {
        const lkw = kw.toLowerCase();
        if (lowerInterest === lkw) {
          score += 10;
        } else if (lowerInterest.includes(lkw) || lkw.includes(lowerInterest)) {
          score += 5;
        }
      }
      return { gift, score };
    });

    const maxScore = Math.max(...scored.map((s) => s.score));
    const combinedSeed = hashString(`${cleanName}::${cleanInterest}`);
    const nameSeed = hashString(cleanName);
    let gift;
    let poolSize;

    if (maxScore > 0) {
      // Strictly prioritize top-scoring interest matches on first pick (offsetIndex === 0)
      const topMatches = scored
        .filter((s) => s.score >= Math.max(5, maxScore - 2))
        .sort((a, b) => b.score - a.score)
        .map((s) => s.gift);
      const secondaryMatches = scored
        .filter((s) => s.score > 0 && !topMatches.includes(s.gift))
        .sort((a, b) => b.score - a.score)
        .map((s) => s.gift);
      const rawExtras = GIFTS.filter(
        (g) => !topMatches.includes(g) && !secondaryMatches.includes(g)
      );
      const extras = rawExtras.map(
        (_, i) => rawExtras[(combinedSeed + i) % rawExtras.length]
      );

      // Build ordered cycle pool: top matches (rotated by recipient's Name) -> secondary -> personalized extras
      const rotatedTop = topMatches.map(
        (_, i) => topMatches[(nameSeed + i) % topMatches.length]
      );
      const cyclePool = [...rotatedTop, ...secondaryMatches, ...extras.slice(0, 5)];
      poolSize = cyclePool.length;
      gift = cyclePool[offsetIndex % cyclePool.length];
    } else {
      // No direct keyword hit: deterministically choose from all gifts using BOTH Name + Interest
      poolSize = GIFTS.length;
      gift = GIFTS[(combinedSeed + offsetIndex) % GIFTS.length];
    }

    const aura = getNameAura(cleanName);

    return {
      gift,
      aura,
      poolSize,
      reason: gift.reasonTemplate(cleanName, cleanInterest),
      defaultMessage: `${gift.messageTemplate(cleanName, cleanInterest)}\n${aura.tone}`,
      isExactMatch: maxScore > 0,
    };
  }

  function getGiftById(id) {
    return GIFTS.find((g) => g.id === id) || GIFTS[0];
  }

  function renderStandalonePreview(gift, palette = DEFAULT_PALETTE, idPrefix = 'prev') {
    return `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" class="gift-preview-svg" aria-label="${gift.name}">${gift.renderSvg(palette, idPrefix)}</svg>`;
  }

  return {
    DEFAULT_PALETTE,
    GIFTS,
    INTEREST_CHIPS,
    recommendGift,
    getGiftById,
    getNameAura,
    renderStandalonePreview,
  };
})();
