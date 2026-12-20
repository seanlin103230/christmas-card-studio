/**
 * Minimalist Geometric Christmas Tree Layers & Decorative Asset Library
 * Harmonizes with the reference postcard's Bauhaus / Japanese graphic style:
 * fine hairlines, soft gradients, tilted ellipses, pure circles, and offset stroke rings.
 */

window.ChristmasDecorations = (function () {
  const DECO_COLORS = [
    { key: 'red', label: '聖誕紅', hex: '#D83226', soft: '#F6C7AE' },
    { key: 'green', label: '松林綠', hex: '#2C7B38', soft: '#C8DEC8' },
    { key: 'peach', label: '暖珊瑚', hex: '#EC9161', soft: '#FCE5D6' },
    { key: 'gold', label: '香檳金', hex: '#D6A45C', soft: '#F5E4C8' },
    { key: 'ink', label: '極簡墨', hex: '#262626', soft: '#D2D4D6' },
    { key: 'white', label: '雪霜白', hex: '#FFFFFF', soft: '#E8E9EB' },
  ];

  function resolveColor(colorKey, theme) {
    if (colorKey === 'red') return { main: theme.red, soft: theme.peachSoft, stroke: theme.ink };
    if (colorKey === 'green') return { main: theme.green, soft: '#C8DEC8', stroke: theme.ink };
    if (colorKey === 'peach') return { main: theme.peach, soft: '#FCE5D6', stroke: theme.ink };
    if (colorKey === 'gold') return { main: '#D6A45C', soft: '#F5E4C8', stroke: theme.ink };
    if (colorKey === 'ink') return { main: theme.ink, soft: '#D2D4D6', stroke: theme.ink };
    if (colorKey === 'white') return { main: '#FFFFFF', soft: '#E6E8EA', stroke: theme.ink };
    return { main: theme.red, soft: theme.peachSoft, stroke: theme.ink };
  }

  /**
   * Default 4 tilted oval layers faithfully matching the reference postcard's abstract tree
   */
  function createDefaultTreeLayers() {
    return [
      {
        id: 'tree-1',
        label: '頂層紅橢圓',
        cx: 242,
        cy: 326,
        rx: 122,
        ry: 36,
        angle: -14,
        fillType: 'red-solid',
        hasOffsetStroke: false,
        glyph: '',
      },
      {
        id: 'tree-2',
        label: '中上綠橢圓（快）',
        cx: 372,
        cy: 398,
        rx: 128,
        ry: 37,
        angle: 6,
        fillType: 'green-solid',
        hasOffsetStroke: true,
        glyph: '快',
        glyphOffsetX: 48,
        glyphOffsetY: 14,
      },
      {
        id: 'tree-3',
        label: '中下漸層綠橢圓',
        cx: 204,
        cy: 496,
        rx: 122,
        ry: 37,
        angle: -15,
        fillType: 'green-grad',
        hasOffsetStroke: false,
        glyph: '',
      },
      {
        id: 'tree-4',
        label: '底層漸層紅橢圓（樂）',
        cx: 382,
        cy: 536,
        rx: 124,
        ry: 37,
        angle: -15,
        fillType: 'red-grad',
        hasOffsetStroke: false,
        glyph: '樂',
        glyphOffsetX: -48,
        glyphOffsetY: 18,
      },
    ];
  }

  /**
   * 16 Minimalist Geometric Decorative Assets (centered around 0,0 in a -40..40 coordinate box)
   */
  const ASSETS = [
    {
      id: 'bauble-gradient',
      name: '漸層聖誕球',
      defaultColor: 'red',
      defaultScale: 1,
      render: (c, id) => `
        <defs>
          <linearGradient id="${id}-bg" x1="15%" y1="15%" x2="90%" y2="90%">
            <stop offset="0%" stop-color="${c.main}"/>
            <stop offset="68%" stop-color="${c.main}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#FFFFFF"/>
          </linearGradient>
        </defs>
        <line x1="0" y1="-34" x2="0" y2="-21" stroke="${c.stroke}" stroke-width="1.15"/>
        <rect x="-4.5" y="-22" width="9" height="4.5" rx="1" fill="none" stroke="${c.stroke}" stroke-width="1.1"/>
        <circle cx="0" cy="0" r="18" fill="url(#${id}-bg)"/>
        <circle cx="2" cy="2" r="18" fill="none" stroke="${c.stroke}" stroke-width="1.05"/>
        <path d="M-8 -7 A11 11 0 0 1 3 -12" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
      `,
    },
    {
      id: 'bauble-wire',
      name: '線條聖誕球',
      defaultColor: 'ink',
      defaultScale: 1,
      render: (c) => `
        <line x1="0" y1="-34" x2="0" y2="-20" stroke="${c.main}" stroke-width="1.15"/>
        <circle cx="0" cy="0" r="18" fill="#FFFFFF" fill-opacity="0.55" stroke="${c.main}" stroke-width="1.2"/>
        <ellipse cx="0" cy="0" rx="18" ry="6.5" fill="none" stroke="${c.main}" stroke-width="0.95" opacity="0.72"/>
        <ellipse cx="0" cy="0" rx="7" ry="18" fill="none" stroke="${c.main}" stroke-width="0.95" opacity="0.72"/>
        <circle cx="0" cy="0" r="3" fill="${c.main}"/>
      `,
    },
    {
      id: 'bauble-split',
      name: '雙色幾何球',
      defaultColor: 'green',
      defaultScale: 1,
      render: (c) => `
        <line x1="0" y1="-34" x2="0" y2="-20" stroke="${c.stroke}" stroke-width="1.1"/>
        <circle cx="0" cy="0" r="17" fill="${c.soft}"/>
        <path d="M0 -17 A17 17 0 0 1 0 17 Z" fill="${c.main}"/>
        <circle cx="0" cy="0" r="17" fill="none" stroke="${c.stroke}" stroke-width="1.1"/>
        <line x1="-17" y1="0" x2="17" y2="0" stroke="${c.stroke}" stroke-width="0.9" opacity="0.55"/>
      `,
    },
    {
      id: 'bauble-ring',
      name: '同心圓球飾',
      defaultColor: 'gold',
      defaultScale: 1,
      render: (c) => `
        <line x1="0" y1="-32" x2="0" y2="-19" stroke="${c.stroke}" stroke-width="1.05"/>
        <circle cx="0" cy="0" r="17" fill="none" stroke="${c.main}" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="10.5" fill="${c.main}" opacity="0.88"/>
        <circle cx="2" cy="1.5" r="10.5" fill="none" stroke="${c.stroke}" stroke-width="0.95"/>
        <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
      `,
    },
    {
      id: 'star-4pt',
      name: '極簡四角星',
      defaultColor: 'gold',
      defaultScale: 1,
      render: (c) => `
        <path d="M0 -24 C2.5 -7 7 -2.5 24 0 C7 2.5 2.5 7 0 24 C-2.5 7 -7 2.5 -24 0 C-7 -2.5 -2.5 -7 0 -24 Z" fill="${c.main}"/>
        <path d="M2 -22 C4.5 -5 9 -0.5 26 2 C9 4.5 4.5 9 2 26 C-0.5 9 -5 4.5 -22 2 C-5 -0.5 -0.5 -5 2 -22 Z" fill="none" stroke="${c.stroke}" stroke-width="0.95" opacity="0.75"/>
      `,
    },
    {
      id: 'star-burst',
      name: '八芒細線星',
      defaultColor: 'ink',
      defaultScale: 1,
      render: (c) => `
        <g stroke="${c.main}" stroke-width="1.25" stroke-linecap="round">
          <line x1="0" y1="-22" x2="0" y2="22"/>
          <line x1="-22" y1="0" x2="22" y2="0"/>
          <line x1="-14" y1="-14" x2="14" y2="14" opacity="0.75"/>
          <line x1="14" y1="-14" x2="-14" y2="14" opacity="0.75"/>
        </g>
        <circle cx="0" cy="0" r="4" fill="#FFFFFF" stroke="${c.main}" stroke-width="1.2"/>
      `,
    },
    {
      id: 'snowflake',
      name: '幾何雪花',
      defaultColor: 'white',
      defaultScale: 1,
      render: (c) => {
        const strokeCol = c.main === '#FFFFFF' ? '#FFFFFF' : c.main;
        const rimCol = c.main === '#FFFFFF' ? '#5A5A5A' : c.main;
        return `
          <g stroke="${rimCol}" stroke-width="1.15" stroke-linecap="round" fill="none">
            <line x1="0" y1="-22" x2="0" y2="22"/>
            <line x1="-19" y1="-11" x2="19" y2="11"/>
            <line x1="19" y1="-11" x2="-19" y2="11"/>
            <polyline points="-5,-15 0,-11 5,-15"/>
            <polyline points="-5,15 0,11 5,15"/>
            <polyline points="11,-11 10,-6 15,-4"/>
            <polyline points="-11,11 -10,6 -15,4"/>
            <polyline points="-15,-4 -10,-6 -11,-11"/>
            <polyline points="15,4 10,6 11,11"/>
          </g>
          <circle cx="0" cy="0" r="3.5" fill="${strokeCol}" stroke="${rimCol}" stroke-width="1"/>
        `;
      },
    },
    {
      id: 'garland-lights',
      name: '幾何燈串',
      defaultColor: 'gold',
      defaultScale: 1,
      render: (c) => `
        <path d="M-36 -8 Q0 18 36 -8" fill="none" stroke="${c.stroke}" stroke-width="1.15"/>
        <circle cx="-24" cy="2" r="4.5" fill="${c.main}"/>
        <circle cx="-8" cy="8.5" r="4.8" fill="#D83226"/>
        <circle cx="9" cy="8" r="4.5" fill="#2C7B38"/>
        <circle cx="24" cy="1.5" r="4.2" fill="${c.main}"/>
        <circle cx="-8" cy="8.5" r="7.5" fill="none" stroke="${c.main}" stroke-width="0.7" opacity="0.65"/>
      `,
    },
    {
      id: 'garland-ribbon',
      name: '弧線彩帶',
      defaultColor: 'red',
      defaultScale: 1,
      render: (c) => `
        <path d="M-36 10 Q-12 -14 12 4 T38 -8" fill="none" stroke="${c.main}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M-34 14 Q-10 -10 14 8 T40 -4" fill="none" stroke="${c.stroke}" stroke-width="0.95" stroke-dasharray="3 4"/>
      `,
    },
    {
      id: 'holly-berries',
      name: '冬青紅果',
      defaultColor: 'green',
      defaultScale: 1,
      render: (c) => `
        <ellipse cx="-12" cy="2" rx="14" ry="6.5" transform="rotate(-24 -12 2)" fill="${c.main}"/>
        <ellipse cx="12" cy="2" rx="14" ry="6.5" transform="rotate(24 12 2)" fill="${c.main}" opacity="0.8"/>
        <ellipse cx="13.5" cy="3.5" rx="14" ry="6.5" transform="rotate(24 13.5 3.5)" fill="none" stroke="${c.stroke}" stroke-width="0.95"/>
        <circle cx="0" cy="-3" r="4.2" fill="#D83226"/>
        <circle cx="-5.5" cy="3" r="3.8" fill="#D83226"/>
        <circle cx="5.5" cy="3" r="3.8" fill="#D83226"/>
      `,
    },
    {
      id: 'geo-bow',
      name: '幾何蝴蝶結',
      defaultColor: 'red',
      defaultScale: 1,
      render: (c) => `
        <ellipse cx="-14" cy="-4" rx="14" ry="7" transform="rotate(18 -14 -4)" fill="${c.main}"/>
        <ellipse cx="14" cy="-4" rx="14" ry="7" transform="rotate(-18 14 -4)" fill="none" stroke="${c.main}" stroke-width="1.4"/>
        <line x1="-2" y1="2" x2="-12" y2="20" stroke="${c.stroke}" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="2" y1="2" x2="12" y2="20" stroke="${c.main}" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="0" cy="-2" r="4.2" fill="${c.main}" stroke="${c.stroke}" stroke-width="1"/>
      `,
    },
    {
      id: 'geo-bell',
      name: '極簡鈴鐺',
      defaultColor: 'gold',
      defaultScale: 1,
      render: (c, id) => `
        <defs>
          <linearGradient id="${id}-bl" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c.main}"/>
            <stop offset="100%" stop-color="#FFFFFF"/>
          </linearGradient>
        </defs>
        <circle cx="0" cy="-19" r="3.5" fill="none" stroke="${c.stroke}" stroke-width="1.15"/>
        <path d="M-15 10 A15 24 0 0 1 15 10 L19 14 L-19 14 Z" fill="url(#${id}-bl)"/>
        <path d="M-13 11.5 A15 24 0 0 1 17 11.5 L21 15.5 L-17 15.5 Z" fill="none" stroke="${c.stroke}" stroke-width="1.1"/>
        <circle cx="0" cy="18" r="3.8" fill="${c.main}" stroke="${c.stroke}" stroke-width="1"/>
      `,
    },
    {
      id: 'candy-cane',
      name: '幾何拐杖糖',
      defaultColor: 'red',
      defaultScale: 1,
      render: (c) => `
        <path d="M8 -8 A9 9 0 0 0 -10 -8 L-10 22" fill="none" stroke="${c.main}" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M8 -8 A9 9 0 0 0 -10 -8 L-10 22" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="butt"/>
        <path d="M10 -7 A9 9 0 0 0 -8 -7 L-8 23" fill="none" stroke="${c.stroke}" stroke-width="0.95" stroke-linecap="round"/>
      `,
    },
    {
      id: 'mini-oval',
      name: '傾斜橢圓葉',
      defaultColor: 'green',
      defaultScale: 1,
      render: (c, id) => `
        <defs>
          <linearGradient id="${id}-mo" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${c.main}"/>
            <stop offset="100%" stop-color="${c.soft}"/>
          </linearGradient>
        </defs>
        <ellipse cx="0" cy="0" rx="34" ry="12" transform="rotate(-12)" fill="url(#${id}-mo)"/>
        <ellipse cx="1.5" cy="1.8" rx="34" ry="12" transform="rotate(-12)" fill="none" stroke="${c.stroke}" stroke-width="0.95"/>
      `,
    },
    {
      id: 'crescent-moon',
      name: '冬夜弦月',
      defaultColor: 'peach',
      defaultScale: 1,
      render: (c) => `
        <path d="M8 -18 A19 19 0 1 0 8 18 A14 14 0 1 1 8 -18 Z" fill="${c.main}"/>
        <circle cx="8" cy="-4" r="2.2" fill="${c.stroke}"/>
        <circle cx="-1" cy="0" r="19" fill="none" stroke="${c.stroke}" stroke-width="0.8" stroke-dasharray="2.5 4" opacity="0.55"/>
      `,
    },
    {
      id: 'hairline-spark',
      name: '幾何斜線組',
      defaultColor: 'ink',
      defaultScale: 1,
      render: (c) => `
        <line x1="-24" y1="16" x2="24" y2="-16" stroke="${c.main}" stroke-width="1.15"/>
        <line x1="-14" y1="22" x2="18" y2="0" stroke="${c.main}" stroke-width="0.85" opacity="0.55"/>
        <circle cx="24" cy="-16" r="3" fill="#D83226"/>
        <circle cx="-24" cy="16" r="2.5" fill="none" stroke="${c.main}" stroke-width="1"/>
      `,
    },
  ];

  function getAssetById(id) {
    return ASSETS.find((a) => a.id === id) || ASSETS[0];
  }

  function renderAssetThumbnail(asset, theme, uid) {
    const col = resolveColor(asset.defaultColor, theme);
    return `<svg viewBox="-40 -40 80 80" xmlns="http://www.w3.org/2000/svg" class="asset-thumb-svg" aria-hidden="true">${asset.render(col, uid)}</svg>`;
  }

  /**
   * Curated tasteful preset ornaments for one-click decorating
   */
  function createFestivePreset() {
    const base = Date.now();
    return [
      { uid: `d-${base}-1`, assetId: 'star-4pt', x: 298, y: 186, scale: 0.85, rotation: 0, colorKey: 'gold' },
      { uid: `d-${base}-2`, assetId: 'bauble-gradient', x: 182, y: 356, scale: 0.92, rotation: 0, colorKey: 'gold' },
      { uid: `d-${base}-3`, assetId: 'bauble-wire', x: 320, y: 392, scale: 0.85, rotation: 0, colorKey: 'ink' },
      { uid: `d-${base}-4`, assetId: 'bauble-gradient', x: 274, y: 478, scale: 0.95, rotation: 0, colorKey: 'red' },
      { uid: `d-${base}-5`, assetId: 'garland-lights', x: 358, y: 468, scale: 1.15, rotation: -10, colorKey: 'gold' },
      { uid: `d-${base}-6`, assetId: 'snowflake', x: 476, y: 318, scale: 0.85, rotation: 15, colorKey: 'ink' },
    ];
  }

  return {
    DECO_COLORS,
    ASSETS,
    resolveColor,
    createDefaultTreeLayers,
    getAssetById,
    renderAssetThumbnail,
    createFestivePreset,
  };
})();
