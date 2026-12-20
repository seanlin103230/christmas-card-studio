/**
 * Minimalist Geometric Christmas Postcard SVG Renderer (Front & Back)
 * - Clean empty default state (no fake pre-filled user data)
 * - Front geometric gift positioned in the bottom-right red-framed zone without obstructing the tree
 * - Dynamic editable/draggable Christmas tree layers + decorative ornament asset layer
 */

window.CardRenderer = (function () {
  const THEMES = {
    classic: {
      name: '經典暖橘',
      peachStart: '#EC9161',
      peachMid: '#F5C4A7',
      bgEnd: '#FFFFFF',
      panelLeft: '#FFFFFF',
      panelRight: '#D2D4D6',
      red: '#D83226',
      redDeep: '#B92419',
      green: '#2C7B38',
      greenDeep: '#1E6129',
      greenSoft: '#C8DEC8',
      peach: '#EF9A6E',
      peachSoft: '#F6C7AE',
      ink: '#262626',
      frameLeft: '#262626',
      muted: '#6E6E6E',
      paper: '#FFFFFF',
      backGray: '#E6E7E9',
      ruleLine: '#A84B70',
    },
    midnight: {
      name: '午夜星藍',
      peachStart: '#16284F',
      peachMid: '#4A6FA5',
      bgEnd: '#F2F6FB',
      panelLeft: '#FFFFFF',
      panelRight: '#C8D8EC',
      red: '#DF9E2C',
      redDeep: '#B87B16',
      green: '#1D4E89',
      greenDeep: '#12335C',
      greenSoft: '#B9D0E8',
      peach: '#7AA3D1',
      peachSoft: '#F5DFB0',
      ink: '#152238',
      frameLeft: '#F2D388',
      muted: '#576B8A',
      paper: '#FFFFFF',
      backGray: '#DCE6F2',
      ruleLine: '#3B6499',
    },
    forest: {
      name: '極地松林',
      peachStart: '#1C4D3B',
      peachMid: '#76A692',
      bgEnd: '#F7F5EE',
      panelLeft: '#FDFCF8',
      panelRight: '#D6DFD4',
      red: '#BA283C',
      redDeep: '#8E1A2A',
      green: '#2B6E52',
      greenDeep: '#184734',
      greenSoft: '#C3DDD0',
      peach: '#8BB39F',
      peachSoft: '#F0BCC4',
      ink: '#182C23',
      frameLeft: '#E9EFE9',
      muted: '#5D7067',
      paper: '#FDFCF8',
      backGray: '#E2E9E3',
      ruleLine: '#9E3D4E',
    },
    berry: {
      name: '莓果粉紫',
      peachStart: '#B2587B',
      peachMid: '#E4AEC3',
      bgEnd: '#FFF9FB',
      panelLeft: '#FFFFFF',
      panelRight: '#DFD2E8',
      red: '#C41E56',
      redDeep: '#94123E',
      green: '#267873',
      greenDeep: '#175450',
      greenSoft: '#BCE0DD',
      peach: '#D989A8',
      peachSoft: '#F7C6D7',
      ink: '#2E1A26',
      frameLeft: '#2E1A26',
      muted: '#7B5F6F',
      paper: '#FFFFFF',
      backGray: '#EDE4EC',
      ruleLine: '#B8336A',
    },
    amber: {
      name: '暖金赤陶',
      peachStart: '#DF9F32',
      peachMid: '#F3D291',
      bgEnd: '#FDFBF5',
      panelLeft: '#FFFEFA',
      panelRight: '#E1D8CA',
      red: '#C64422',
      redDeep: '#992F14',
      green: '#516B34',
      greenDeep: '#364A21',
      greenSoft: '#D1DFC0',
      peach: '#E5B254',
      peachSoft: '#F5C4B3',
      ink: '#2E2218',
      frameLeft: '#2E2218',
      muted: '#78685A',
      paper: '#FFFEFA',
      backGray: '#EFE9DE',
      ruleLine: '#B5583B',
    },
    mono: {
      name: '包浩斯黑白',
      peachStart: '#24262B',
      peachMid: '#858A94',
      bgEnd: '#F8F9FA',
      panelLeft: '#FFFFFF',
      panelRight: '#CFD3DA',
      red: '#E0291F',
      redDeep: '#B31C14',
      green: '#2E3136',
      greenDeep: '#181A1D',
      greenSoft: '#CFD2D7',
      peach: '#90959E',
      peachSoft: '#F5BBB8',
      ink: '#18191C',
      frameLeft: '#E8EAEE',
      muted: '#696E77',
      paper: '#FFFFFF',
      backGray: '#E3E5E9',
      ruleLine: '#50545C',
    },
  };

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Custom ultra-thin geometric SVG vector glyph for 「聖」
   */
  function renderGeometricSheng(cx, cy, color) {
    return `
      <g transform="translate(${cx - 25}, ${cy - 23})" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="square" stroke-linejoin="miter">
        <line x1="2" y1="5" x2="25" y2="5"/>
        <line x1="6" y1="5" x2="6" y2="22"/>
        <line x1="21" y1="5" x2="21" y2="26"/>
        <line x1="6" y1="11" x2="21" y2="11"/>
        <line x1="6" y1="17" x2="21" y2="17"/>
        <line x1="2" y1="23" x2="25" y2="20"/>
        <rect x="32" y="8" width="15" height="13"/>
        <line x1="8" y1="32" x2="43" y2="32"/>
        <line x1="25" y1="32" x2="25" y2="45"/>
        <line x1="12" y1="39" x2="39" y2="39"/>
        <line x1="4" y1="45" x2="46" y2="45"/>
      </g>
    `;
  }

  /**
   * Wrap Traditional Chinese / English text cleanly with Kinsoku punctuation handling
   */
  function wrapPostcardLines(text, maxUnitsPerLine = 25, maxLines = 3) {
    const paragraphs = String(text || '').split(/\r?\n/);
    const lines = [];

    for (const para of paragraphs) {
      const trimmed = para.trim();
      if (!trimmed) continue;
      let current = '';
      let units = 0;

      for (const ch of Array.from(trimmed)) {
        const chUnits = /[\u0000-\u00ff]/.test(ch) ? 0.56 : 1;
        const isClosingPunct = /[。，！？、」』）.!?,]/.test(ch);
        if (units + chUnits > maxUnitsPerLine && !isClosingPunct && current.length > 0) {
          lines.push(current);
          current = ch;
          units = chUnits;
          if (lines.length >= maxLines) break;
        } else {
          current += ch;
          units += chUnits;
        }
      }
      if (current && lines.length < maxLines) {
        lines.push(current);
      }
      if (lines.length >= maxLines) break;
    }

    return lines;
  }

  /**
   * Resolve SVG fill value for a tree ellipse layer
   */
  function getTreeLayerFill(fillType, theme, idPrefix) {
    switch (fillType) {
      case 'red-solid':
        return theme.red;
      case 'green-solid':
        return theme.green;
      case 'green-grad':
        return `url(#${idPrefix}-green-grad)`;
      case 'red-grad':
        return `url(#${idPrefix}-red-grad)`;
      case 'peach-grad':
        return `url(#${idPrefix}-peach-grad)`;
      case 'gold-solid':
        return '#D6A45C';
      default:
        return theme.green;
    }
  }

  /**
   * Render Front of the Christmas Postcard (595 x 842 SVG)
   */
  function renderFront(state, idPrefix = 'cf', options = {}) {
    const interactive = Boolean(options.interactive);
    const t = THEMES[state.theme] || THEMES.classic;
    const gift = state.gift || null;
    const name = (state.name || '').trim();
    const interest = (state.interest || '').trim();
    const sender = (state.sender || '').trim();
    const layout = state.layout || 'tree-gift';
    const treeSpread = typeof state.treeSpread === 'number' ? state.treeSpread : 1;
    const treeTilt = typeof state.treeTilt === 'number' ? state.treeTilt : 0;
    const treeOffsetY = typeof state.treeOffsetY === 'number' ? state.treeOffsetY : 0;
    const treeLayers = state.treeLayers || [];
    const decorations = state.decorations || [];
    const selectedItem = interactive ? state.selectedItem : null;

    const fontSans = `'Montserrat', 'Avenir Next', 'Helvetica Neue', sans-serif`;
    const fontTC = `'Noto Sans TC', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', sans-serif`;

    const Deco = window.ChristmasDecorations;

    // 1. Header arc, curved Merry Christmas, framing hairlines & editable signature
    const headerAndFrame = `
      <path d="M68 92 Q232 54 394 96" fill="none" stroke="url(#${idPrefix}-frame-grad)" stroke-width="1.05" opacity="0.9"/>

      <defs>
        <path id="${idPrefix}-merry-arc" d="M402 99 C484 114 532 160 541 256 L544 378"/>
      </defs>
      <text font-family="${fontSans}" font-size="25.5" font-weight="400" fill="${t.ink}" letter-spacing="5.8">
        <textPath href="#${idPrefix}-merry-arc" xlink:href="#${idPrefix}-merry-arc" startOffset="2%">Merry  Christmas</textPath>
      </text>

      <!-- Right hairline descending & curving smoothly to bottom-right -->
      <path d="M542 374 L544 636 C544 698 518 730 488 760" fill="none" stroke="${t.ink}" stroke-width="1.05" opacity="0.86"/>

      <!-- Left architectural hairlines -->
      <line x1="38" y1="154" x2="144" y2="280" stroke="${t.frameLeft || t.ink}" stroke-width="1.05" opacity="0.88"/>
      <line x1="86" y1="486" x2="144" y2="420" stroke="${t.frameLeft || t.ink}" stroke-width="1.05" opacity="0.88"/>

      <!-- Bottom-left V-corner into bottom horizontal signature hairline -->
      <line x1="106" y1="638" x2="32" y2="752" stroke="${t.frameLeft || t.ink}" stroke-width="1.05" opacity="0.88"/>
      <line x1="32" y1="752" x2="358" y2="774" stroke="url(#${idPrefix}-frame-grad)" stroke-width="1.05" opacity="0.9"/>

      ${
        sender
          ? `<text x="371" y="779" font-family="${fontSans}" font-size="16.5" font-weight="400" fill="${t.ink}" letter-spacing="1.6">${escapeXml(sender)}</text>`
          : ''
      }
    `;

    // 2. Render editable Christmas tree layers
    const treeSvg = treeLayers
      .map((layer) => {
        const cx = layer.cx;
        const cy = layer.cy + treeOffsetY;
        const rx = Math.round(layer.rx * treeSpread);
        const ry = layer.ry;
        const angle = layer.angle + treeTilt;
        const fill = getTreeLayerFill(layer.fillType, t, idPrefix);
        const isSelected = selectedItem && selectedItem.type === 'tree' && selectedItem.id === layer.id;
        const interactiveAttrs = interactive
          ? `class="canvas-draggable canvas-tree-layer${isSelected ? ' is-selected' : ''}" data-item-type="tree" data-item-id="${escapeXml(layer.id)}"`
          : '';

        const offsetRing = layer.hasOffsetStroke
          ? `<ellipse cx="${cx + 2}" cy="${cy + 3}" rx="${rx + 1}" ry="${ry}" transform="rotate(${angle} ${cx + 2} ${cy + 3})" fill="none" stroke="${t.ink}" stroke-width="0.95"/>`
          : '';

        const glyphSvg = layer.glyph
          ? `<text x="${cx + (layer.glyphOffsetX || 0)}" y="${cy + (layer.glyphOffsetY || 14)}" text-anchor="middle" font-family="${fontTC}" font-size="38" font-weight="100" fill="${t.paper}" pointer-events="none">${escapeXml(layer.glyph)}</text>`
          : '';

        const selectionOutline = isSelected
          ? `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 6}" ry="${ry + 6}" transform="rotate(${angle} ${cx} ${cy})" fill="none" stroke="#1E78D6" stroke-width="1.35" stroke-dasharray="5 4" pointer-events="none"/>`
          : '';

        return `
          <g ${interactiveAttrs}>
            <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${cx} ${cy})" fill="${fill}"/>
            ${offsetRing}
            ${glyphSvg}
            ${selectionOutline}
          </g>
        `;
      })
      .join('');

    // 3. Top red circle 「聖」 & mid-left oval 「誕」 (positioned cleanly relative to treeOffsetY)
    const shengAndDan = `
      <g pointer-events="none">
        <circle cx="298" cy="${232 + treeOffsetY}" r="36" fill="none" stroke="${t.red}" stroke-width="1.05"/>
        ${renderGeometricSheng(298, 232 + treeOffsetY, t.green)}

        <ellipse cx="194" cy="${420 + treeOffsetY}" rx="48" ry="29" fill="${t.paper}" fill-opacity="0.72" stroke="${t.ink}" stroke-width="0.9"/>
        <text x="194" y="${434 + treeOffsetY}" text-anchor="middle" font-family="${fontTC}" font-size="36" font-weight="100" fill="${t.green}">誕</text>
      </g>
    `;

    // 4. Bottom-right Red-Framed Gift Zone & Bottom-left Unobstructed Info Layout
    let giftAndInfoSvg = '';

    if (layout === 'gift-focus' && gift) {
      // Optional Gift Focus layout: hero gift in center medallion, info cleanly below
      const giftInner = gift.renderSvg(t, `${idPrefix}-gift`);
      giftAndInfoSvg = `
        <circle cx="316" cy="434" r="98" fill="${t.paper}" fill-opacity="0.92"/>
        <circle cx="320" cy="438" r="98" fill="none" stroke="${t.red}" stroke-width="1.15" opacity="0.85"/>
        <svg x="228" y="346" width="176" height="176" viewBox="0 0 160 160" pointer-events="none">
          ${giftInner}
        </svg>

        <g pointer-events="none">
          <line x1="176" y1="646" x2="508" y2="646" stroke="${t.ink}" stroke-width="0.8" opacity="0.4"/>
          ${name ? `<text x="176" y="670" font-family="${fontSans}" font-size="9.5" font-weight="500" fill="${t.muted}" letter-spacing="2.4">GIFT FOR</text>` : ''}
          ${name ? `<text x="176" y="700" font-family="${fontTC}" font-size="22" font-weight="300" fill="${t.ink}" letter-spacing="1.8">${escapeXml(name)}</text>` : ''}
          ${interest ? `<text x="508" y="670" text-anchor="end" font-family="${fontTC}" font-size="11" font-weight="300" fill="${t.green}" letter-spacing="1.2">興趣 · ${escapeXml(interest)}</text>` : ''}
          <text x="508" y="700" text-anchor="end" font-family="${fontTC}" font-size="15.5" font-weight="400" fill="${t.red}" letter-spacing="1.4">${escapeXml(gift.name)}</text>
        </g>
      `;
    } else {
      // Primary Signature Layout:
      // - Geometric Gift cleanly framed in the BOTTOM-RIGHT RED BOX (x=378..512, y=598..732)
      // - Editorial info cleanly arranged in the BOTTOM-LEFT white area (x=166..356, y=628..732) — zero overlap with tree!
      const boxX = 378;
      const boxY = 598;
      const boxSize = 134;

      const giftBoxContent = gift
        ? `
          <!-- Clean minimalist vermilion red frame for the geometric gift -->
          <rect x="${boxX}" y="${boxY}" width="${boxSize}" height="${boxSize}" rx="2" fill="${t.paper}" fill-opacity="0.72" stroke="${t.red}" stroke-width="1.2"/>
          <rect x="${boxX + 4}" y="${boxY + 4}" width="${boxSize - 8}" height="${boxSize - 8}" rx="1" fill="none" stroke="${t.red}" stroke-width="0.5" opacity="0.35"/>
          <text x="${boxX}" y="${boxY - 7}" font-family="${fontSans}" font-size="8.5" font-weight="500" fill="${t.red}" letter-spacing="2.2">GIFT</text>
          <svg x="${boxX + 6}" y="${boxY + 6}" width="${boxSize - 12}" height="${boxSize - 12}" viewBox="0 0 160 160" pointer-events="none">
            ${gift.renderSvg(t, `${idPrefix}-gift`)}
          </svg>
        `
        : interactive
          ? `
            <!-- Subtle inviting red frame before Name & Interest are entered -->
            <rect x="${boxX}" y="${boxY}" width="${boxSize}" height="${boxSize}" rx="2" fill="${t.paper}" fill-opacity="0.45" stroke="${t.red}" stroke-width="1" stroke-dasharray="4 4" opacity="0.65"/>
            <text x="${boxX + boxSize / 2}" y="${boxY + boxSize / 2 - 4}" text-anchor="middle" font-family="${fontSans}" font-size="9" font-weight="500" fill="${t.red}" letter-spacing="2" opacity="0.7">GIFT ZONE</text>
            <text x="${boxX + boxSize / 2}" y="${boxY + boxSize / 2 + 16}" text-anchor="middle" font-family="${fontTC}" font-size="10.5" font-weight="300" fill="${t.muted}" letter-spacing="1" opacity="0.8">填寫資料後放入禮物</text>
          `
          : '';

      // Bottom-left info column: only renders fields that have content, cleanly aligned without touching the tree
      const hasInfo = Boolean(name || interest || gift);
      let infoLines = '';
      if (hasInfo) {
        let curY = 632;
        infoLines += `<line x1="168" y1="${curY}" x2="206" y2="${curY}" stroke="${t.red}" stroke-width="1.15"/>`;
        infoLines += `<circle cx="212" cy="${curY}" r="2" fill="${t.red}"/>`;
        curY += 20;

        if (name) {
          infoLines += `<text x="168" y="${curY}" font-family="${fontSans}" font-size="8.5" font-weight="500" fill="${t.muted}" letter-spacing="2.2">FOR</text>`;
          curY += 24;
          infoLines += `<text x="168" y="${curY}" font-family="${fontTC}" font-size="21" font-weight="300" fill="${t.ink}" letter-spacing="1.6">${escapeXml(name)}</text>`;
          curY += 22;
        }

        if (gift) {
          infoLines += `<text x="168" y="${curY}" font-family="${fontTC}" font-size="13.5" font-weight="400" fill="${t.red}" letter-spacing="1.1">${escapeXml(gift.name)}</text>`;
          curY += 16;
          infoLines += `<text x="168" y="${curY}" font-family="${fontSans}" font-size="8.5" font-weight="400" fill="${t.green}" letter-spacing="1.4">${escapeXml(gift.en.toUpperCase())}</text>`;
          curY += 17;
        }

        if (interest) {
          infoLines += `<text x="168" y="${curY}" font-family="${fontTC}" font-size="10.5" font-weight="300" fill="${t.muted}" letter-spacing="0.8">興趣 · ${escapeXml(interest)}</text>`;
        }
      }

      giftAndInfoSvg = `
        <g pointer-events="none">
          ${infoLines}
          ${giftBoxContent}
        </g>
      `;
    }

    // 5. Render user-added decorative elements (baubles, stars, snowflakes, lights, etc.)
    const decosSvg = decorations
      .map((d, idx) => {
        const asset = Deco.getAssetById(d.assetId);
        const col = Deco.resolveColor(d.colorKey, t);
        const isSelected = selectedItem && selectedItem.type === 'deco' && selectedItem.id === d.uid;
        const interactiveAttrs = interactive
          ? `class="canvas-draggable canvas-deco${isSelected ? ' is-selected' : ''}" data-item-type="deco" data-item-id="${escapeXml(d.uid)}"`
          : '';
        const selectionRing = isSelected
          ? `<circle cx="0" cy="0" r="34" fill="none" stroke="#1E78D6" stroke-width="1.25" stroke-dasharray="4 3" pointer-events="none"/>`
          : '';

        return `
          <g transform="translate(${d.x}, ${d.y}) rotate(${d.rotation}) scale(${d.scale})" ${interactiveAttrs}>
            <!-- Invisible hit area so thin line ornaments are effortless to grab -->
            <circle cx="0" cy="0" r="26" fill="transparent"/>
            ${asset.render(col, `${idPrefix}-d${idx}`)}
            ${selectionRing}
          </g>
        `;
      })
      .join('');

    return `
      <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 595 842" width="595" height="842" class="postcard-svg${interactive ? ' is-interactive' : ''}">
        <defs>
          <linearGradient id="${idPrefix}-bg-peach" x1="0%" y1="50%" x2="72%" y2="50%">
            <stop offset="0%" stop-color="${t.peachStart}"/>
            <stop offset="44%" stop-color="${t.peachMid}"/>
            <stop offset="100%" stop-color="${t.bgEnd || t.paper}"/>
          </linearGradient>

          <linearGradient id="${idPrefix}-panel-silver" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${t.panelLeft || t.paper}"/>
            <stop offset="42%" stop-color="${t.panelLeft || t.paper}"/>
            <stop offset="100%" stop-color="${t.panelRight}"/>
          </linearGradient>

          <linearGradient id="${idPrefix}-green-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${t.paper}"/>
            <stop offset="22%" stop-color="${t.greenSoft || '#C8DEC8'}"/>
            <stop offset="56%" stop-color="${t.green}"/>
            <stop offset="100%" stop-color="${t.greenDeep}"/>
          </linearGradient>

          <linearGradient id="${idPrefix}-red-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${t.red}"/>
            <stop offset="48%" stop-color="${t.red}" stop-opacity="0.88"/>
            <stop offset="80%" stop-color="${t.peachSoft}"/>
            <stop offset="100%" stop-color="${t.paper}"/>
          </linearGradient>

          <linearGradient id="${idPrefix}-peach-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${t.peach}"/>
            <stop offset="65%" stop-color="${t.peachSoft}"/>
            <stop offset="100%" stop-color="${t.paper}"/>
          </linearGradient>

          <linearGradient id="${idPrefix}-frame-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${t.frameLeft || t.ink}"/>
            <stop offset="55%" stop-color="${t.ink}"/>
            <stop offset="100%" stop-color="${t.ink}"/>
          </linearGradient>
        </defs>

        <!-- Base full-bleed peach-to-white backdrop -->
        <rect x="0" y="0" width="595" height="842" fill="url(#${idPrefix}-bg-peach)" data-canvas-bg="1"/>

        <!-- Overlapping inset white-to-silver rectangular panel -->
        <rect x="149" y="184" width="446" height="568" fill="url(#${idPrefix}-panel-silver)" data-canvas-bg="1"/>

        <!-- Adjustable Christmas Tree Ovals -->
        ${treeSvg}

        <!-- Iconic geometric 「聖」「誕」 -->
        ${shengAndDan}

        <!-- User-added geometric ornaments (baubles, stars, lights, snowflakes...) -->
        ${decosSvg}

        <!-- Bottom-right red-framed geometric gift & bottom-left unobstructed editorial info -->
        ${giftAndInfoSvg}

        <!-- Framing hairlines, curved Merry Christmas & signature -->
        ${headerAndFrame}
      </svg>
    `;
  }

  /**
   * Render Back of the Christmas Postcard (595 x 842 SVG)
   * Clean when fields are empty, populates smoothly as the user writes.
   */
  function renderBack(state, idPrefix = 'cb') {
    const t = THEMES[state.theme] || THEMES.classic;
    const gift = state.gift || null;
    const name = (state.name || '').trim();
    const interest = (state.interest || '').trim();
    const sender = (state.sender || '').trim();
    const message = (state.message || '').trim();
    const showGiftStamp = state.showGiftStamp !== false;

    const fontSans = `'Montserrat', 'Avenir Next', 'Helvetica Neue', sans-serif`;
    const fontTC = `'Noto Sans TC', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', sans-serif`;

    const ruleYs = [496, 552, 608, 664, 720, 776];
    const rulesSvg = ruleYs
      .map(
        (y) => `<line x1="54" y1="${y}" x2="541" y2="${y}" stroke="${t.ruleLine}" stroke-width="0.95" opacity="0.86"/>`
      )
      .join('');

    const wrappedLines = wrapPostcardLines(message, 25, 3);

    const stampContent =
      showGiftStamp && gift
        ? `
          <svg x="441" y="70" width="86" height="86" viewBox="0 0 160 160">
            ${gift.renderSvg(t, `${idPrefix}-stamp`)}
          </svg>
          <text x="484" y="176" text-anchor="middle" font-family="${fontSans}" font-size="8.5" font-weight="500" fill="${t.ink}" letter-spacing="2">XMAS · 2026</text>
          <text x="484" y="190" text-anchor="middle" font-family="${fontTC}" font-size="8.5" font-weight="300" fill="${t.muted}" letter-spacing="1">${escapeXml(gift.name)}</text>
          <path d="M388 106 Q400 100 412 106 T436 106" fill="none" stroke="${t.ink}" stroke-width="0.85" opacity="0.4"/>
          <path d="M388 115 Q400 109 412 115 T436 115" fill="none" stroke="${t.ink}" stroke-width="0.85" opacity="0.4"/>
          <path d="M388 124 Q400 118 412 124 T436 124" fill="none" stroke="${t.ink}" stroke-width="0.85" opacity="0.4"/>
        `
        : '';

    const headerSubtitle = gift
      ? `專屬禮物：${gift.name}${interest ? `（為「${interest}」挑選）` : ''}`
      : '';

    return `
      <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 595 842" width="595" height="842" class="postcard-svg">
        <defs>
          <linearGradient id="${idPrefix}-back-bg" x1="0%" y1="50%" x2="88%" y2="50%">
            <stop offset="0%" stop-color="${t.backGray}"/>
            <stop offset="55%" stop-color="#F6F7F8"/>
            <stop offset="100%" stop-color="${t.paper}"/>
          </linearGradient>

          <linearGradient id="${idPrefix}-tl-green" x1="15%" y1="85%" x2="80%" y2="10%">
            <stop offset="0%" stop-color="${t.greenDeep}"/>
            <stop offset="48%" stop-color="${t.green}"/>
            <stop offset="86%" stop-color="${t.greenSoft || '#C6D8C3'}"/>
            <stop offset="100%" stop-color="${t.paper}"/>
          </linearGradient>

          <linearGradient id="${idPrefix}-br-red" x1="10%" y1="85%" x2="90%" y2="15%">
            <stop offset="0%" stop-color="${t.red}"/>
            <stop offset="52%" stop-color="${t.red}" stop-opacity="0.88"/>
            <stop offset="85%" stop-color="${t.peachSoft}"/>
            <stop offset="100%" stop-color="${t.paper}"/>
          </linearGradient>

          <clipPath id="${idPrefix}-clip-card">
            <rect x="0" y="0" width="595" height="842"/>
          </clipPath>
        </defs>

        <g clip-path="url(#${idPrefix}-clip-card)">
          <rect x="0" y="0" width="595" height="842" fill="url(#${idPrefix}-back-bg)"/>

          <!-- Top-left cropped pine-green gradient ellipse -->
          <ellipse cx="-24" cy="48" rx="188" ry="316" transform="rotate(14 -24 48)" fill="url(#${idPrefix}-tl-green)"/>

          <!-- Bottom-right cropped vermilion-red gradient circle -->
          <circle cx="556" cy="842" r="112" fill="url(#${idPrefix}-br-red)"/>

          <!-- Top-right stamp box -->
          <rect x="428" y="56" width="112" height="142" fill="none" stroke="${t.ink}" stroke-width="1.05"/>
          ${stampContent}

          ${
            headerSubtitle
              ? `
                <text x="54" y="424" font-family="${fontSans}" font-size="10" font-weight="500" fill="${t.muted}" letter-spacing="2.4">MERRY CHRISTMAS · PERSONALIZED GIFT CARD</text>
                <text x="54" y="448" font-family="${fontTC}" font-size="13" font-weight="300" fill="${t.green}" letter-spacing="1.2">${escapeXml(headerSubtitle)}</text>
              `
              : ''
          }

          <!-- 6 signature rose-magenta writing lines -->
          ${rulesSvg}

          ${
            name
              ? `<text x="58" y="485" font-family="${fontTC}" font-size="17.5" font-weight="400" fill="${t.ink}" letter-spacing="1.4">Dear ${escapeXml(name)}，</text>`
              : ''
          }

          ${wrappedLines
            .map(
              (line, idx) =>
                `<text x="58" y="${541 + idx * 56}" font-family="${fontTC}" font-size="15.5" font-weight="300" fill="${t.ink}" letter-spacing="1.2">${escapeXml(line)}</text>`
            )
            .join('')}

          ${
            gift
              ? `<text x="58" y="709" font-family="${fontTC}" font-size="13.5" font-weight="300" fill="${t.muted}" letter-spacing="1">願這份「${escapeXml(gift.name)}」陪你閃耀整個冬日季節。</text>`
              : ''
          }

          ${
            name || message || sender || gift
              ? `<text x="58" y="765" font-family="${fontSans}" font-size="12.5" font-weight="400" fill="${t.muted}" letter-spacing="1.6">Merry Christmas &amp; Happy Holidays</text>`
              : ''
          }

          ${
            sender
              ? `<text x="454" y="765" text-anchor="end" font-family="${fontSans}" font-size="14.5" font-weight="400" fill="${t.ink}" letter-spacing="1.4">— ${escapeXml(sender)}</text>`
              : ''
          }
        </g>
      </svg>
    `;
  }

  return {
    THEMES,
    renderFront,
    renderBack,
  };
})();
