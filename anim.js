// Animated figures. Use <div class="viz" data-viz="name"></div> anywhere.
(() => {
  const R = "#b3112e", W = "#f6f3ee", G = "#8b847c";
  const list = n => Array.from({ length: n }, (_, i) => i);
  const rect = (x, y, w, h, f, x2 = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const dot = (x, y, r, f, x2 = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
  const text = (x, y, t, f = G) => `<text x="${x}" y="${y}" fill="${f}" font-size="18" text-anchor="middle">${t}</text>`;
  const delay = s => `style="animation-delay:-${s.toFixed(2)}s"`;
  const line = (d, x = "") => `<path d="${d}" fill="none" stroke="${G}" stroke-width="2" ${x}/>`;
  const heights = [90, 60, 110, 40, 75, -50, -95, -35, -80, -65];

  const VIZ = {
    // disease signature (top) and a drug that flips to oppose it (bottom)
    starlincs: () => line("M60 135H540M60 285H540") +
      heights.map((h, i) => rect(75 + i * 46, h > 0 ? 135 - h : 135, 26, Math.abs(h), h > 0 ? R : G) +
        rect(75 + i * 46, h > 0 ? 285 - h * .8 : 285, 26, Math.abs(h) * .8, W,
          `class="flip" style="transform-origin:0 285px;transition-delay:${i * 50}ms"`)).join("") +
      text(300, 28, "disease signature") + text(300, 385, "drug signature reverses it"),

    // reads fall into chromosome bins; chromosome 21 is raised
    pluton: () => list(40).map(i => rect(65 + (i * 97) % 470, 30, 22, 5, i % 4 ? G : W,
        `class="fall" ${delay((i * .37) % 2.4)}`)).join("") +
      list(22).map(i => rect(62 + i * 22, i === 20 ? 240 : 285 + (i % 3) * 5, 14,
        i === 20 ? 100 : 55 - (i % 3) * 5, i === 20 ? R : W, i === 20 ? 'class="pulse"' : "")).join("") +
      line("M55 285H545", 'stroke-dasharray="5 5"') + text(509, 370, "chr21", W),

    // jobs are sent from a scheduler to compute nodes, whose load bars fill
    daedalus: () => [70, 170, 270].map((y, n) =>
        line(`M140 200C240 200 240 ${y + 35} 350 ${y + 35}`) +
        `<rect x="350" y="${y}" width="180" height="70" fill="none" stroke="${G}" stroke-width="2"/>` +
        list(3).map(i => rect(368, y + 14 + i * 17, 144, 8, i === n ? R : W, `class="load" ${delay(i * .5 + n * .3)}`)).join("") +
        list(3).map(i => rect(-6, -6, 12, 12, R,
          `class="job" style="offset-path:path('M140 200C240 200 240 ${y + 35} 350 ${y + 35}');animation-delay:-${i * .6 + n * .2}s"`)).join("")
      ).join("") + rect(60, 160, 80, 80, W) + text(100, 268, "scheduler") + text(440, 378, "HPC nodes"),

    // expression of one marker gene across cell types, as violins with cells
    scrna: () => line("M60 40V330H560") +
      [["T", 250, 30], ["NK", 215, 36], ["B", 120, 28], ["Mono", 100, 40], ["Epi", 290, 18]].map(([name, mid, spread], i) => {
        const x = 110 + i * 100;
        const width = y => 36 * Math.exp(-(((y - mid) / spread) ** 2)) + 16 * Math.exp(-(((y - 305) / 14) ** 2)) + 1;
        const ys = list(61).map(k => 45 + k * 4.75);
        const shape = "M" + ys.map(y => `${x - width(y)} ${y}`).join("L") + "L" +
          ys.slice().reverse().map(y => `${x + width(y)} ${y}`).join("L") + "Z";
        return `<path d="${shape}" fill="${i % 2 ? G : R}" class="violin" ${delay(i * .3)}/>` +
          list(26).map(k => {
            const y = k % 4 ? mid + Math.sin(k * 2.7) * spread : 305 + Math.sin(k) * 14;
            return dot(x + Math.sin(k * 5.1) * width(y) * .7, y, 2.5, W, `class="jitter" ${delay(k * .13)}`);
          }).join("") + text(x, 355, name);
      }).join("") + text(300, 388, "gene expression by cell type", W),

    // files travel from your computer through a tunnel to another device
    "go-tunnel": () => list(6).map(i => `<ellipse cx="${200 + i * 40}" cy="200" rx="24" ry="70" fill="none" stroke="${i % 2 ? R : G}" stroke-width="2" class="pulse" ${delay(i * .25)}/>`).join("") +
      `<g fill="none" stroke="${W}" stroke-width="3"><path d="M50 160h100v70H50zM35 245h130M470 140h70v120h-70zM495 248h20"/></g>` +
      list(4).map(i => rect(150, 191, 24, 18, W, `class="send" ${delay(i * .6)}`)).join("") +
      text(100, 290, "your computer") + text(505, 290, "recipient"),

    // bookmarks and applications get ticked off on a front page
    "daily-keep": () => rect(110, 35, 380, 330, W) + text(300, 80, "THE DAILY KEEP", "#000") +
      rect(135, 95, 330, 3, "#000") +
      list(5).map(i => `<rect x="140" y="${120 + i * 45}" width="22" height="22" fill="none" stroke="#000" stroke-width="2"/>` +
        `<path d="M144 ${131 + i * 45}l6 7l12-15" fill="none" stroke="${R}" stroke-width="4" class="tick" ${delay(3 - i * .45)}/>` +
        rect(180, 122 + i * 45, 270 - (i % 3) * 40, 6, "#000") + rect(180, 135 + i * 45, 180 + (i % 2) * 60, 4, G)).join("")
  };

  document.querySelectorAll(".viz").forEach(el => {
    const draw = VIZ[el.dataset.viz];
    if (!draw) return;
    el.tabIndex = 0;
    el.innerHTML = `<svg viewBox="0 0 600 400" role="img" aria-label="${el.dataset.viz} illustration">${draw()}</svg>`;
  });
})();
