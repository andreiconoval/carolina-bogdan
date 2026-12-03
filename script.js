(() => {
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Envelope intro ---------- */
  const intro = document.getElementById("intro");
  const seal = document.getElementById("openInvite");

  const openInvite = () => {
    if (intro.classList.contains("is-open")) return;
    intro.classList.add("is-open");
    intro.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      body.classList.remove("locked");
      body.classList.add("ready");
      startPetals();
    }, reduceMotion ? 0 : 1600);
  };

  seal.addEventListener("click", openInvite);
  intro.addEventListener("click", (e) => { if (e.target === intro) openInvite(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === "Escape") openInvite();
  });

  // Stagger indices for the hero entrance and flower line-drawing
  document.querySelectorAll(".hero__frame > :not(.flower)").forEach((el, i) => el.style.setProperty("--i", i));
  document.querySelectorAll(".flower path").forEach((el, i) => el.style.setProperty("--p", i));

  // Skip the envelope when arriving on a deep link (e.g. /#confirmare)
  if (location.hash && location.hash !== "#acasa") {
    intro.style.display = "none";
    body.classList.remove("locked");
    body.classList.add("ready");
    startPetals();
  }

  /* ---------- Countdown ---------- */
  const cd = document.getElementById("countdown");
  const target = new Date(cd.dataset.date).getTime();
  const units = {
    days: cd.querySelector('[data-unit="days"]'),
    hours: cd.querySelector('[data-unit="hours"]'),
    minutes: cd.querySelector('[data-unit="minutes"]'),
    seconds: cd.querySelector('[data-unit="seconds"]'),
  };
  const pad = (n) => String(n).padStart(2, "0");

  const tick = () => {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5);  diff -= h * 36e5;
    const m = Math.floor(diff / 6e4);   diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    units.days.textContent = d;
    units.hours.textContent = pad(h);
    units.minutes.textContent = pad(m);
    units.seconds.textContent = pad(s);
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Scroll reveal (with stagger for siblings) ---------- */
  document.querySelectorAll(".cards, .timeline, .location__grid, .faq__list").forEach((group) => {
    [...group.querySelectorAll(".reveal")].forEach((el, i) => el.style.setProperty("--delay", `${i * 0.12}s`));
  });

  const io = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }),
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Nav ---------- */
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Falling petals ---------- */
  const petalLayer = document.querySelector(".petals");
  function startPetals() {
    if (reduceMotion) return;
    const spawn = () => {
      const p = document.createElement("span");
      // mostly blush/rose, occasionally a deep burgundy one
      const r = Math.random();
      p.className = `petal petal--${r < 0.45 ? 1 : r < 0.85 ? 2 : 3}`;
      p.innerHTML = "<i></i>";
      p.style.left = `${Math.random() * 100}vw`;
      p.style.setProperty("--s", `${10 + Math.random() * 12}px`);
      p.style.setProperty("--d", `${9 + Math.random() * 9}s`);
      p.style.setProperty("--f", `${1.6 + Math.random() * 2.4}s`);
      petalLayer.appendChild(p);
      p.addEventListener("animationend", (e) => { if (e.animationName === "fall") p.remove(); });
    };
    for (let i = 0; i < 10; i++) setTimeout(spawn, i * 300);
    setInterval(() => { if (!document.hidden && petalLayer.childElementCount < 24) spawn(); }, 900);
  }
})();
