/**
 * visualizers.js — Canvas-based rendering functions for each visualization type.
 * Each function takes (ctx, canvas, state) and draws the current state.
 */
const Visualizers = (() => {
  const COLORS = {
    primary: '#00E5FF',
    secondary: '#8B5CF6',
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B',
    text: '#e2e8f0',
    textMuted: '#64748b',
    surface: '#1c2440',
    surfaceLight: '#232d4a',
    border: '#2a3a5c',
    bg: '#0f1423',
    node: '#1e293b',
    nodeBorder: '#334155',
  };

  function clear(ctx, canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  }

  function drawArrow(ctx, fromX, fromY, toX, toY, color, headSize = 8) {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headSize * Math.cos(angle - Math.PI / 6), toY - headSize * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headSize * Math.cos(angle + Math.PI / 6), toY - headSize * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  }

  function drawCircleNode(ctx, x, y, r, value, color, textColor) {
    // Glow
    if (color && color !== COLORS.nodeBorder) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 15;
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.node;
    ctx.fill();
    ctx.strokeStyle = color || COLORS.nodeBorder;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.shadowBlur = 0;
    // Text
    ctx.fillStyle = textColor || COLORS.text;
    ctx.font = '600 14px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(value), x, y);
  }

  // ===== ARRAY VISUALIZER =====
  function renderArray(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.array) return;
    const arr = state.array;
    const highlights = state.highlights || {};
    const pointers = state.pointers || {};
    const labels = state.labels || {};

    const boxW = Math.min(60, (canvas.width - 80) / arr.length - 8);
    const boxH = boxW;
    const totalW = arr.length * (boxW + 8) - 8;
    const startX = (canvas.width - totalW) / 2;
    const centerY = canvas.height / 2;

    ctx.font = '600 16px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    arr.forEach((val, i) => {
      const x = startX + i * (boxW + 8);
      const y = centerY - boxH / 2;
      const color = highlights[i] || null;

      if (color) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
      }
      drawRoundedRect(ctx, x, y, boxW, boxH, 8, COLORS.surface, color || COLORS.border);
      ctx.shadowBlur = 0;

      ctx.fillStyle = color || COLORS.text;
      ctx.fillText(String(val), x + boxW / 2, y + boxH / 2);

      // Index
      ctx.fillStyle = COLORS.textMuted;
      ctx.font = '500 11px "JetBrains Mono"';
      ctx.fillText(String(i), x + boxW / 2, y - 14);
      ctx.font = '600 16px "JetBrains Mono"';

      // Labels
      if (labels[i]) {
        ctx.fillStyle = COLORS.warning;
        ctx.font = '600 11px "Inter"';
        ctx.fillText(labels[i], x + boxW / 2, y + boxH + 18);
        ctx.font = '600 16px "JetBrains Mono"';
      }
    });

    // Pointers
    const pointerColors = [COLORS.success, COLORS.danger, COLORS.warning, COLORS.secondary, COLORS.primary];
    let pi = 0;
    for (const [name, idx] of Object.entries(pointers)) {
      if (idx < 0 || idx >= arr.length) continue;
      const x = startX + idx * (boxW + 8) + boxW / 2;
      const y = centerY + boxH / 2 + 32 + pi * 24;
      const pColor = pointerColors[pi % pointerColors.length];

      // Arrow
      ctx.strokeStyle = pColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x, centerY + boxH / 2 + 2);
      ctx.lineTo(x, y - 10);
      ctx.stroke();
      ctx.setLineDash([]);

      // Label
      ctx.fillStyle = pColor;
      ctx.font = '700 12px "JetBrains Mono"';
      ctx.fillText(name, x, y);
      pi++;
    }
  }

  // ===== LINKED LIST VISUALIZER =====
  function renderLinkedList(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.nodes) return;
    const nodes = state.nodes;
    const links = state.links || [];
    const highlights = state.highlights || {};
    const pointers = state.pointers || {};
    const type = state.type || 'singly';

    const nodeR = 22;
    const gapX = 90;
    const startX = 60;
    const centerY = canvas.height / 2;

    // Position nodes
    const positions = {};
    nodes.forEach((n, i) => {
      positions[n.id] = { x: startX + i * gapX, y: centerY };
    });

    // Draw links
    links.forEach(([from, to]) => {
      const p1 = positions[from];
      const p2 = positions[to];
      if (!p1 || !p2) return;
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const nx = dx / dist;
      const ny = dy / dist;
      const fromX = p1.x + nx * nodeR;
      const fromY = p1.y + ny * nodeR;
      const toX = p2.x - nx * nodeR;
      const toY = p2.y - ny * nodeR;
      const edgeColor = (highlights[from] && highlights[to]) ? highlights[from] : COLORS.border;
      drawArrow(ctx, fromX, fromY, toX, toY, edgeColor);
    });

    // Circular link
    if (type === 'circular' && nodes.length > 1) {
      const last = positions[nodes[nodes.length - 1].id];
      const first = positions[nodes[0].id];
      if (last && first) {
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(last.x + nodeR, last.y);
        ctx.quadraticCurveTo(last.x + 40, last.y - 60, (last.x + first.x) / 2, centerY - 70);
        ctx.quadraticCurveTo(first.x - 40, first.y - 60, first.x - nodeR, first.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Draw nodes
    nodes.forEach(n => {
      const pos = positions[n.id];
      const color = highlights[n.id] || COLORS.nodeBorder;
      drawCircleNode(ctx, pos.x, pos.y, nodeR, n.value, color);
    });

    // Pointers
    const pColors = [COLORS.success, COLORS.danger, COLORS.warning, COLORS.secondary];
    let pi = 0;
    for (const [name, id] of Object.entries(pointers)) {
      const pos = positions[id];
      if (!pos) continue;
      const pColor = pColors[pi % pColors.length];
      ctx.fillStyle = pColor;
      ctx.font = '700 11px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText(name, pos.x, pos.y + nodeR + 18 + pi * 16);
      // Arrow
      ctx.strokeStyle = pColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y + nodeR + 2);
      ctx.lineTo(pos.x, pos.y + nodeR + 12 + pi * 16);
      ctx.stroke();
      pi++;
    }
  }

  // ===== TREE VISUALIZER =====
  function renderTree(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.nodes || state.nodes.length === 0) return;
    const nodes = state.nodes;
    const highlights = state.highlights || {};
    const labels = state.labels || {};

    // Auto-layout tree if x,y not provided
    const nodeMap = {};
    nodes.forEach(n => nodeMap[n.id] = n);
    const root = state.root !== undefined ? nodeMap[state.root] : nodes[0];
    if (!root) return;

    // BFS to assign positions
    const positions = {};
    const levelWidth = {};
    const queue = [{ node: root, level: 0, index: 0 }];
    const levelNodes = {};
    const visited = new Set();

    // First pass: group by level
    const bfsQueue = [{ node: root, level: 0 }];
    visited.add(root.id);
    while (bfsQueue.length > 0) {
      const { node, level } = bfsQueue.shift();
      if (!levelNodes[level]) levelNodes[level] = [];
      levelNodes[level].push(node);
      if (node.children) {
        node.children.forEach(childId => {
          if (childId !== null && childId !== undefined && nodeMap[childId] && !visited.has(childId)) {
            visited.add(childId);
            bfsQueue.push({ node: nodeMap[childId], level: level + 1 });
          }
        });
      }
    }

    const totalLevels = Object.keys(levelNodes).length;
    const levelH = Math.min(70, (canvas.height - 80) / Math.max(totalLevels, 1));
    const startY = 40;

    Object.entries(levelNodes).forEach(([level, nds]) => {
      const l = parseInt(level);
      const count = nds.length;
      const totalW = count * 60;
      const startX = (canvas.width - totalW) / 2 + 30;
      nds.forEach((n, i) => {
        positions[n.id] = {
          x: startX + i * (canvas.width - 60) / Math.max(count, 1),
          y: startY + l * levelH
        };
      });
    });

    // Draw edges
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 2;
    nodes.forEach(n => {
      if (n.children) {
        n.children.forEach(childId => {
          if (childId !== null && childId !== undefined && positions[n.id] && positions[childId]) {
            const p = positions[n.id];
            const c = positions[childId];
            const eColor = (highlights[n.id] && highlights[childId]) ? COLORS.primary : COLORS.border;
            ctx.strokeStyle = eColor;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y + 20);
            ctx.lineTo(c.x, c.y - 20);
            ctx.stroke();
          }
        });
      }
    });

    // Draw nodes
    nodes.forEach(n => {
      const pos = positions[n.id];
      if (!pos) return;
      const color = highlights[n.id] || COLORS.nodeBorder;
      drawCircleNode(ctx, pos.x, pos.y, 20, n.value, color);

      if (labels[n.id]) {
        ctx.fillStyle = COLORS.warning;
        ctx.font = '600 10px "Inter"';
        ctx.textAlign = 'center';
        ctx.fillText(labels[n.id], pos.x, pos.y + 30);
      }
    });
  }

  // ===== GRAPH VISUALIZER =====
  function renderGraph(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.nodes) return;
    const nodes = state.nodes;
    const edges = state.edges || [];
    const highlights = state.highlights || {};
    const edgeHighlights = state.edgeHighlights || {};
    const visited = state.visited || [];

    // Circular layout
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) - 60;
    const positions = {};
    nodes.forEach((n, i) => {
      const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
      positions[n.id] = {
        x: cx + radius * Math.cos(angle),
        y: cy + radius * Math.sin(angle)
      };
    });

    // Draw edges
    edges.forEach(e => {
      const p1 = positions[e.from];
      const p2 = positions[e.to];
      if (!p1 || !p2) return;
      const eKey = `${e.from}-${e.to}`;
      const eKeyRev = `${e.to}-${e.from}`;
      const eColor = edgeHighlights[eKey] || edgeHighlights[eKeyRev] || COLORS.border;
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const nx = dx / dist, ny = dy / dist;

      if (e.directed) {
        drawArrow(ctx, p1.x + nx * 24, p1.y + ny * 24, p2.x - nx * 24, p2.y - ny * 24, eColor);
      } else {
        ctx.strokeStyle = eColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p1.x + nx * 24, p1.y + ny * 24);
        ctx.lineTo(p2.x - nx * 24, p2.y - ny * 24);
        ctx.stroke();
      }

      // Weight label
      if (e.weight !== undefined) {
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        ctx.fillStyle = COLORS.warning;
        ctx.font = '700 12px "JetBrains Mono"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const offsetX = -ny * 12;
        const offsetY = nx * 12;
        ctx.fillText(String(e.weight), mx + offsetX, my + offsetY);
      }
    });

    // Draw nodes
    nodes.forEach(n => {
      const pos = positions[n.id];
      const isVisited = visited.includes(n.id);
      const color = highlights[n.id] || (isVisited ? COLORS.success : COLORS.nodeBorder);
      drawCircleNode(ctx, pos.x, pos.y, 22, n.label || n.id, color);
    });
  }

  // ===== MATRIX VISUALIZER =====
  function renderMatrix(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.grid) return;
    const grid = state.grid;
    const highlights = state.highlights || {};
    const current = state.current;
    const rows = grid.length;
    const cols = grid[0].length;

    const cellSize = Math.min(50, (canvas.width - 60) / cols, (canvas.height - 60) / rows);
    const totalW = cols * cellSize;
    const totalH = rows * cellSize;
    const startX = (canvas.width - totalW) / 2;
    const startY = (canvas.height - totalH) / 2;

    ctx.font = '600 13px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * cellSize;
        const y = startY + r * cellSize;
        const key = `${r}_${c}`;
        const color = highlights[key] || null;
        const isCurrent = current && current.row === r && current.col === c;

        let fill = COLORS.surface;
        let border = COLORS.border;
        if (color) { fill = color + '20'; border = color; }
        if (isCurrent) { fill = COLORS.primary + '30'; border = COLORS.primary; }

        drawRoundedRect(ctx, x + 1, y + 1, cellSize - 2, cellSize - 2, 4, fill, border);
        ctx.fillStyle = isCurrent ? COLORS.primary : (color || COLORS.text);
        ctx.fillText(String(grid[r][c]), x + cellSize / 2, y + cellSize / 2);
      }
    }
  }

  // ===== STACK VISUALIZER =====
  function renderStack(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.items) return;
    const items = state.items;
    const highlights = state.highlights || {};
    const top = state.top;

    const boxW = 80;
    const boxH = 40;
    const cx = canvas.width / 2;
    const bottomY = canvas.height - 60;

    // Stack label
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = '600 12px "Inter"';
    ctx.textAlign = 'center';
    ctx.fillText('STACK (top ↑)', cx, bottomY + 30);

    items.forEach((val, i) => {
      const x = cx - boxW / 2;
      const y = bottomY - (i + 1) * (boxH + 4);
      const color = highlights[i] || null;
      const isTop = i === top;

      let fill = COLORS.surface;
      let border = COLORS.border;
      if (color) { fill = color + '20'; border = color; }
      if (isTop) { border = COLORS.primary; }

      drawRoundedRect(ctx, x, y, boxW, boxH, 6, fill, border);
      ctx.fillStyle = color || COLORS.text;
      ctx.font = '600 15px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(val), cx, y + boxH / 2);

      if (isTop) {
        ctx.fillStyle = COLORS.primary;
        ctx.font = '700 11px "JetBrains Mono"';
        ctx.fillText('← top', cx + boxW / 2 + 30, y + boxH / 2);
      }
    });
  }

  // ===== QUEUE VISUALIZER =====
  function renderQueue(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.items) return;
    const items = state.items;
    const highlights = state.highlights || {};
    const front = state.front;
    const rear = state.rear;

    const boxW = 55;
    const boxH = 50;
    const totalW = items.length * (boxW + 6) - 6;
    const startX = (canvas.width - totalW) / 2;
    const cy = canvas.height / 2;

    ctx.font = '600 15px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    items.forEach((val, i) => {
      const x = startX + i * (boxW + 6);
      const y = cy - boxH / 2;
      const color = highlights[i] || null;

      let fill = COLORS.surface;
      let border = COLORS.border;
      if (color) { fill = color + '20'; border = color; }

      drawRoundedRect(ctx, x, y, boxW, boxH, 6, fill, border);
      ctx.fillStyle = color || COLORS.text;
      ctx.fillText(String(val), x + boxW / 2, y + boxH / 2);

      if (i === front) {
        ctx.fillStyle = COLORS.success;
        ctx.font = '700 10px "JetBrains Mono"';
        ctx.fillText('front', x + boxW / 2, y - 14);
        ctx.font = '600 15px "JetBrains Mono"';
      }
      if (i === rear) {
        ctx.fillStyle = COLORS.danger;
        ctx.font = '700 10px "JetBrains Mono"';
        ctx.fillText('rear', x + boxW / 2, y + boxH + 16);
        ctx.font = '600 15px "JetBrains Mono"';
      }
    });

    // Arrows
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = '600 11px "Inter"';
    ctx.fillText('← dequeue', startX - 40, cy);
    ctx.fillText('enqueue →', startX + totalW + 45, cy);
  }

  // ===== HASH TABLE VISUALIZER =====
  function renderHashTable(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.buckets) return;
    const buckets = state.buckets;
    const highlights = state.highlights || {};

    const bucketW = 100;
    const bucketH = 36;
    const startX = 40;
    const startY = 30;
    const gapY = 44;

    ctx.font = '600 12px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    buckets.forEach((bucket, i) => {
      const y = startY + i * gapY;
      const color = highlights[i] || null;

      // Bucket index
      ctx.fillStyle = COLORS.textMuted;
      ctx.font = '600 11px "JetBrains Mono"';
      ctx.textAlign = 'right';
      ctx.fillText(`[${i}]`, startX - 8, y + bucketH / 2);
      ctx.textAlign = 'center';

      drawRoundedRect(ctx, startX, y, bucketW, bucketH, 4, COLORS.surface, color || COLORS.border);

      if (bucket.length === 0) {
        ctx.fillStyle = COLORS.textMuted;
        ctx.font = 'italic 11px "Inter"';
        ctx.fillText('empty', startX + bucketW / 2, y + bucketH / 2);
      } else {
        // Chain
        let chainX = startX + bucketW;
        bucket.forEach((entry, j) => {
          drawArrow(ctx, chainX, y + bucketH / 2, chainX + 20, y + bucketH / 2, COLORS.border, 5);
          chainX += 25;
          const entryW = 80;
          const eColor = color || COLORS.border;
          drawRoundedRect(ctx, chainX, y, entryW, bucketH, 4, eColor + '15', eColor);
          ctx.fillStyle = COLORS.text;
          ctx.font = '500 11px "JetBrains Mono"';
          ctx.fillText(`${entry.key}:${entry.value}`, chainX + entryW / 2, y + bucketH / 2);
          chainX += entryW;
        });
      }
    });

    if (state.hashFn) {
      ctx.fillStyle = COLORS.textMuted;
      ctx.font = '500 11px "Inter"';
      ctx.textAlign = 'left';
      ctx.fillText(`Hash: ${state.hashFn}`, startX, startY - 10);
    }
  }

  // ===== HEAP VISUALIZER =====
  function renderHeap(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.array) return;
    const arr = state.array;
    const highlights = state.highlights || {};
    const comparing = state.comparing || [];

    // Draw as tree
    const nodeR = 20;
    const positions = [];

    function calcPositions(idx, x, y, spread) {
      if (idx >= arr.length) return;
      positions[idx] = { x, y };
      calcPositions(2 * idx + 1, x - spread, y + 60, spread / 2);
      calcPositions(2 * idx + 2, x + spread, y + 60, spread / 2);
    }
    const spread = Math.min(canvas.width / 4, 150);
    calcPositions(0, canvas.width / 2, 40, spread);

    // Edges
    for (let i = 0; i < arr.length; i++) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < arr.length && positions[i] && positions[left]) {
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(positions[i].x, positions[i].y + nodeR);
        ctx.lineTo(positions[left].x, positions[left].y - nodeR);
        ctx.stroke();
      }
      if (right < arr.length && positions[i] && positions[right]) {
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(positions[i].x, positions[i].y + nodeR);
        ctx.lineTo(positions[right].x, positions[right].y - nodeR);
        ctx.stroke();
      }
    }

    // Nodes
    arr.forEach((val, i) => {
      const pos = positions[i];
      if (!pos) return;
      const isComparing = comparing.includes(i);
      const color = highlights[i] || (isComparing ? COLORS.warning : COLORS.nodeBorder);
      drawCircleNode(ctx, pos.x, pos.y, nodeR, val, color);
    });

    // Array view at bottom
    const boxW = 36;
    const totalW = arr.length * (boxW + 3);
    const startX = (canvas.width - totalW) / 2;
    const bottomY = canvas.height - 40;

    ctx.fillStyle = COLORS.textMuted;
    ctx.font = '600 10px "Inter"';
    ctx.textAlign = 'center';
    ctx.fillText(`${state.type || 'heap'}-heap array:`, canvas.width / 2, bottomY - 20);

    arr.forEach((val, i) => {
      const x = startX + i * (boxW + 3);
      const color = highlights[i] || null;
      drawRoundedRect(ctx, x, bottomY, boxW, 28, 4, color ? color + '20' : COLORS.surface, color || COLORS.border);
      ctx.fillStyle = color || COLORS.text;
      ctx.font = '600 12px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText(String(val), x + boxW / 2, bottomY + 14);
    });
  }

  // ===== TRIE VISUALIZER =====
  function renderTrie(ctx, canvas, state) {
    // Render like a tree
    renderTree(ctx, canvas, state);
  }

  // ===== BITS VISUALIZER =====
  function renderBits(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.bits) return;
    const bits = state.bits;
    const highlights = state.highlights || {};
    const labels = state.labels || {};
    const result = state.result;

    const boxW = 44;
    const boxH = 44;
    const totalW = bits.length * (boxW + 4);
    const startX = (canvas.width - totalW) / 2;
    const y1 = canvas.height / 2 - (result ? 50 : 0);

    ctx.font = '700 18px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    bits.forEach((b, i) => {
      const x = startX + i * (boxW + 4);
      const color = highlights[i] || null;
      drawRoundedRect(ctx, x, y1, boxW, boxH, 6, b === 1 ? (color || COLORS.primary) + '20' : COLORS.surface, color || COLORS.border);
      ctx.fillStyle = b === 1 ? (color || COLORS.primary) : COLORS.textMuted;
      ctx.fillText(String(b), x + boxW / 2, y1 + boxH / 2);

      if (labels[i]) {
        ctx.fillStyle = COLORS.textMuted;
        ctx.font = '500 10px "JetBrains Mono"';
        ctx.fillText(labels[i], x + boxW / 2, y1 - 14);
        ctx.font = '700 18px "JetBrains Mono"';
      }
    });

    if (result) {
      const y2 = y1 + boxH + 30;
      ctx.fillStyle = COLORS.textMuted;
      ctx.font = '600 12px "Inter"';
      ctx.fillText(state.operation || 'Result:', canvas.width / 2, y2 - 10);

      ctx.font = '700 18px "JetBrains Mono"';
      result.forEach((b, i) => {
        const x = startX + i * (boxW + 4);
        drawRoundedRect(ctx, x, y2, boxW, boxH, 6, b === 1 ? COLORS.success + '20' : COLORS.surface, COLORS.success);
        ctx.fillStyle = b === 1 ? COLORS.success : COLORS.textMuted;
        ctx.fillText(String(b), x + boxW / 2, y2 + boxH / 2);
      });
    }
  }

  // ===== DP TABLE VISUALIZER =====
  function renderDPTable(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.table) return;
    const table = state.table;
    const highlights = state.highlights || {};
    const current = state.current;
    const labelsData = state.labels || {};

    const rows = table.length;
    const cols = table[0].length;
    const cellW = Math.min(50, (canvas.width - 100) / (cols + 1));
    const cellH = Math.min(36, (canvas.height - 80) / (rows + 1));
    const startX = (canvas.width - (cols + 1) * cellW) / 2;
    const startY = (canvas.height - (rows + 1) * cellH) / 2;

    ctx.font = '600 12px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Column headers
    if (labelsData.cols) {
      labelsData.cols.forEach((label, c) => {
        ctx.fillStyle = COLORS.textMuted;
        ctx.fillText(String(label), startX + (c + 1) * cellW + cellW / 2, startY + cellH / 2);
      });
    }

    // Row headers
    if (labelsData.rows) {
      labelsData.rows.forEach((label, r) => {
        ctx.fillStyle = COLORS.textMuted;
        ctx.fillText(String(label), startX + cellW / 2, startY + (r + 1) * cellH + cellH / 2);
      });
    }

    // Cells
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + (c + 1) * cellW;
        const y = startY + (r + 1) * cellH;
        const key = `${r}_${c}`;
        const color = highlights[key] || null;
        const isCurrent = current && current.row === r && current.col === c;

        let fill = COLORS.surface;
        let border = COLORS.border;
        if (color) { fill = color + '15'; border = color; }
        if (isCurrent) { fill = COLORS.primary + '25'; border = COLORS.primary; }

        drawRoundedRect(ctx, x + 1, y + 1, cellW - 2, cellH - 2, 3, fill, border);
        ctx.fillStyle = isCurrent ? COLORS.primary : (color || COLORS.text);
        const val = table[r][c];
        ctx.fillText(val !== null && val !== undefined ? String(val) : '', x + cellW / 2, y + cellH / 2);
      }
    }

    if (state.formula) {
      ctx.fillStyle = COLORS.secondary;
      ctx.font = '500 12px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText(state.formula, canvas.width / 2, startY - 10);
    }
  }

  // ===== INTERVALS VISUALIZER =====
  function renderIntervals(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state || !state.intervals) return;
    const intervals = state.intervals;
    const highlights = state.highlights || {};
    const merged = state.merged || [];
    const currentIdx = state.current;

    const allVals = intervals.flat().concat(merged.flat());
    const minV = Math.min(...allVals);
    const maxV = Math.max(...allVals);
    const range = maxV - minV || 1;
    const padX = 60;
    const scaleX = (canvas.width - 2 * padX) / range;

    const barH = 24;
    const gapY = 34;
    const startY = 40;

    // Original intervals
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = '600 11px "Inter"';
    ctx.textAlign = 'left';
    ctx.fillText('Input:', 10, startY + barH / 2);

    intervals.forEach((iv, i) => {
      const x1 = padX + (iv[0] - minV) * scaleX;
      const x2 = padX + (iv[1] - minV) * scaleX;
      const y = startY + i * gapY;
      const color = highlights[i] || COLORS.border;
      const isCurrent = i === currentIdx;

      ctx.fillStyle = (isCurrent ? COLORS.primary : color) + '30';
      drawRoundedRect(ctx, x1, y, x2 - x1, barH, 4, ctx.fillStyle, isCurrent ? COLORS.primary : color);

      ctx.fillStyle = COLORS.text;
      ctx.font = '600 11px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText(`[${iv[0]},${iv[1]}]`, (x1 + x2) / 2, y + barH / 2);
    });

    // Merged intervals
    if (merged.length > 0) {
      const mergedY = startY + intervals.length * gapY + 30;
      ctx.fillStyle = COLORS.textMuted;
      ctx.font = '600 11px "Inter"';
      ctx.textAlign = 'left';
      ctx.fillText('Merged:', 10, mergedY + barH / 2);

      merged.forEach((iv, i) => {
        const x1 = padX + (iv[0] - minV) * scaleX;
        const x2 = padX + (iv[1] - minV) * scaleX;
        drawRoundedRect(ctx, x1, mergedY + i * gapY, x2 - x1, barH, 4, COLORS.success + '30', COLORS.success);
        ctx.fillStyle = COLORS.success;
        ctx.font = '600 11px "JetBrains Mono"';
        ctx.textAlign = 'center';
        ctx.fillText(`[${iv[0]},${iv[1]}]`, (x1 + x2) / 2, mergedY + i * gapY + barH / 2);
      });
    }
  }

  // ===== TEXT / STRING MATCHING VISUALIZER =====
  function renderText(ctx, canvas, state) {
    clear(ctx, canvas);
    if (!state) return;
    const text = state.text || '';
    const pattern = state.pattern || '';
    const highlights = state.highlights || {};
    const pointers = state.pointers || {};
    const tableData = state.table;

    const charW = 32;
    const charH = 40;
    const textStartX = (canvas.width - text.length * charW) / 2;
    const textY = 60;
    const patternY = textY + charH + 20;

    ctx.font = '700 16px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Text label
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = '600 11px "Inter"';
    ctx.fillText('Text:', textStartX - 30, textY + charH / 2);
    ctx.fillText('Pattern:', textStartX - 30, patternY + charH / 2);
    ctx.font = '700 16px "JetBrains Mono"';

    // Text chars
    for (let i = 0; i < text.length; i++) {
      const x = textStartX + i * charW;
      const color = highlights[i] || null;
      drawRoundedRect(ctx, x, textY, charW - 2, charH, 4, color ? color + '20' : COLORS.surface, color || COLORS.border);
      ctx.fillStyle = color || COLORS.text;
      ctx.fillText(text[i], x + charW / 2, textY + charH / 2);
    }

    // Pattern chars
    const patOffset = pointers.patternOffset || 0;
    for (let i = 0; i < pattern.length; i++) {
      const x = textStartX + (i + patOffset) * charW;
      const color = highlights[`p${i}`] || null;
      drawRoundedRect(ctx, x, patternY, charW - 2, charH, 4, color ? color + '20' : COLORS.surfaceLight, color || COLORS.border);
      ctx.fillStyle = color || COLORS.text;
      ctx.fillText(pattern[i], x + charW / 2, patternY + charH / 2);
    }

    // Table (e.g., failure function)
    if (tableData && tableData.length > 0) {
      const tableY = patternY + charH + 40;
      ctx.fillStyle = COLORS.textMuted;
      ctx.font = '600 10px "Inter"';
      ctx.textAlign = 'center';
      ctx.fillText('Failure / LPS Table:', canvas.width / 2, tableY - 10);
      const tW = 30;
      const totalTW = tableData.length * tW;
      const tStartX = (canvas.width - totalTW) / 2;
      ctx.font = '600 13px "JetBrains Mono"';
      tableData.forEach((v, i) => {
        drawRoundedRect(ctx, tStartX + i * tW, tableY, tW - 2, 28, 3, COLORS.surface, COLORS.border);
        ctx.fillStyle = COLORS.text;
        ctx.fillText(String(v), tStartX + i * tW + tW / 2, tableY + 14);
      });
    }
  }

  // ===== DISPATCH =====
  function render(type, ctx, canvas, state) {
    // Set retina scaling
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    // Reset canvas logical size for drawing
    const logicalW = rect.width;
    const logicalH = rect.height;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    // Override canvas w/h for draw functions
    const fakeCanvas = { width: logicalW, height: logicalH };

    switch (type) {
      case 'array': renderArray(ctx, fakeCanvas, state); break;
      case 'linked-list': renderLinkedList(ctx, fakeCanvas, state); break;
      case 'tree': renderTree(ctx, fakeCanvas, state); break;
      case 'graph': renderGraph(ctx, fakeCanvas, state); break;
      case 'matrix': renderMatrix(ctx, fakeCanvas, state); break;
      case 'stack': renderStack(ctx, fakeCanvas, state); break;
      case 'queue': renderQueue(ctx, fakeCanvas, state); break;
      case 'hash-table': renderHashTable(ctx, fakeCanvas, state); break;
      case 'heap': renderHeap(ctx, fakeCanvas, state); break;
      case 'trie': renderTrie(ctx, fakeCanvas, state); break;
      case 'bits': renderBits(ctx, fakeCanvas, state); break;
      case 'dp-table': renderDPTable(ctx, fakeCanvas, state); break;
      case 'intervals': renderIntervals(ctx, fakeCanvas, state); break;
      case 'text': renderText(ctx, fakeCanvas, state); break;
      default: renderArray(ctx, fakeCanvas, state); break;
    }
  }

  return { render };
})();
