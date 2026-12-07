/* ============================================================
   Inline SVG diagram library
   Every diagram uses CSS custom properties so it adapts to theme.
   ============================================================ */
(function () {
  "use strict";

  const wrap = (inner, vb = "0 0 720 360", label = "") =>
    `<svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  const arrowDefs = `
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--border-strong)"/>
      </marker>
      <marker id="arrAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/>
      </marker>
      <marker id="arrSuccess" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--success)"/>
      </marker>
    </defs>`;

  const line = (x1, y1, x2, y2, cls = "d-line", extra = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" ${extra}/>`;

  const text = (x, y, str, cls = "d-text", extra = "") =>
    `<text x="${x}" y="${y}" class="${cls}" text-anchor="middle" ${extra}>${str}</text>`;

  const circleNode = (x, y, r, label, cls = "d-node", textCls = "d-text") =>
    `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>${text(x, y + 4, label, textCls)}`;

  const rect = (x, y, w, h, cls = "d-node", rx = 8) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}"/>`;

  /* ---------- 1. Flowchart symbols ---------- */
  function flowchartSymbols() {
    const items = [
      { x: 120, y: 62, label: "Terminal", sub: "Start / Stop", draw: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="44" ry="22" class="d-node"/>` },
      { x: 360, y: 62, label: "Process", sub: "Computation", draw: (x, y) => rect(x - 42, y - 22, 84, 44) },
      { x: 600, y: 62, label: "Input / Output", sub: "Read / Print", draw: (x, y) => `<polygon points="${x - 46},${y - 21} ${x + 46},${y - 21} ${x + 34},${y + 21} ${x - 34},${y + 21}" class="d-node"/>` },
      { x: 120, y: 228, label: "Decision", sub: "Yes / No branch", draw: (x, y) => `<polygon points="${x},${y - 30} ${x + 50},${y} ${x},${y + 30} ${x - 50},${y}" class="d-node"/>` },
      { x: 360, y: 228, label: "Connector", sub: "Link breaks", draw: (x, y) => `<circle cx="${x}" cy="${y}" r="24" class="d-node"/>` },
      { x: 600, y: 228, label: "Predefined process", sub: "Subroutine call", draw: (x, y) => rect(x - 42, y - 22, 84, 44) + line(x - 33, y - 22, x - 33, y + 22) + line(x + 33, y - 22, x + 33, y + 22) }
    ];
    return wrap(
      arrowDefs +
      items.map((it) => it.draw(it.x, it.y) + text(it.x, it.y + 54, it.label) + text(it.x, it.y + 70, it.sub, "d-text-sm")).join(""),
      "0 0 720 300",
      "Common flowchart symbols"
    );
  }

  /* ---------- 2. Flowchart: sum of scores ---------- */
  function flowchartSum() {
    return wrap(
      arrowDefs +
      `<ellipse cx="170" cy="36" rx="58" ry="21" class="d-node-dark"/>${text(170, 40, "START", "d-text-on")}` +
      line(170, 57, 170, 82, "d-line", 'marker-end="url(#arr)"') +
      rect(110, 82, 120, 40) + text(170, 106, "sum = 0") +
      line(170, 122, 170, 150, "d-line", 'marker-end="url(#arr)"') +
      `<polygon points="102,150 238,150 226,190 90,190" class="d-node"/>${text(164, 174, "Read score")}` +
      line(170, 190, 170, 218, "d-line", 'marker-end="url(#arr)"') +
      rect(98, 218, 144, 40) + text(170, 242, "sum = sum + score") +
      line(170, 258, 170, 286, "d-line", 'marker-end="url(#arr)"') +
      `<polygon points="170,286 286,326 170,366 54,326" class="d-node"/>${text(170, 330, "More scores?")}` +
      line(286, 326, 380, 326, "d-line", 'marker-end="url(#arr)"') +
      text(332, 316, "Yes", "d-text-sm") +
      line(380, 326, 380, 170, "d-line") +
      line(380, 170, 238, 170, "d-line", 'marker-end="url(#arr)"') +
      line(170, 366, 170, 398, "d-line", 'marker-end="url(#arr)"') +
      text(130, 382, "No", "d-text-sm") +
      `<polygon points="100,398 240,398 228,438 88,438" class="d-node"/>${text(164, 422, "Print sum")}` +
      line(170, 438, 170, 466, "d-line", 'marker-end="url(#arr)"') +
      `<ellipse cx="170" cy="488" rx="58" ry="21" class="d-node-dark"/>${text(170, 492, "STOP", "d-text-on")}`,
      "0 0 500 520",
      "Flowchart for adding a list of scores"
    );
  }

  /* ---------- 3. Recursion tree for fib(5) ---------- */
  function recursionTreeFib() {
    const n = [
      { x: 380, y: 36, t: "fib(5)", c: "d-node" },
      { x: 220, y: 106, t: "fib(4)", c: "d-node" },
      { x: 560, y: 106, t: "fib(3)", c: "d-node-accent" },
      { x: 110, y: 176, t: "fib(3)", c: "d-node-accent" },
      { x: 300, y: 176, t: "fib(2)", c: "d-node" },
      { x: 470, y: 176, t: "fib(2)", c: "d-node" },
      { x: 640, y: 176, t: "fib(1)", c: "d-node" },
      { x: 50, y: 252, t: "fib(2)", c: "d-node" },
      { x: 170, y: 252, t: "fib(1)", c: "d-node" },
      { x: 258, y: 252, t: "fib(1)", c: "d-node" },
      { x: 348, y: 252, t: "fib(0)", c: "d-node" },
      { x: 430, y: 252, t: "fib(1)", c: "d-node" },
      { x: 515, y: 252, t: "fib(0)", c: "d-node" }
    ];
    const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9], [4, 10], [5, 11], [5, 12]];
    const svg =
      arrowDefs +
      edges.map(([a, b]) => line(n[a].x, n[a].y + 18, n[b].x, n[b].y - 18)).join("") +
      n.map((d) => circleNode(d.x, d.y, 24, d.t, d.c, d.c === "d-node-accent" ? "d-text" : "d-text")).join("") +
      text(380, 300, "fib(3) is recomputed twice — the repeated accent nodes show wasted work", "d-text-sm") +
      text(380, 318, "Plain recursion: exponential time  ·  Memoisation: linear time", "d-text-xs");
    return wrap(svg, "0 0 720 330", "Recursion tree for fib(5) showing repeated subproblems");
  }

  /* ---------- 4. Towers of Hanoi ---------- */
  function hanoi() {
    const peg = (x) => `<rect x="${x - 5}" y="70" width="10" height="130" rx="3" class="d-node"/>`;
    const disks = (x, widths) =>
      widths
        .map((w, i) => `<rect x="${x - w / 2}" y="${182 - i * 20}" width="${w}" height="17" rx="4" class="d-node-accent"/>`)
        .join("");
    let s = arrowDefs;
    s += `<rect x="60" y="200" width="600" height="8" rx="4" class="d-node"/>`;
    s += peg(150) + peg(360) + peg(570);
    s += disks(150, [120, 96, 72, 48]);
    s += `<path d="M150 62 C 220 20, 290 20, 352 62" class="d-line-accent" marker-end="url(#arrAccent)"/>`;
    s += text(252, 24, "1", "d-text");
    s += `<path d="M150 118 C 230 96, 420 96, 552 160" class="d-line-accent" marker-end="url(#arrAccent)"/>`;
    s += text(330, 92, "2", "d-text");
    s += `<path d="M360 72 C 430 34, 500 40, 558 64" class="d-line-accent" marker-end="url(#arrAccent)"/>`;
    s += text(466, 34, "3", "d-text");
    s += text(150, 230, "Start peg", "d-text-sm") + text(360, 230, "Helper peg", "d-text-sm") + text(570, 230, "Target peg", "d-text-sm");
    s += text(360, 258, "Move N−1 disks to helper, move largest disk, then move N−1 disks onto it", "d-text-xs");
    return wrap(s, "0 0 720 280", "Towers of Hanoi with three pegs");
  }

  /* ---------- 5. Binary search tree ---------- */
  function bst() {
    const nodes = [
      { x: 360, y: 42, t: "38" },
      { x: 210, y: 116, t: "14" },
      { x: 520, y: 116, t: "56" },
      { x: 130, y: 190, t: "8" },
      { x: 290, y: 190, t: "23" },
      { x: 450, y: 190, t: "47" },
      { x: 600, y: 190, t: "70" },
      { x: 255, y: 264, t: "18" }
    ];
    const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7]];
    let s = arrowDefs;
    s += edges.map(([a, b]) => line(nodes[a].x, nodes[a].y + 18, nodes[b].x, nodes[b].y - 18)).join("");
    s += nodes.map((d) => circleNode(d.x, d.y, 22, d.t)).join("");
    s += line(255, 282, 320, 330, "d-line-accent", 'marker-end="url(#arrAccent)" stroke-dasharray="4 4"');
    s += circleNode(333, 344, 22, "20", "d-node-accent");
    s += text(360, 378, "Insert 20: 20 < 38 → left · 20 > 14 → right · 20 > 18 → right", "d-text-sm");
    s += text(360, 18, "root", "d-text-xs");
    return wrap(s, "0 0 720 396", "Binary search tree with 20 being inserted");
  }

  /* ---------- 6. BST deletion cases ---------- */
  function bstDelete() {
    const panel = (ox, title) => {
      let s = text(ox + 95, 26, title, "d-text");
      s += line(ox + 95, 44, ox + 55, 84) + line(ox + 95, 44, ox + 135, 84);
      s += circleNode(ox + 95, 44, 17, "50");
      s += circleNode(ox + 55, 84, 17, "30", "d-node");
      s += circleNode(ox + 135, 84, 17, "70", "d-node");
      return s;
    };
    let s = arrowDefs;
    s += panel(0, "Case 1 · leaf");
    s += circleNode(30, 132, 14, "20", "d-node");
    s += line(55, 101, 40, 118) + `<path d="M22 150 L 38 150" class="d-line" stroke-dasharray="3 3"/>`;
    s += text(95, 158, "remove 20", "d-text-xs");

    s += panel(240, "Case 2 · one child");
    s += circleNode(255, 132, 14, "20", "d-node");
    s += circleNode(215, 176, 14, "10", "d-node-accent");
    s += line(255, 101, 260, 118) + line(255, 146, 220, 162);
    s += text(335, 158, "bypass node", "d-text-xs");

    s += panel(480, "Case 3 · two children");
    s += circleNode(510, 132, 14, "30", "d-node");
    s += circleNode(465, 176, 14, "20", "d-node");
    s += circleNode(555, 176, 14, "40", "d-node-accent");
    s += line(495, 101, 500, 118) + line(510, 146, 470, 162) + line(510, 146, 550, 162);
    s += text(575, 158, "replace with successor", "d-text-xs");
    s += text(360, 220, "Find the node, then handle three structural cases", "d-text-sm");
    return wrap(s, "0 0 720 240", "Three cases for deleting a node from a binary search tree");
  }

  /* ---------- 7. Hash table with chaining ---------- */
  function hashChaining() {
    const buckets = ["0", "1", "2", "3", "4", "5", "6"];
    const chains = { 1: ["15", "22"], 3: ["3", "16"], 5: ["5"], 6: ["19"] };
    let s = arrowDefs;
    buekts: for (let i = 0; i < buckets.length; i++) {
      const y = 44 + i * 38;
      s += rect(96, y, 58, 30, "d-node", 6);
      s += text(125, y + 20, buckets[i], "d-text");
      if (chains[i]) {
        let px = 154;
        chains[i].forEach((v, j) => {
          s += line(px, y + 15, px + 30, y + 15, "d-line", 'marker-end="url(#arr)"');
          s += circleNode(px + 50, y + 15, 19, v);
          px += 70;
          if (j === chains[i].length - 1) s += text(px - 8, y + 5, "∅", "d-text-sm");
        });
      } else {
        s += text(180, y + 20, "∅", "d-text-sm");
      }
    }
    s += text(125, 28, "buckets", "d-text-xs");
    s += text(300, 28, "linked chains", "d-text-xs");
    s += text(350, 320, "Load factor α = n / m  ·  collisions simply extend the chain", "d-text-sm");
    return wrap(s, "0 0 650 340", "Chained hash table");
  }

  /* ---------- 8. Linear probing ---------- */
  function linearProbing() {
    const vals = ["59", "68", "89", "", "", "", "", "", "28", "19"];
    let s = arrowDefs;
    vals.forEach((v, i) => {
      const x = 48 + i * 63;
      s += rect(x, 74, 56, 46, v ? "d-node-accent" : "d-node", 7);
      s += text(x + 28, 102, v, v ? "d-text" : "d-text-xs", v ? "" : "");
      s += text(x + 28, 140, String(i), "d-text-sm");
    });
    s += text(360, 52, "Table of size 10 (keys 28, 19, 59, 68, 89)", "d-text");
    const probes = [
      ["28", "28 % 10 = 8", "free → slot 8"],
      ["19", "19 % 10 = 9", "free → slot 9"],
      ["59", "59 % 10 = 9", "full → 0"],
      ["68", "68 % 10 = 8", "full → 1"],
      ["89", "89 % 10 = 9", "full → 2"]
    ];
    probes.forEach((p, i) => {
      const y = 176 + i * 24;
      s += text(30, y, p[0], "d-text-sm", 'text-anchor="start"');
      s += text(64, y, p[1], "d-text-xs", 'text-anchor="start"');
      s += text(230, y, p[2], "d-text-xs", 'text-anchor="start"');
    });
    s += text(360, 312, "Linear probing steps forward one slot at a time, wrapping around", "d-text-xs");
    return wrap(s, "0 0 720 330", "Linear probing example");
  }

  /* ---------- 9. Asymptotic bounds ---------- */
  function asymptoticBounds() {
    const panel = (ox, title, sub, curve) => {
      const L = ox + 22, R = ox + 210, T = 44, B = 210;
      let s = text(ox + 130, 26, title, "d-text");
      s += `<path d="M${L} ${T} L${L} ${B} L${R} ${B}" class="d-line"/>`;
      s += text(R, B + 16, "n", "d-text-xs");
      s += curve(L, R, T, B);
      s += text(ox + 130, 248, sub, "d-text-sm");
      return s;
    };
    let s = arrowDefs;
    s += panel(0, "O — upper bound", "f(n) ≤ c·g(n)", (L, R, T, B) => {
      return `<path d="M${L} ${B - 20} C ${L + 60} ${B - 60}, ${R - 50} ${T + 50}, ${R} ${T + 20}" class="d-line" stroke-dasharray="5 4"/>` +
        `<path d="M${L} ${B - 5} C ${L + 60} ${B - 45}, ${R - 50} ${T + 70}, ${R} ${T + 42}" class="d-line-accent"/>` +
        text(R - 34, T + 34, "c·g", "d-text-xs") + text(R - 30, T + 72, "f", "d-text-xs");
    });
    s += panel(240, "Θ — tight bound", "c₁·g ≤ f ≤ c₂·g", (L, R, T, B) => {
      return `<path d="M${L} ${B - 30} C ${L + 60} ${B - 70}, ${R - 50} ${T + 40}, ${R} ${T + 14}" class="d-line" stroke-dasharray="5 4"/>` +
        `<path d="M${L} ${B - 8} C ${L + 60} ${B - 48}, ${R - 50} ${T + 68}, ${R} ${T + 40}" class="d-line-accent"/>` +
        `<path d="M${L} ${B - 48} C ${L + 60} ${B - 88}, ${R - 50} ${T + 24}, ${R} ${T - 2}" class="d-line" stroke-dasharray="5 4"/>`;
    });
    s += panel(480, "Ω — lower bound", "f(n) ≥ c·g(n)", (L, R, T, B) => {
      return `<path d="M${L} ${B - 20} C ${L + 60} ${B - 60}, ${R - 50} ${T + 50}, ${R} ${T + 20}" class="d-line" stroke-dasharray="5 4"/>` +
        `<path d="M${L} ${B - 2} C ${L + 60} ${B - 42}, ${R - 50} ${T + 74}, ${R} ${T + 46}" class="d-line-accent"/>`;
    });
    s += text(360, 278, "Beyond n₀, the bound holds within constant factors", "d-text-xs");
    return wrap(s, "0 0 720 294", "Graphs of Big-O, Big-Theta and Big-Omega bounds");
  }

  /* ---------- 10. Growth-rate curves ---------- */
  function growthChart() {
    const W = 720, H = 430, L = 54, R = 686, T = 24, B = 372;
    const x = (n) => L + ((n - 1) / 9) * (R - L);
    const y = (v) => B - Math.min(v, 100) / 100 * (B - T);
    const series = [
      { name: "n²", color: "var(--danger)", fn: (n) => n * n * 0.85 },
      { name: "2ⁿ", color: "var(--warning)", fn: (n) => Math.pow(2, n) * 0.1 },
      { name: "n log n", color: "var(--accent)", fn: (n) => n * Math.log2(n) * 2.9 },
      { name: "n", color: "var(--success)", fn: (n) => n * 8.6 },
      { name: "log n", color: "var(--text-3)", fn: (n) => Math.log2(n) * 10 },
      { name: "1", color: "var(--text-3)", fn: () => 2 }
    ];
    let s = "";
    for (let i = 0; i <= 4; i++) {
      const gy = T + (i * (B - T)) / 4;
      s += line(L, gy, R, gy, "d-line", 'stroke-dasharray="2 6" opacity="0.55"');
    }
    s += `<path d="M${L} ${T} L${L} ${B} L${R} ${B}" class="d-line"/>`;
    s += text(R - 14, B + 20, "input size n", "d-text-xs");
    s += text(L - 30, T + 8, "time", "d-text-xs", 'transform="rotate(-90 ' + (L - 30) + " " + (T + 8) + ')"');
    series.forEach((sr) => {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const n = 1 + (i / 60) * 9;
        pts.push(`${x(n).toFixed(1)},${y(sr.fn(n)).toFixed(1)}`);
      }
      s += `<polyline points="${pts.join(" ")}" fill="none" stroke="${sr.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    });
    const legend = [
      ["1", "var(--text-3)"], ["log n", "var(--text-3)"], ["n", "var(--success)"],
      ["n log n", "var(--accent)"], ["n²", "var(--danger)"], ["2ⁿ", "var(--warning)"]
    ];
    legend.forEach(([name, color], i) => {
      const lx = 70 + i * 104;
      s += `<rect x="${lx}" y="${H - 26}" width="18" height="3" rx="1.5" fill="${color}"/>`;
      s += text(lx + 24, H - 20, name, "d-text-sm", 'text-anchor="start"');
    });
    return wrap(s, "0 0 720 430", "Comparison of common growth-rate functions");
  }

  /* ---------- 11. Complexity ladder ---------- */
  function complexityLadder() {
    const rows = [
      ["O(1)", "constant", 8, "var(--success)"],
      ["O(log n)", "logarithmic", 16, "var(--success)"],
      ["O(n)", "linear", 28, "var(--accent)"],
      ["O(n log n)", "linearithmic", 42, "var(--accent)"],
      ["O(n²)", "quadratic", 60, "var(--warning)"],
      ["O(n³)", "cubic", 74, "var(--warning)"],
      ["O(2ⁿ)", "exponential", 90, "var(--danger)"],
      ["O(n!)", "factorial", 100, "var(--danger)"]
    ];
    let s = "";
    rows.forEach((r, i) => {
      const y = 34 + i * 38;
      s += text(78, y + 5, r[0], "d-text", 'text-anchor="end"');
      s += rect(92, y - 8, r[2] * 5.3, 22, "d-node", 5);
      s += `<rect x="92" y="${y - 8}" width="${r[2] * 5.3}" height="22" rx="5" fill="${r[3]}" opacity="0.16"/>`;
      s += text(100 + r[2] * 5.3, y + 6, r[1], "d-text-sm", 'text-anchor="start"');
    });
    return wrap(s, "0 0 720 360", "Common complexity classes from fastest to slowest");
  }

  /* ---------- 12. Merge sort ---------- */
  function mergeSort() {
    const cell = (x, y, v, cls = "d-node") => rect(x, y, 46, 28, cls, 5) + text(x + 23, y + 19, v, "d-text");
    let s = arrowDefs;
    const top = [38, 27, 43, 3, 9, 82, 10];
    top.forEach((v, i) => (s += cell(214 + i * 46, 36, v)));
    s += text(360, 22, "unsorted", "d-text-xs");
    s += text(56, 220, "divide", "d-text-sm", 'text-anchor="start"');
    s += text(56, 300, "merge", "d-text-sm", 'text-anchor="start"');
    s += `<path d="M214 76 L 214 122" class="d-line" stroke-dasharray="4 4"/><path d="M536 76 L 536 122" class="d-line" stroke-dasharray="4 4"/>`;
    s += `<path d="M375 76 L 375 122" class="d-line" stroke-dasharray="4 4"/>`;
    s += line(214, 76, 375, 122, "d-line", 'stroke-dasharray="4 4"') + line(536, 76, 375, 122, "d-line", 'stroke-dasharray="4 4"');
    const mid = [
      [38, 27, 43, 3],
      [9, 82, 10]
    ];
    mid[0].forEach((v, i) => (s += cell(108 + i * 46, 126, v)));
    mid[1].forEach((v, i) => (s += cell(436 + i * 46, 126, v)));
    s += `<path d="M130 168 L 130 204 M 252 168 L 252 204 M 470 168 L 470 204 M 560 168 L 560 204" class="d-line" stroke-dasharray="4 4"/>`;
    const sorted = [3, 9, 10, 27, 38, 43, 82];
    sorted.forEach((v, i) => (s += cell(214 + i * 46, 214, v, "d-node-accent")));
    s += `<path d="M260 256 L 300 290 M 350 256 L 350 290 M 470 256 L 430 290 M 560 256 L 500 290" class="d-line-accent" marker-end="url(#arrAccent)"/>`;
    s += text(360, 318, "recursively split until one element, then merge sorted halves", "d-text-xs");
    s += text(360, 342, "O(n log n) time  ·  O(n) extra space", "d-text-sm");
    return wrap(s, "0 0 720 356", "Merge sort divide and merge process");
  }

  /* ---------- 13. Binary search trace ---------- */
  function binarySearch() {
    const arr = [11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99];
    let s = arrowDefs;
    const steps = [
      { text: "Step 1: BEG 1 · END 13 · MID 7 → 55", mid: 6 },
      { text: "Step 2: 40 < 55 → END 6 · MID 3 → 30", mid: 2 },
      { text: "Step 3: 40 > 30 → BEG 4 · MID 5 → 40 found", mid: 4 }
    ];
    steps.forEach((st, row) => {
      const y = 40 + row * 96;
      s += text(360, y - 8, st.text, "d-text-sm");
      arr.forEach((v, i) => {
        const x = 48 + i * 50;
        const isMid = i === st.mid;
        s += rect(x, y + 8, 46, 34, isMid ? "d-node-accent" : "d-node", 5);
        s += text(x + 23, y + 30, v, isMid ? "d-text" : "d-text-sm");
        s += text(x + 23, y + 60, String(i + 1), "d-text-xs");
      });
      if (row < 2) s += line(48, y + 80, 692, y + 80, "d-line", 'stroke-dasharray="2 6" opacity="0.5"');
    });
    s += text(360, 342, "Each comparison halves the remaining search space → O(log n)", "d-text-xs");
    return wrap(s, "0 0 720 356", "Binary search trace for the value 40");
  }

  /* ---------- 14. Divide and conquer ---------- */
  function divideConquer() {
    let s = arrowDefs;
    s += circleNode(360, 40, 30, "", "d-node-accent") + text(360, 44, "n", "d-text");
    s += line(360, 70, 210, 116) + line(360, 70, 510, 116);
    s += circleNode(210, 132, 26, "", "d-node") + text(210, 136, "n/2", "d-text-sm");
    s += circleNode(510, 132, 26, "", "d-node") + text(510, 136, "n/2", "d-text-sm");
    s += line(210, 158, 120, 204) + line(210, 158, 300, 204);
    s += line(510, 158, 420, 204) + line(510, 158, 600, 204);
    [120, 300, 420, 600].forEach((x) => {
      s += circleNode(x, 222, 20, "", "d-node") + text(x, 226, "n/4", "d-text-xs");
    });
    s += line(120, 242, 120, 280) + line(300, 242, 300, 280) + line(420, 242, 420, 280) + line(600, 242, 600, 280);
    [120, 300, 420, 600].forEach((x) => {
      s += rect(x - 26, 280, 52, 26, "d-node-accent", 5) + text(x, 297, "base", "d-text-xs");
    });
    s += `<path d="M120 306 L 300 340 M 300 340 L 420 340 M 420 340 L 600 306" class="d-line-accent" stroke-dasharray="4 4"/>`;
    s += text(66, 170, "divide", "d-text-sm", 'text-anchor="start"');
    s += text(654, 170, "conquer", "d-text-sm", 'text-anchor="end"');
    s += text(360, 358, "combine the solved subproblems into the final answer", "d-text-xs");
    return wrap(s, "0 0 720 372", "Divide and conquer recursion tree");
  }

  /* ---------- 15. Backtracking state-space tree ---------- */
  function backtrackingTree() {
    let s = arrowDefs;
    const L1 = [220, 500];
    const L2 = [110, 330, 390, 610];
    const L3 = [60, 160, 270, 390, 450, 570, 650, 690];
    s += circleNode(360, 32, 20, "ε", "d-node-accent");
    L1.forEach((x, i) => {
      s += line(360, 52, x, 100) + text((360 + x) / 2 + (i ? 10 : -10), 78, i ? "1" : "0", "d-text-xs");
      s += circleNode(x, 118, 18, i ? "1" : "0", i ? "d-node-accent" : "d-node");
    });
    const parents = [0, 0, 1, 1];
    L2.forEach((x, i) => {
      s += line(L1[parents[i]], 136, x, 186) + text((L1[parents[i]] + x) / 2, 164, i % 2 ? "1" : "0", "d-text-xs");
      s += circleNode(x, 204, 16, i % 2 ? "1" : "0", "d-node");
    });
    const leaves = [
      [60, "000", false], [160, "001", false], [270, "010", false], [390, "011", true],
      [450, "100", false], [570, "101", true], [650, "110", true], [690, "111", true]
    ];
    leaves.forEach(([x, label, ok], i) => {
      s += line(L2[Math.floor(i / 2)], 220, x, 268);
      s += circleNode(x, 284, 17, label.slice(-1), ok ? "d-node-accent" : "d-node");
      s += text(x, 316, label, ok ? "d-text-sm" : "d-text-xs");
    });
    s += text(360, 344, "Explore depth-first; prune branches that cannot satisfy the constraint", "d-text-xs");
    return wrap(s, "0 0 720 356", "Backtracking state-space tree for 3-bit strings");
  }

  /* ---------- 16. Minimum spanning tree ---------- */
  function mst() {
    const N = {
      A: [110, 96], B: [318, 60], C: [546, 104], D: [222, 286], E: [512, 286]
    };
    const mstEdges = [["A", "D", "2"], ["D", "E", "2"], ["C", "E", "2"], ["A", "B", "3"], ["B", "C", "3"]];
    const other = [["A", "C", "5"], ["B", "E", "4"], ["B", "D", "5"]];
    let s = arrowDefs;
    const edge = (a, b, label, accent) => {
      const [x1, y1] = N[a], [x2, y2] = N[b];
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      s += line(x1, y1, x2, y2, accent ? "d-line-accent" : "d-line", accent ? 'stroke-width="3"' : 'stroke-dasharray="5 5"');
      s += `<rect x="${mx - 13}" y="${my - 11}" width="26" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>`;
      s += text(mx, my + 3, label, accent ? "d-text-sm" : "d-text-xs");
    };
    other.forEach(([a, b, w]) => edge(a, b, w, false));
    mstEdges.forEach(([a, b, w]) => edge(a, b, w, true));
    Object.entries(N).forEach(([k, [x, y]]) => {
      s += circleNode(x, y, 23, k, "d-node-dark", "d-text-on");
    });
    s += text(360, 342, "Highlighted edges form a minimum spanning tree with total cost 12", "d-text-sm");
    return wrap(s, "0 0 720 356", "Minimum spanning tree on a weighted graph");
  }

  /* ---------- 17. P, NP and NP-complete ---------- */
  function npVenn() {
    let s = "";
    s += `<ellipse cx="356" cy="212" rx="300" ry="164" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>`;
    s += `<circle cx="300" cy="250" r="96" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>`;
    s += `<circle cx="472" cy="152" r="72" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>`;
    s += text(300, 252, "P", "d-text", 'font-size="24" font-weight="700"');
    s += text(300, 274, "solvable fast", "d-text-xs");
    s += text(472, 152, "NP-complete", "d-text-sm");
    s += text(472, 170, "hardest in NP", "d-text-xs");
    s += text(356, 64, "NP", "d-text", 'font-size="18" font-weight="700"');
    s += text(356, 396, "verify a solution fast", "d-text-sm");
    s += text(596, 190, "if any NP-complete\nproblem is in P,\nthen P = NP", "d-text-xs", 'text-anchor="start"');
    return wrap(s, "0 0 720 416", "Relationship between P, NP and NP-complete classes");
  }

  /* ---------- 18. Reduction ---------- */
  function reduction() {
    let s = arrowDefs;
    s += rect(56, 66, 236, 96, "d-node", 12);
    s += text(174, 102, "Hamiltonian Cycle", "d-text");
    s += text(174, 124, "does a cycle visit every vertex?", "d-text-xs");
    s += rect(428, 66, 236, 96, "d-node-accent", 12);
    s += text(546, 102, "Traveling Salesman", "d-text");
    s += text(546, 124, "is there a tour of length ≤ k?", "d-text-xs");
    s += line(292, 114, 420, 114, "d-line-accent", 'stroke-width="2.4" marker-end="url(#arrAccent)"');
    s += text(356, 100, "polynomial reduction", "d-text-xs");
    s += text(360, 210, "If TSP is solvable in polynomial time,", "d-text-sm");
    s += text(360, 230, "then Hamiltonian Cycle is too.", "d-text-sm");
    s += text(360, 262, "Proving a new problem NP-complete:", "d-text-xs");
    s += text(360, 282, "1 · show it is in NP   2 · reduce a known NP-complete problem to it", "d-text-xs");
    return wrap(s, "0 0 720 300", "Polynomial reduction from Hamiltonian cycle to traveling salesman");
  }

  /* ---------- 19. Dynamic programming table for Fibonacci ---------- */
  function dpFib() {
    const vals = ["1", "1", "2", "3", "5", "8"];
    let s = arrowDefs;
    vals.forEach((v, i) => {
      const x = 120 + i * 82;
      s += rect(x, 88, 62, 46, i < 5 ? "d-node" : "d-node-accent", 7);
      s += text(x + 31, 116, v, "d-text");
      s += text(x + 31, 156, `f(${i})`, "d-text-sm");
      if (i < 5) s += line(x + 62, 111, x + 82, 111, "d-line", 'marker-end="url(#arr)"');
    });
    s += text(360, 54, "bottom-up computation: each value stored once", "d-text");
    s += text(360, 202, "f(n) = f(n−1) + f(n−2)", "d-text-sm");
    s += text(360, 228, "No repeated subproblems → O(n) time instead of O(2ⁿ)", "d-text-xs");
    return wrap(s, "0 0 720 250", "Dynamic programming table for Fibonacci numbers");
  }

  window.DIAGRAMS = {
    flowchartSymbols, flowchartSum, recursionTreeFib, hanoi, bst, bstDelete,
    hashChaining, linearProbing, asymptoticBounds, growthChart, complexityLadder,
    mergeSort, binarySearch, divideConquer, backtrackingTree, mst, npVenn, reduction, dpFib
  };
})();
