(() => {
  const cfg = window.SITE_CONFIG || {};
  const EN = document.documentElement.lang === "en";
  const T = EN ? {
    fill: "Please enter your name, a valid email address and a message.",
    notLinked: "The form isn't connected yet. For now, please send a DM on Instagram.",
    mailOpen: "Opening your email app…",
    sending: "Sending…",
    ok: "Thanks! Your message has been sent. I'll get back to you soon.",
    fail: "Sending failed. Please try again later or send an email.",
    name: "Name", email: "Email"
  } : {
    fill: "Vul je naam, een geldig e-mailadres en een bericht in.",
    notLinked: "Het formulier is nog niet gekoppeld. Stuur voorlopig een DM via Instagram.",
    mailOpen: "Je mailprogramma wordt geopend…",
    sending: "Bezig met versturen…",
    ok: "Bedankt! Je bericht is verstuurd. Ik neem snel contact met je op.",
    fail: "Versturen is mislukt. Probeer het later opnieuw of stuur een e-mail.",
    name: "Naam", email: "E-mail"
  };

  /* ---------- Sterrenhemel ---------- */
  const cv = document.getElementById("stars");
  const ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  function resize() {
    cv.width = innerWidth * devicePixelRatio;
    cv.height = innerHeight * devicePixelRatio;
    const n = Math.round((innerWidth * innerHeight) / 5000);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      r: Math.random() * 1.3 * devicePixelRatio + .2,
      s: Math.random() * .25 + .03, t: Math.random() * Math.PI * 2
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const st of stars) {
      st.t += .02;
      if (!still) { st.y += st.s; if (st.y > cv.height) st.y = 0; }
      ctx.globalAlpha = .45 + Math.sin(st.t) * .35;
      ctx.fillStyle = st.r > 1.2 ? "#ffe2a8" : "#ffffff";
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 7); ctx.fill();
    }
    if (!still) requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize(); draw();

  /* ---------- Navigatie ---------- */
  const nav = document.getElementById("nav");
  const links = document.querySelector(".nav-links");
  const toggle = document.querySelector(".nav-toggle");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", e => { if (e.target.tagName === "A") links.classList.remove("open"); });

  /* ---------- Reveal bij scrollen ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* ---------- Lightbox ---------- */
  const tiles = [...document.querySelectorAll(".tile")];
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector(".lb-caption");
  let idx = 0;
  function show(i) {
    idx = (i + tiles.length) % tiles.length;
    const t = tiles[idx];
    lbImg.src = t.dataset.full;
    lbImg.alt = t.querySelector("img").alt;
    lbCap.textContent = t.querySelector("figcaption").textContent;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function close() { lb.hidden = true; document.body.style.overflow = ""; }
  tiles.forEach((t, i) => {
    t.tabIndex = 0;
    t.addEventListener("click", () => show(i));
    t.addEventListener("keydown", e => { if (e.key === "Enter") show(i); });
  });
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = e => { e.stopPropagation(); show(idx - 1); };
  lb.querySelector(".lb-next").onclick = e => { e.stopPropagation(); show(idx + 1); };
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  /* ---------- E-mailadres ---------- */
  const emailLink = document.getElementById("email-link");
  if (cfg.email) {
    emailLink.href = "mailto:" + cfg.email;
    emailLink.textContent = cfg.email;
  } else {
    emailLink.href = "#contact";
  }

  /* Knoppen met data-subject vullen het onderwerp alvast in */
  const form = document.getElementById("contact-form");
  document.querySelectorAll("[data-subject]").forEach(b =>
    b.addEventListener("click", () => { form.onderwerp.value = b.dataset.subject; }));

  /* ---------- Contactformulier ---------- */
  const status = form.querySelector(".form-status");
  function setStatus(msg, cls) { status.textContent = msg; status.className = "form-status " + (cls || ""); }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.botcheck.checked) return;
    let ok = true;
    ["naam", "email", "bericht"].forEach(n => {
      const f = form[n];
      const bad = !f.value.trim() || (n === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) return setStatus(T.fill, "err");

    const data = { naam: form.naam.value.trim(), email: form.email.value.trim(),
                   onderwerp: form.onderwerp.value, bericht: form.bericht.value.trim() };

    // Geen formulierdienst ingesteld: open het mailprogramma van de bezoeker.
    if (!cfg.web3formsKey) {
      if (!cfg.email) return setStatus(T.notLinked, "err");
      const body = `${T.name}: ${data.naam}\n${T.email}: ${data.email}\n\n${data.bericht}`;
      location.href = `mailto:${cfg.email}?subject=${encodeURIComponent("Galactic Miniatures: " + data.onderwerp)}&body=${encodeURIComponent(body)}`;
      return setStatus(T.mailOpen, "ok");
    }

    const btn = form.querySelector("button");
    btn.disabled = true; setStatus(T.sending);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: cfg.web3formsKey,
          subject: "Galactic Miniatures: " + data.onderwerp,
          from_name: "Galactic Miniatures website",
          replyto: data.email,
          ...data
        })
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus(T.ok, "ok");
    } catch {
      setStatus(T.fail, "err");
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
