// Drifting fireflies behind the page.
(function () {
  const c = document.getElementById('sky');
  if (!c) return;
  const x = c.getContext('2d');
  let w, h, flies = [];
  function size() {
    w = c.width = innerWidth * devicePixelRatio;
    h = c.height = innerHeight * devicePixelRatio;
    const n = Math.round(Math.min(46, innerWidth / 28));
    flies = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
      p: Math.random() * Math.PI * 2, s: .6 + Math.random() * 1.2
    }));
  }
  function tick() {
    x.clearRect(0, 0, w, h);
    for (const f of flies) {
      f.p += .02; f.x += f.vx * devicePixelRatio; f.y += f.vy * devicePixelRatio;
      f.vx += (Math.random() - .5) * .02; f.vy += (Math.random() - .5) * .02;
      f.vx = Math.max(-.4, Math.min(.4, f.vx)); f.vy = Math.max(-.4, Math.min(.4, f.vy));
      if (f.x < 0) f.x = w; if (f.x > w) f.x = 0; if (f.y < 0) f.y = h; if (f.y > h) f.y = 0;
      const a = .25 + .55 * (Math.sin(f.p) * .5 + .5);
      const r = 14 * f.s * devicePixelRatio;
      const g = x.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
      g.addColorStop(0, `rgba(255,230,168,${a})`);
      g.addColorStop(.25, `rgba(255,211,107,${a * .5})`);
      g.addColorStop(1, 'rgba(255,211,107,0)');
      x.fillStyle = g; x.beginPath(); x.arc(f.x, f.y, r, 0, 7); x.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener('resize', size);
  size(); tick();
})();
