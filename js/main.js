(function () {
  const now = new Date();
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(now.getFullYear());
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  document
    .querySelectorAll(".hero, .section, .card, .timeline article, .contact-card")
    .forEach((el) => io.observe(el));

  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
    }
  });

  const canvas = document.getElementById("fx-grid");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let stars = [];

  const setup = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: Math.min(180, Math.floor((w * h) / 14000)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 1.2 + 0.3,
      a: Math.random() * 0.45 + 0.2,
      dx: (Math.random() - 0.5) * 0.18,
      dy: (Math.random() - 0.5) * 0.18
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(96,177,255,0.09)";
    ctx.lineWidth = 1;

    for (let x = 0; x < w; x += 52) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    for (let y = 0; y < h; y += 52) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    stars.forEach((s) => {
      s.x += s.dx * s.z;
      s.y += s.dy * s.z;

      if (s.x < -8) s.x = w + 8;
      if (s.x > w + 8) s.x = -8;
      if (s.y < -8) s.y = h + 8;
      if (s.y > h + 8) s.y = -8;

      ctx.beginPath();
      ctx.fillStyle = `rgba(66,232,244,${s.a})`;
      ctx.arc(s.x, s.y, s.z, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  };

  setup();
  draw();
  window.addEventListener("resize", setup);
})();
