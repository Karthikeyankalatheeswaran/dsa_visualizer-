/**
 * app.js — Main application logic: sidebar, playback controls, code viewer, routing, variants, and theory.
 */
(function () {
  'use strict';

  // ===== REGISTRY =====
  const registry = window.algorithmRegistry || [];

  // ===== DOM ELEMENTS =====
  const sidebar = document.getElementById('sidebar');
  const sidebarNav = document.getElementById('sidebar-nav');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const searchInput = document.getElementById('search-input');
  
  const algoTitle = document.getElementById('algo-title');
  const badgeCategory = document.getElementById('badge-category');
  const variantSelector = document.getElementById('variant-selector');
  
  const vizCanvas = document.getElementById('viz-canvas');
  const vizDescription = document.getElementById('viz-description');
  const stepIndicator = document.getElementById('step-indicator');
  
  const explanationText = document.getElementById('explanation-text');
  const algoDescription = document.getElementById('algo-description');
  const theoryContent = document.getElementById('theory-content');
  const theoryTime = document.getElementById('theory-time');
  const theorySpace = document.getElementById('theory-space');
  const codeLines = document.getElementById('code-lines');
  
  const timeline = document.getElementById('timeline');
  const btnPlay = document.getElementById('btn-play');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnReset = document.getElementById('btn-reset');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const speedSelect = document.getElementById('speed-select');
  
  const codeTabs = document.querySelectorAll('.code-tab');
  const panelTabs = document.querySelectorAll('.panel-tab');

  const ctx = vizCanvas.getContext('2d');

  // ===== STATE =====
  let currentAlgo = null;
  let currentVariantIdx = 0;
  let currentStep = 0;
  let currentLang = 'javascript';
  let isPlaying = false;
  let playInterval = null;
  let speed = 1000;

  function getActiveData() {
    if (!currentAlgo) return null;
    if (currentAlgo.variants && currentAlgo.variants.length > 0) {
      return currentAlgo.variants[currentVariantIdx];
    }
    return currentAlgo;
  }

  // ===== SIDEBAR BUILDING =====
  function buildSidebar(filterText) {
    sidebarNav.innerHTML = '';
    const categories = {};
    registry.forEach(algo => {
      if (!categories[algo.category]) categories[algo.category] = [];
      categories[algo.category].push(algo);
    });

    const ft = (filterText || '').toLowerCase();

    for (const [cat, algos] of Object.entries(categories)) {
      const filtered = ft ? algos.filter(a => a.name.toLowerCase().includes(ft) || a.category.toLowerCase().includes(ft)) : algos;
      if (filtered.length === 0) continue;

      const catDiv = document.createElement('div');
      catDiv.className = 'nav-category';

      const catTitle = document.createElement('div');
      catTitle.className = 'nav-category-title';
      catTitle.innerHTML = `<span class="arrow">▼</span> ${cat}`;
      catTitle.addEventListener('click', () => catDiv.classList.toggle('collapsed'));
      catDiv.appendChild(catTitle);

      const itemsList = document.createElement('div');
      itemsList.className = 'nav-items';

      filtered.forEach(algo => {
        const item = document.createElement('div');
        item.className = 'nav-item' + (currentAlgo && currentAlgo.id === algo.id ? ' active' : '');
        item.textContent = algo.name;
        item.addEventListener('click', () => selectAlgorithm(algo));
        itemsList.appendChild(item);
      });

      catDiv.appendChild(itemsList);
      sidebarNav.appendChild(catDiv);
    }
  }

  // ===== SELECT ALGORITHM =====
  function selectAlgorithm(algo) {
    stopPlayback();
    currentAlgo = algo;
    currentVariantIdx = 0;
    
    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.textContent === algo.name);
    });

    renderAlgorithmInfo();
  }

  function selectVariant(idx) {
    stopPlayback();
    currentVariantIdx = idx;
    renderAlgorithmInfo();
  }

  function renderAlgorithmInfo() {
    const data = getActiveData();
    currentStep = 0;

    // Header updates
    algoTitle.textContent = currentAlgo.name;
    badgeCategory.textContent = currentAlgo.category;

    // Variants UI
    if (currentAlgo.variants && currentAlgo.variants.length > 0) {
      variantSelector.style.display = 'flex';
      variantSelector.innerHTML = '';
      currentAlgo.variants.forEach((v, idx) => {
        const btn = document.createElement('button');
        btn.className = 'variant-btn' + (idx === currentVariantIdx ? ' active' : '');
        btn.textContent = v.name;
        btn.addEventListener('click', () => selectVariant(idx));
        variantSelector.appendChild(btn);
      });
    } else {
      variantSelector.style.display = 'none';
      variantSelector.innerHTML = '';
    }

    // Theory & Complexities
    algoDescription.textContent = currentAlgo.description || '';
    theoryContent.innerHTML = currentAlgo.theory || '<p>No extensive theory available for this pattern.</p>';
    theoryTime.textContent = data.timeComplexity || 'O(1)';
    theorySpace.textContent = data.spaceComplexity || 'O(1)';

    // Timeline
    timeline.max = Math.max(0, data.steps.length - 1);
    timeline.value = 0;

    renderCurrentStep();
    renderCode();
  }

  // ===== RENDER CURRENT STEP =====
  function renderCurrentStep() {
    const data = getActiveData();
    if (!data) return;
    const step = data.steps[currentStep];
    if (!step) return;

    // Step indicator
    stepIndicator.textContent = `Step ${currentStep + 1} / ${data.steps.length}`;

    // Explanations
    explanationText.textContent = step.description || '';
    vizDescription.textContent = step.description || '';

    // Canvas render
    Visualizers.render(currentAlgo.visualizationType, ctx, vizCanvas, step.state);

    // Code highlighting
    highlightCodeLines(step.highlightLines ? step.highlightLines[currentLang] || [] : []);

    // Timeline
    timeline.value = currentStep;
  }

  // ===== CODE RENDERING =====
  function renderCode() {
    const data = getActiveData();
    if (!data) return;
    const code = data.code[currentLang] || '';
    const lines = code.split('\n');
    codeLines.innerHTML = '';

    lines.forEach((line, i) => {
      const lineDiv = document.createElement('div');
      lineDiv.className = 'code-line';
      lineDiv.dataset.lineNum = i + 1;

      const numSpan = document.createElement('span');
      numSpan.className = 'line-num';
      numSpan.textContent = i + 1;

      const codeSpan = document.createElement('span');
      codeSpan.className = 'line-code';
      codeSpan.innerHTML = syntaxHighlight(line, currentLang);

      lineDiv.appendChild(numSpan);
      lineDiv.appendChild(codeSpan);
      codeLines.appendChild(lineDiv);
    });

    // Re-highlight
    const step = data.steps[currentStep];
    if (step && step.highlightLines) {
      highlightCodeLines(step.highlightLines[currentLang] || []);
    }
  }

  function highlightCodeLines(lineNums) {
    document.querySelectorAll('.code-line').forEach(el => {
      const num = parseInt(el.dataset.lineNum);
      el.classList.toggle('highlighted', lineNums.includes(num));
    });

    if (lineNums.length > 0) {
      const first = document.querySelector('.code-line.highlighted');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // ===== ROBUST TOKEN SYNTAX HIGHLIGHTING =====
  function syntaxHighlight(line, lang) {
    let s = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    let tokens = [];
    let tid = 0;
    
    function addToken(cls, text) {
      const id = `__TOK_${tid++}__`;
      tokens.push({id, html: `<span class="${cls}">${text}</span>`});
      return id;
    }

    if (lang === 'python') {
      s = s.replace(/(#.*)$/, (m) => addToken('cm', m));
    } else {
      s = s.replace(/(\/\/.*)$/, (m) => addToken('cm', m));
    }

    s = s.replace(/("(?:[^"\\]|\\.)*")/g, (m) => addToken('str', m));
    s = s.replace(/('(?:[^'\\]|\\.)*')/g, (m) => addToken('str', m));
    s = s.replace(/\b(\d+\.?\d*)\b/g, (m) => addToken('num', m));

    const kwMap = {
      javascript: ['function','const','let','var','return','if','else','for','while','do','switch','case','break','continue','new','this','class','extends','import','export','from','of','in','typeof','instanceof','null','undefined','true','false','async','await','try','catch','throw','finally','yield'],
      python: ['def','class','return','if','elif','else','for','while','import','from','as','in','is','not','and','or','with','try','except','finally','raise','pass','break','continue','lambda','yield','True','False','None','self','global','nonlocal','assert','del','print','range','len'],
      java: ['public','private','protected','static','final','void','int','long','double','float','boolean','char','byte','short','String','class','interface','extends','implements','return','if','else','for','while','do','switch','case','break','continue','new','this','super','import','package','null','true','false','try','catch','throw','throws','finally','abstract','synchronized']
    };

    const keywords = kwMap[lang] || kwMap.javascript;
    keywords.forEach(kw => {
      const re = new RegExp(`\\b(${kw})\\b`, 'g');
      s = s.replace(re, (m) => addToken('kw', m));
    });

    for (let i = tokens.length - 1; i >= 0; i--) {
      s = s.replace(tokens[i].id, tokens[i].html);
    }
    return s;
  }

  // ===== PLAYBACK CONTROLS =====
  function startPlayback() {
    const data = getActiveData();
    if (!data) return;
    isPlaying = true;
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
    playInterval = setInterval(() => {
      if (currentStep < data.steps.length - 1) {
        currentStep++;
        renderCurrentStep();
      } else {
        stopPlayback();
      }
    }, speed);
  }

  function stopPlayback() {
    isPlaying = false;
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
    if (playInterval) clearInterval(playInterval);
    playInterval = null;
  }

  function togglePlayback() {
    if (isPlaying) stopPlayback();
    else startPlayback();
  }

  // ===== EVENT LISTENERS =====
  btnPlay.addEventListener('click', togglePlayback);

  btnPrev.addEventListener('click', () => {
    stopPlayback();
    if (currentStep > 0) { currentStep--; renderCurrentStep(); }
  });

  btnNext.addEventListener('click', () => {
    stopPlayback();
    const data = getActiveData();
    if (data && currentStep < data.steps.length - 1) { currentStep++; renderCurrentStep(); }
  });

  btnReset.addEventListener('click', () => {
    stopPlayback();
    currentStep = 0;
    renderCurrentStep();
  });

  timeline.addEventListener('input', (e) => {
    stopPlayback();
    currentStep = parseInt(e.target.value);
    renderCurrentStep();
  });

  speedSelect.addEventListener('change', (e) => {
    speed = parseInt(e.target.value);
    if (isPlaying) { stopPlayback(); startPlayback(); }
  });

  codeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      codeTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentLang = tab.dataset.lang;
      renderCode();
    });
  });

  // Panel Tabs (Code vs Theory)
  panelTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      panelTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active');
      });
      document.getElementById(tab.dataset.target).classList.add('active');
    });
  });

  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
  });

  const resizer = document.getElementById('sidebar-resizer');
  if (resizer) {
    let isResizing = false;
    resizer.addEventListener('mousedown', (e) => {
      isResizing = true;
      document.body.style.cursor = 'ew-resize';
      document.body.style.userSelect = 'none';
      resizer.classList.add('resizing');
    });
    document.addEventListener('mousemove', (e) => {
      if (!isResizing) return;
      const newWidth = Math.max(200, Math.min(e.clientX, window.innerWidth * 0.5));
      document.documentElement.style.setProperty('--sidebar-width', `${newWidth}px`);
    });
    document.addEventListener('mouseup', () => {
      if (isResizing) {
        isResizing = false;
        document.body.style.cursor = 'default';
        document.body.style.userSelect = 'auto';
        resizer.classList.remove('resizing');
      }
    });
  }

  searchInput.addEventListener('input', (e) => {
    buildSidebar(e.target.value);
  });

  function resizeCanvas() {
    if (currentAlgo) renderCurrentStep();
  }
  window.addEventListener('resize', resizeCanvas);

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    switch (e.key) {
      case 'ArrowRight': btnNext.click(); break;
      case 'ArrowLeft': btnPrev.click(); break;
      case ' ': e.preventDefault(); togglePlayback(); break;
      case 'r': btnReset.click(); break;
    }
  });

  // ===== INIT =====
  function init() {
    buildSidebar();
    if (registry.length > 0) {
      selectAlgorithm(registry[0]);
    }
  }

  init();
})();
