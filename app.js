/**
 * Interactive Online Christmas Card Editor Controller
 * - Clean empty default state (no pre-filled personal info)
 * - Direct SVG drag & drop for both Christmas tree ellipses and decorative ornaments
 * - 16-asset minimalist ornament library + tree layer sculptor
 * - 6 dramatic high-contrast color palettes
 * - Dedicated Front/Back PNG & Front/Back SVG exports
 */

(function () {
  const { INTEREST_CHIPS, GIFTS, recommendGift, getGiftById, renderStandalonePreview } = window.ChristmasGifts;
  const { DECO_COLORS, ASSETS, createDefaultTreeLayers, getAssetById, renderAssetThumbnail, createFestivePreset } =
    window.ChristmasDecorations;
  const { THEMES, renderFront, renderBack } = window.CardRenderer;

  const TREE_FILL_OPTIONS = [
    { key: 'red-solid', label: '實心主紅' },
    { key: 'green-solid', label: '實心主綠' },
    { key: 'green-grad', label: '漸層綠' },
    { key: 'red-grad', label: '漸層紅' },
    { key: 'peach-grad', label: '漸層暖調' },
    { key: 'gold-solid', label: '香檳金' },
  ];

  // Clean empty initial state so users fill in their own info
  const state = {
    name: '',
    interest: '',
    sender: '',
    layout: 'tree-gift',
    theme: 'classic',
    showGiftStamp: true,
    view: 'front',
    panelTab: 'info',
    shuffleOffset: 0,
    manualGiftId: null,
    customMessage: null, // null means auto-sync once user enters info
    matched: null,
    // Editable tree & decorative elements
    treeSpread: 1,
    treeTilt: 0,
    treeOffsetY: 0,
    treeLayers: createDefaultTreeLayers(),
    decorations: [],
    selectedItem: null, // { type: 'deco' | 'tree', id: string } | null
  };

  let uidCounter = 1;
  function nextUid(prefix) {
    uidCounter += 1;
    return `${prefix}-${Date.now()}-${uidCounter}`;
  }

  // DOM References
  const el = {
    inputName: document.getElementById('inputName'),
    inputInterest: document.getElementById('inputInterest'),
    inputSender: document.getElementById('inputSender'),
    inputMessage: document.getElementById('inputMessage'),
    interestChips: document.getElementById('interestChips'),
    auraBadge: document.getElementById('auraBadge'),
    giftEmptyState: document.getElementById('giftEmptyState'),
    matchedGiftCard: document.getElementById('matchedGiftCard'),
    giftPreviewThumb: document.getElementById('giftPreviewThumb'),
    giftNameDisplay: document.getElementById('giftNameDisplay'),
    giftCategoryDisplay: document.getElementById('giftCategoryDisplay'),
    giftEnDisplay: document.getElementById('giftEnDisplay'),
    giftReasonDisplay: document.getElementById('giftReasonDisplay'),
    btnShuffleGift: document.getElementById('btnShuffleGift'),
    btnToggleCatalog: document.getElementById('btnToggleCatalog'),
    giftCatalogDrawer: document.getElementById('giftCatalogDrawer'),
    // Tree & Decor controls
    assetLibraryGrid: document.getElementById('assetLibraryGrid'),
    btnApplyPreset: document.getElementById('btnApplyPreset'),
    btnClearDecos: document.getElementById('btnClearDecos'),
    rangeTreeSpread: document.getElementById('rangeTreeSpread'),
    valTreeSpread: document.getElementById('valTreeSpread'),
    rangeTreeTilt: document.getElementById('rangeTreeTilt'),
    valTreeTilt: document.getElementById('valTreeTilt'),
    rangeTreeOffsetY: document.getElementById('rangeTreeOffsetY'),
    valTreeOffsetY: document.getElementById('valTreeOffsetY'),
    btnAddTreeLayer: document.getElementById('btnAddTreeLayer'),
    btnResetTree: document.getElementById('btnResetTree'),
    // Inspector
    selectedInspector: document.getElementById('selectedInspector'),
    inspectorTitle: document.getElementById('inspectorTitle'),
    btnDeselect: document.getElementById('btnDeselect'),
    decoInspectorBody: document.getElementById('decoInspectorBody'),
    rangeDecoScale: document.getElementById('rangeDecoScale'),
    valDecoScale: document.getElementById('valDecoScale'),
    rangeDecoRotate: document.getElementById('rangeDecoRotate'),
    valDecoRotate: document.getElementById('valDecoRotate'),
    decoColorSwatches: document.getElementById('decoColorSwatches'),
    btnDecoFront: document.getElementById('btnDecoFront'),
    btnDecoDuplicate: document.getElementById('btnDecoDuplicate'),
    btnDecoDelete: document.getElementById('btnDecoDelete'),
    treeInspectorBody: document.getElementById('treeInspectorBody'),
    rangeLayerRx: document.getElementById('rangeLayerRx'),
    valLayerRx: document.getElementById('valLayerRx'),
    rangeLayerRy: document.getElementById('rangeLayerRy'),
    valLayerRy: document.getElementById('valLayerRy'),
    rangeLayerAngle: document.getElementById('rangeLayerAngle'),
    valLayerAngle: document.getElementById('valLayerAngle'),
    treeFillOptions: document.getElementById('treeFillOptions'),
    toggleLayerStroke: document.getElementById('toggleLayerStroke'),
    btnTreeLayerDelete: document.getElementById('btnTreeLayerDelete'),
    // Style & Export
    themeSwatches: document.getElementById('themeSwatches'),
    toggleGiftStamp: document.getElementById('toggleGiftStamp'),
    btnAutoMessage: document.getElementById('btnAutoMessage'),
    singleStage: document.getElementById('singleStage'),
    spreadStage: document.getElementById('spreadStage'),
    flipCard: document.getElementById('flipCard'),
    cardFrontMount: document.getElementById('cardFrontMount'),
    cardBackMount: document.getElementById('cardBackMount'),
    spreadFrontMount: document.getElementById('spreadFrontMount'),
    spreadBackMount: document.getElementById('spreadBackMount'),
    btnFlipCard: document.getElementById('btnFlipCard'),
    btnDownloadFrontPng: document.getElementById('btnDownloadFrontPng'),
    btnDownloadBackPng: document.getElementById('btnDownloadBackPng'),
    btnDownloadFrontSvg: document.getElementById('btnDownloadFrontSvg'),
    btnDownloadBackSvg: document.getElementById('btnDownloadBackSvg'),
    btnShareLink: document.getElementById('btnShareLink'),
    btnPrint: document.getElementById('btnPrint'),
    printSheets: document.getElementById('printSheets'),
    toast: document.getElementById('toast'),
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2500);
  }

  /**
   * Load optional shared card parameters from URL
   */
  function loadFromUrl() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('name')) state.name = params.get('name');
    if (params.has('interest')) state.interest = params.get('interest');
    if (params.has('sender')) state.sender = params.get('sender');
    if (params.has('layout') && ['tree-gift', 'gift-focus'].includes(params.get('layout'))) {
      state.layout = params.get('layout');
    }
    if (params.has('theme') && THEMES[params.get('theme')]) {
      state.theme = params.get('theme');
    }
    if (params.has('gift')) state.manualGiftId = params.get('gift');
    if (params.has('msg')) state.customMessage = params.get('msg');
    if (params.has('stamp')) state.showGiftStamp = params.get('stamp') !== '0';
    if (params.has('view') && ['front', 'back', 'spread'].includes(params.get('view'))) {
      state.view = params.get('view');
    }
    if (params.has('tab') && ['info', 'decor', 'style'].includes(params.get('tab'))) {
      state.panelTab = params.get('tab');
    }
    if (params.get('preset') === '1') {
      state.decorations = createFestivePreset();
    }
    if (params.has('decos')) {
      try {
        const parsed = JSON.parse(params.get('decos'));
        if (Array.isArray(parsed)) {
          state.decorations = parsed.slice(0, 30).map((d) => ({
            uid: nextUid('d'),
            assetId: d.a || 'bauble-gradient',
            x: Number(d.x) || 298,
            y: Number(d.y) || 380,
            scale: Number(d.s) || 1,
            rotation: Number(d.r) || 0,
            colorKey: d.c || 'red',
          }));
        }
      } catch {
        // ignore malformed decos
      }
    }
  }

  /**
   * Resolve matched gift ONLY when user has typed Name/Interest OR manually selected a gift
   */
  function resolveMatch() {
    const hasName = state.name.trim().length > 0;
    const hasInterest = state.interest.trim().length > 0;

    if (!hasName && !hasInterest && !state.manualGiftId) {
      state.matched = null;
      return;
    }

    const rec = recommendGift(state.name, state.interest, state.shuffleOffset);
    if (state.manualGiftId) {
      const manualGift = getGiftById(state.manualGiftId);
      const displayName = state.name.trim() || '摯友';
      const displayInterest = state.interest.trim() || manualGift.category;
      state.matched = {
        ...rec,
        gift: manualGift,
        reason: manualGift.reasonTemplate(displayName, displayInterest),
        defaultMessage: `${manualGift.messageTemplate(displayName, displayInterest)}\n${rec.aura.tone}`,
      };
    } else {
      state.matched = rec;
    }
  }

  /**
   * Build 6 dramatic palette swatches dynamically from CardRenderer.THEMES
   */
  function renderThemeSwatches() {
    el.themeSwatches.innerHTML = '';
    Object.entries(THEMES).forEach(([key, t]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn' + (state.theme === key ? ' active' : '');
      btn.dataset.theme = key;
      btn.innerHTML = `
        <span class="swatch-strip">
          <i style="background:${t.peachStart}"></i>
          <i style="background:${t.red}"></i>
          <i style="background:${t.green}"></i>
          <i style="background:${t.panelRight}"></i>
        </span>
        <span>${t.name}</span>
      `;
      btn.addEventListener('click', () => {
        state.theme = key;
        renderAssetLibrary();
        updateAll();
      });
      el.themeSwatches.appendChild(btn);
    });
  }

  /**
   * Render interest quick-select chips
   */
  function renderChips() {
    el.interestChips.innerHTML = '';
    INTEREST_CHIPS.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'interest-chip' + (state.interest.trim() === chip ? ' active' : '');
      btn.textContent = chip;
      btn.addEventListener('click', () => {
        state.interest = chip;
        state.manualGiftId = null;
        state.shuffleOffset = 0;
        el.inputInterest.value = chip;
        updateAll();
      });
      el.interestChips.appendChild(btn);
    });
  }

  /**
   * Render 20-item Gift Catalog drawer
   */
  function renderCatalog() {
    const palette = THEMES[state.theme] || THEMES.classic;
    el.giftCatalogDrawer.innerHTML = '';
    GIFTS.forEach((gift, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isActive = Boolean(state.matched && state.matched.gift.id === gift.id);
      btn.className = 'catalog-item' + (isActive ? ' active' : '');
      btn.innerHTML = `${renderStandalonePreview(gift, palette, `cat-${idx}`)}<span>${gift.name}</span>`;
      btn.addEventListener('click', () => {
        state.manualGiftId = gift.id;
        updateAll();
        showToast(`已將右下角禮物切換為「${gift.name}」`);
      });
      el.giftCatalogDrawer.appendChild(btn);
    });
  }

  /**
   * Render 16-item Geometric Decorative Asset Library
   */
  function renderAssetLibrary() {
    const theme = THEMES[state.theme] || THEMES.classic;
    el.assetLibraryGrid.innerHTML = '';
    ASSETS.forEach((asset, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'asset-card';
      btn.title = `點擊加入「${asset.name}」到聖誕樹`;
      btn.innerHTML = `${renderAssetThumbnail(asset, theme, `lib-${idx}`)}<span>${asset.name}</span>`;
      btn.addEventListener('click', () => addDecoration(asset));
      el.assetLibraryGrid.appendChild(btn);
    });
  }

  /**
   * Drop a new ornament near the tree center with gentle staggered offset so repeated clicks never stack invisibly
   */
  function addDecoration(asset) {
    const count = state.decorations.length;
    const jitterX = ((count * 37) % 150) - 75;
    const jitterY = ((count * 43) % 160) - 80;
    const newDeco = {
      uid: nextUid('deco'),
      assetId: asset.id,
      x: Math.round(300 + jitterX),
      y: Math.round(395 + jitterY),
      scale: asset.defaultScale || 1,
      rotation: 0,
      colorKey: asset.defaultColor || 'red',
    };
    state.decorations.push(newDeco);
    state.selectedItem = { type: 'deco', id: newDeco.uid };
    if (state.view === 'back') state.view = 'front';
    updateAll();
    showToast(`已加入「${asset.name}」，可直接在賀卡上拖曳擺放`);
  }

  /**
   * Add a new tilted geometric ellipse layer to the Christmas tree
   */
  function addTreeLayer() {
    const fills = ['green-solid', 'red-solid', 'green-grad', 'red-grad', 'peach-grad', 'gold-solid'];
    const idx = state.treeLayers.length;
    const newLayer = {
      id: nextUid('tree'),
      label: `自訂樹層 #${idx + 1}`,
      cx: idx % 2 === 0 ? 255 : 350,
      cy: Math.min(545, 290 + (idx % 5) * 52),
      rx: 108,
      ry: 32,
      angle: idx % 2 === 0 ? -12 : 8,
      fillType: fills[idx % fills.length],
      hasOffsetStroke: idx % 2 === 1,
      glyph: '',
    };
    state.treeLayers.push(newLayer);
    state.selectedItem = { type: 'tree', id: newLayer.id };
    if (state.view === 'back') state.view = 'front';
    updateAll();
    showToast('已新增一個樹葉橢圓，可直接拖曳位置或調整角度');
  }

  /**
   * Sync contextual Selected Item Inspector UI
   */
  function syncInspector() {
    if (!state.selectedItem) {
      el.selectedInspector.classList.add('hidden');
      el.decoInspectorBody.classList.add('hidden');
      el.treeInspectorBody.classList.add('hidden');
      return;
    }

    if (state.selectedItem.type === 'deco') {
      const deco = state.decorations.find((d) => d.uid === state.selectedItem.id);
      if (!deco) {
        state.selectedItem = null;
        el.selectedInspector.classList.add('hidden');
        return;
      }
      const asset = getAssetById(deco.assetId);
      el.selectedInspector.classList.remove('hidden');
      el.decoInspectorBody.classList.remove('hidden');
      el.treeInspectorBody.classList.add('hidden');
      el.inspectorTitle.textContent = `編輯裝飾：${asset.name}`;

      el.rangeDecoScale.value = deco.scale;
      el.valDecoScale.textContent = `${Math.round(deco.scale * 100)}%`;
      el.rangeDecoRotate.value = deco.rotation;
      el.valDecoRotate.textContent = `${deco.rotation}°`;

      el.decoColorSwatches.innerHTML = '';
      DECO_COLORS.forEach((c) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mini-color-btn' + (deco.colorKey === c.key ? ' active' : '');
        btn.style.background = c.hex;
        btn.title = c.label;
        btn.addEventListener('click', () => {
          deco.colorKey = c.key;
          renderVisuals();
          syncInspector();
        });
        el.decoColorSwatches.appendChild(btn);
      });
    } else if (state.selectedItem.type === 'tree') {
      const layer = state.treeLayers.find((l) => l.id === state.selectedItem.id);
      if (!layer) {
        state.selectedItem = null;
        el.selectedInspector.classList.add('hidden');
        return;
      }
      el.selectedInspector.classList.remove('hidden');
      el.decoInspectorBody.classList.add('hidden');
      el.treeInspectorBody.classList.remove('hidden');
      el.inspectorTitle.textContent = `編輯聖誕樹：${layer.label}`;

      el.rangeLayerRx.value = layer.rx;
      el.valLayerRx.textContent = String(layer.rx);
      el.rangeLayerRy.value = layer.ry;
      el.valLayerRy.textContent = String(layer.ry);
      el.rangeLayerAngle.value = layer.angle;
      el.valLayerAngle.textContent = `${layer.angle}°`;
      el.toggleLayerStroke.checked = Boolean(layer.hasOffsetStroke);

      el.treeFillOptions.innerHTML = '';
      TREE_FILL_OPTIONS.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fill-pill' + (layer.fillType === opt.key ? ' active' : '');
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          layer.fillType = opt.key;
          renderVisuals();
          syncInspector();
        });
        el.treeFillOptions.appendChild(btn);
      });
    }
  }

  /**
   * Switch left panel tabs
   */
  function setPanelTab(tabName) {
    state.panelTab = tabName;
    document.querySelectorAll('.panel-tab[data-panel-tab]').forEach((btn) => {
      const active = btn.dataset.panelTab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.panel-tab-pane[data-pane]').forEach((pane) => {
      pane.classList.toggle('hidden', pane.dataset.pane !== tabName);
    });
  }

  /**
   * Sync all form inputs & active button states
   */
  function syncControls() {
    if (document.activeElement !== el.inputName) el.inputName.value = state.name;
    if (document.activeElement !== el.inputInterest) el.inputInterest.value = state.interest;
    if (document.activeElement !== el.inputSender) el.inputSender.value = state.sender;

    const activeMessage =
      state.customMessage !== null
        ? state.customMessage
        : state.matched
          ? state.matched.defaultMessage
          : '';
    if (document.activeElement !== el.inputMessage) {
      el.inputMessage.value = activeMessage;
    }

    el.toggleGiftStamp.checked = state.showGiftStamp;

    // Tree global sliders
    el.rangeTreeSpread.value = state.treeSpread;
    el.valTreeSpread.textContent = `${Math.round(state.treeSpread * 100)}%`;
    el.rangeTreeTilt.value = state.treeTilt;
    el.valTreeTilt.textContent = `${state.treeTilt}°`;
    el.rangeTreeOffsetY.value = state.treeOffsetY;
    el.valTreeOffsetY.textContent = `${state.treeOffsetY}`;

    setPanelTab(state.panelTab);

    // Chip highlight
    el.interestChips.querySelectorAll('.interest-chip').forEach((chipBtn) => {
      chipBtn.classList.toggle('active', chipBtn.textContent === state.interest.trim());
    });

    // Layout buttons
    document.querySelectorAll('.seg-btn[data-layout]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.layout === state.layout);
    });

    // Theme swatches
    el.themeSwatches.querySelectorAll('.swatch-btn[data-theme]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === state.theme);
    });

    // View tabs
    document.querySelectorAll('.view-tab[data-view]').forEach((btn) => {
      const isActive = btn.dataset.view === state.view;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    if (state.view === 'spread') {
      el.singleStage.classList.add('hidden');
      el.spreadStage.classList.remove('hidden');
      el.btnFlipCard.classList.add('hidden');
    } else {
      el.singleStage.classList.remove('hidden');
      el.spreadStage.classList.add('hidden');
      el.btnFlipCard.classList.remove('hidden');
      el.flipCard.classList.toggle('is-flipped', state.view === 'back');
    }

    syncInspector();
  }

  /**
   * Build unified render state object
   */
  function buildRenderState() {
    const gift = state.matched ? state.matched.gift : null;
    const defaultMessage = state.matched ? state.matched.defaultMessage : '';
    return {
      name: state.name,
      interest: state.interest,
      sender: state.sender,
      layout: state.layout,
      theme: state.theme,
      showGiftStamp: state.showGiftStamp,
      gift,
      message: state.customMessage !== null ? state.customMessage : defaultMessage,
      treeSpread: state.treeSpread,
      treeTilt: state.treeTilt,
      treeOffsetY: state.treeOffsetY,
      treeLayers: state.treeLayers,
      decorations: state.decorations,
      selectedItem: state.selectedItem,
    };
  }

  /**
   * Render Gift Match Card & Front/Back SVG Postcards
   */
  function renderVisuals() {
    const palette = THEMES[state.theme] || THEMES.classic;

    if (state.matched) {
      const { gift, aura, reason } = state.matched;
      el.giftEmptyState.classList.add('hidden');
      el.matchedGiftCard.classList.remove('hidden');
      el.btnShuffleGift.classList.remove('hidden');
      el.auraBadge.classList.remove('hidden');
      el.auraBadge.textContent = `${aura.label}氣質`;
      el.giftPreviewThumb.innerHTML = renderStandalonePreview(gift, palette, 'thumb');
      el.giftNameDisplay.textContent = gift.name;
      el.giftCategoryDisplay.textContent = gift.category;
      el.giftEnDisplay.textContent = gift.en;
      el.giftReasonDisplay.textContent = reason;
    } else {
      el.giftEmptyState.classList.remove('hidden');
      el.matchedGiftCard.classList.add('hidden');
      el.btnShuffleGift.classList.add('hidden');
      el.auraBadge.classList.add('hidden');
    }

    const renderState = buildRenderState();

    // Front main stage is interactive (supports dragging tree layers & ornaments)
    el.cardFrontMount.innerHTML = renderFront(renderState, 'front-main', { interactive: true });
    el.cardBackMount.innerHTML = renderBack(renderState, 'back-main');

    if (state.view === 'spread') {
      el.spreadFrontMount.innerHTML = renderFront(renderState, 'front-spread', { interactive: false });
      el.spreadBackMount.innerHTML = renderBack(renderState, 'back-spread');
    }

    if (!el.giftCatalogDrawer.classList.contains('hidden')) {
      renderCatalog();
    }
  }

  function updateAll() {
    resolveMatch();
    syncControls();
    renderVisuals();
  }

  /**
   * Direct Pointer Dragging & Selection on the Interactive Front SVG Canvas
   */
  let dragContext = null;

  function clientToSvgPoint(svg, clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const transformed = pt.matrixTransform(ctm.inverse());
    return { x: transformed.x, y: transformed.y };
  }

  function initCanvasInteractions() {
    el.cardFrontMount.addEventListener('pointerdown', (e) => {
      if (state.view !== 'front') return;
      const svg = el.cardFrontMount.querySelector('svg');
      if (!svg) return;

      const targetGroup = e.target.closest('[data-item-type]');
      if (!targetGroup) {
        if (state.selectedItem) {
          state.selectedItem = null;
          syncInspector();
          renderVisuals();
        }
        return;
      }

      const itemType = targetGroup.dataset.itemType;
      const itemId = targetGroup.dataset.itemId;
      const svgPt = clientToSvgPoint(svg, e.clientX, e.clientY);

      state.selectedItem = { type: itemType, id: itemId };
      // Automatically switch to the Tree & Decor tab so the contextual inspector is right at hand
      if (state.panelTab !== 'decor') {
        setPanelTab('decor');
      }

      if (itemType === 'deco') {
        const deco = state.decorations.find((d) => d.uid === itemId);
        if (!deco) return;
        dragContext = {
          type: 'deco',
          item: deco,
          offsetX: svgPt.x - deco.x,
          offsetY: svgPt.y - deco.y,
        };
      } else if (itemType === 'tree') {
        const layer = state.treeLayers.find((l) => l.id === itemId);
        if (!layer) return;
        dragContext = {
          type: 'tree',
          item: layer,
          offsetX: svgPt.x - layer.cx,
          offsetY: svgPt.y - layer.cy,
        };
      }

      syncInspector();
      renderVisuals();
      e.preventDefault();
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragContext) return;
      const svg = el.cardFrontMount.querySelector('svg');
      if (!svg) return;
      const svgPt = clientToSvgPoint(svg, e.clientX, e.clientY);
      const nextX = Math.max(20, Math.min(575, Math.round(svgPt.x - dragContext.offsetX)));
      const nextY = Math.max(20, Math.min(820, Math.round(svgPt.y - dragContext.offsetY)));

      if (dragContext.type === 'deco') {
        dragContext.item.x = nextX;
        dragContext.item.y = nextY;
      } else if (dragContext.type === 'tree') {
        dragContext.item.cx = nextX;
        dragContext.item.cy = nextY;
      }
      renderVisuals();
    });

    window.addEventListener('pointerup', () => {
      dragContext = null;
    });

    // Keyboard Delete / Backspace removes selected ornament
    window.addEventListener('keydown', (e) => {
      if (!state.selectedItem || state.selectedItem.type !== 'deco') return;
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        state.decorations = state.decorations.filter((d) => d.uid !== state.selectedItem.id);
        state.selectedItem = null;
        syncInspector();
        renderVisuals();
        showToast('已刪除選取的裝飾');
      }
    });
  }

  /**
   * Clean non-interactive SVG string for PNG, SVG, and Print export
   */
  function getExportSvg(side) {
    const renderState = buildRenderState();
    return side === 'back'
      ? renderBack(renderState, 'exp-back')
      : renderFront(renderState, 'exp-front', { interactive: false });
  }

  function sanitizeFilename(str) {
    return (str || 'card').trim().replace(/[\\/:*?"<>|\s]+/g, '-');
  }

  function exportPng(side) {
    const svgString = getExportSvg(side);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const scale = 3;
      const canvas = document.createElement('canvas');
      canvas.width = 595 * scale;
      canvas.height = 842 * scale;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      const link = document.createElement('a');
      link.download = `${sanitizeFilename(`christmas-card-${state.name || 'custom'}-${side}`)}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast(`已下載${side === 'front' ? '正面' : '背面'}高解析度 PNG`);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast('匯出 PNG 時發生錯誤，建議改下載向量 SVG');
    };

    img.src = url;
  }

  /**
   * Explicit Front or Back SVG download
   */
  function exportSvg(side) {
    const svgString = `<?xml version="1.0" encoding="UTF-8"?>\n${getExportSvg(side).trim()}`;
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `${sanitizeFilename(`christmas-card-${state.name || 'custom'}-${side}`)}.svg`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    showToast(`已下載${side === 'front' ? '正面' : '背面'}向量 SVG`);
  }

  /**
   * Shareable URL encoding card info, theme, gift & placed decorations
   */
  async function copyShareLink() {
    const params = new URLSearchParams();
    if (state.name.trim()) params.set('name', state.name.trim());
    if (state.interest.trim()) params.set('interest', state.interest.trim());
    if (state.sender.trim()) params.set('sender', state.sender.trim());
    params.set('layout', state.layout);
    params.set('theme', state.theme);
    if (state.matched) params.set('gift', state.matched.gift.id);
    if (!state.showGiftStamp) params.set('stamp', '0');
    if (state.customMessage !== null) params.set('msg', state.customMessage);
    if (state.decorations.length > 0) {
      const compact = state.decorations.map((d) => ({
        a: d.assetId,
        x: d.x,
        y: d.y,
        s: d.scale,
        r: d.rotation,
        c: d.colorKey,
      }));
      params.set('decos', JSON.stringify(compact));
    }

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('已複製專屬賀卡分享連結！');
    } catch {
      window.history.replaceState(null, '', `?${params.toString()}`);
      showToast('已更新網址列，可直接複製分享！');
    }
  }

  function printPostcard() {
    el.printSheets.innerHTML = `
      <div class="print-page">${getExportSvg('front')}</div>
      <div class="print-page">${getExportSvg('back')}</div>
    `;
    window.print();
  }

  /**
   * Bind all UI event listeners
   */
  function bindEvents() {
    // Panel navigation tabs
    document.querySelectorAll('.panel-tab[data-panel-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setPanelTab(btn.dataset.panelTab));
    });

    el.inputName.addEventListener('input', (e) => {
      state.name = e.target.value;
      updateAll();
    });

    el.inputInterest.addEventListener('input', (e) => {
      state.interest = e.target.value;
      state.manualGiftId = null;
      state.shuffleOffset = 0;
      updateAll();
    });

    el.inputSender.addEventListener('input', (e) => {
      state.sender = e.target.value;
      renderVisuals();
    });

    el.inputMessage.addEventListener('input', (e) => {
      state.customMessage = e.target.value;
      renderVisuals();
    });

    el.btnAutoMessage.addEventListener('click', () => {
      if (!state.matched) {
        showToast('請先在「資訊與禮物」填寫姓名或興趣喔！');
        return;
      }
      state.customMessage = null;
      updateAll();
      showToast('已套用依姓名與興趣撰寫的祝福文案');
    });

    el.btnShuffleGift.addEventListener('click', () => {
      state.manualGiftId = null;
      state.shuffleOffset += 1;
      updateAll();
      if (state.matched) showToast(`已換上「${state.matched.gift.name}」`);
    });

    el.btnToggleCatalog.addEventListener('click', () => {
      const isHidden = el.giftCatalogDrawer.classList.toggle('hidden');
      el.btnToggleCatalog.setAttribute('aria-expanded', String(!isHidden));
      el.btnToggleCatalog.textContent = isHidden ? '瀏覽全部 20 款幾何禮物 ▾' : '收合幾何禮物清單 ▴';
      if (!isHidden) renderCatalog();
    });

    // Decor preset & clear
    el.btnApplyPreset.addEventListener('click', () => {
      state.decorations = [...state.decorations, ...createFestivePreset()];
      if (state.view === 'back') state.view = 'front';
      updateAll();
      showToast('已為聖誕樹掛上幾何球飾與星星！');
    });

    el.btnClearDecos.addEventListener('click', () => {
      state.decorations = [];
      if (state.selectedItem && state.selectedItem.type === 'deco') state.selectedItem = null;
      updateAll();
      showToast('已清空全部裝飾元件');
    });

    // Global tree sliders & buttons
    el.rangeTreeSpread.addEventListener('input', (e) => {
      state.treeSpread = parseFloat(e.target.value);
      el.valTreeSpread.textContent = `${Math.round(state.treeSpread * 100)}%`;
      renderVisuals();
    });

    el.rangeTreeTilt.addEventListener('input', (e) => {
      state.treeTilt = parseInt(e.target.value, 10);
      el.valTreeTilt.textContent = `${state.treeTilt}°`;
      renderVisuals();
    });

    el.rangeTreeOffsetY.addEventListener('input', (e) => {
      state.treeOffsetY = parseInt(e.target.value, 10);
      el.valTreeOffsetY.textContent = `${state.treeOffsetY}`;
      renderVisuals();
    });

    el.btnAddTreeLayer.addEventListener('click', addTreeLayer);

    el.btnResetTree.addEventListener('click', () => {
      state.treeSpread = 1;
      state.treeTilt = 0;
      state.treeOffsetY = 0;
      state.treeLayers = createDefaultTreeLayers();
      if (state.selectedItem && state.selectedItem.type === 'tree') state.selectedItem = null;
      updateAll();
      showToast('已還原經典原版聖誕樹');
    });

    // Inspector controls
    el.btnDeselect.addEventListener('click', () => {
      state.selectedItem = null;
      syncInspector();
      renderVisuals();
    });

    el.rangeDecoScale.addEventListener('input', (e) => {
      const deco = state.decorations.find((d) => d.uid === state.selectedItem?.id);
      if (!deco) return;
      deco.scale = parseFloat(e.target.value);
      el.valDecoScale.textContent = `${Math.round(deco.scale * 100)}%`;
      renderVisuals();
    });

    el.rangeDecoRotate.addEventListener('input', (e) => {
      const deco = state.decorations.find((d) => d.uid === state.selectedItem?.id);
      if (!deco) return;
      deco.rotation = parseInt(e.target.value, 10);
      el.valDecoRotate.textContent = `${deco.rotation}°`;
      renderVisuals();
    });

    el.btnDecoFront.addEventListener('click', () => {
      const idx = state.decorations.findIndex((d) => d.uid === state.selectedItem?.id);
      if (idx === -1) return;
      const [item] = state.decorations.splice(idx, 1);
      state.decorations.push(item);
      renderVisuals();
    });

    el.btnDecoDuplicate.addEventListener('click', () => {
      const deco = state.decorations.find((d) => d.uid === state.selectedItem?.id);
      if (!deco) return;
      const copy = {
        ...deco,
        uid: nextUid('deco'),
        x: Math.min(540, deco.x + 26),
        y: Math.min(760, deco.y + 26),
      };
      state.decorations.push(copy);
      state.selectedItem = { type: 'deco', id: copy.uid };
      syncInspector();
      renderVisuals();
    });

    el.btnDecoDelete.addEventListener('click', () => {
      if (!state.selectedItem) return;
      state.decorations = state.decorations.filter((d) => d.uid !== state.selectedItem.id);
      state.selectedItem = null;
      syncInspector();
      renderVisuals();
      showToast('已刪除該裝飾元件');
    });

    // Tree Layer inspector controls
    el.rangeLayerRx.addEventListener('input', (e) => {
      const layer = state.treeLayers.find((l) => l.id === state.selectedItem?.id);
      if (!layer) return;
      layer.rx = parseInt(e.target.value, 10);
      el.valLayerRx.textContent = String(layer.rx);
      renderVisuals();
    });

    el.rangeLayerRy.addEventListener('input', (e) => {
      const layer = state.treeLayers.find((l) => l.id === state.selectedItem?.id);
      if (!layer) return;
      layer.ry = parseInt(e.target.value, 10);
      el.valLayerRy.textContent = String(layer.ry);
      renderVisuals();
    });

    el.rangeLayerAngle.addEventListener('input', (e) => {
      const layer = state.treeLayers.find((l) => l.id === state.selectedItem?.id);
      if (!layer) return;
      layer.angle = parseInt(e.target.value, 10);
      el.valLayerAngle.textContent = `${layer.angle}°`;
      renderVisuals();
    });

    el.toggleLayerStroke.addEventListener('change', (e) => {
      const layer = state.treeLayers.find((l) => l.id === state.selectedItem?.id);
      if (!layer) return;
      layer.hasOffsetStroke = e.target.checked;
      renderVisuals();
    });

    el.btnTreeLayerDelete.addEventListener('click', () => {
      if (state.treeLayers.length <= 1) {
        showToast('至少保留一層聖誕樹橢圓喔！');
        return;
      }
      state.treeLayers = state.treeLayers.filter((l) => l.id !== state.selectedItem?.id);
      state.selectedItem = null;
      syncInspector();
      renderVisuals();
      showToast('已刪除此樹層');
    });

    // Layout & Stamp
    document.querySelectorAll('.seg-btn[data-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.layout = btn.dataset.layout;
        updateAll();
      });
    });

    el.toggleGiftStamp.addEventListener('change', (e) => {
      state.showGiftStamp = e.target.checked;
      renderVisuals();
    });

    // View tabs & Flip
    document.querySelectorAll('.view-tab[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.view;
        syncControls();
        if (state.view === 'spread') renderVisuals();
      });
    });

    el.btnFlipCard.addEventListener('click', () => {
      state.view = state.view === 'back' ? 'front' : 'back';
      syncControls();
    });

    // Exports (Explicit Front & Back PNG and SVG)
    el.btnDownloadFrontPng.addEventListener('click', () => exportPng('front'));
    el.btnDownloadBackPng.addEventListener('click', () => exportPng('back'));
    el.btnDownloadFrontSvg.addEventListener('click', () => exportSvg('front'));
    el.btnDownloadBackSvg.addEventListener('click', () => exportSvg('back'));
    el.btnShareLink.addEventListener('click', copyShareLink);
    el.btnPrint.addEventListener('click', printPostcard);
  }

  // Initialize
  loadFromUrl();
  renderChips();
  renderThemeSwatches();
  renderAssetLibrary();
  bindEvents();
  initCanvasInteractions();
  updateAll();
})();
