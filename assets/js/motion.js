// Coreografia das animações. Não roda com prefers-reduced-motion nem se o GSAP não carregou:
// nesses casos a página fica estática e todo o conteúdo visível.
export function initMotion() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { gsap, ScrollTrigger } = window;
  if (reduce || !gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("js-motion");

  // ---------- hero ----------
  const title = document.querySelector(".hero__title");
  if (title) title.setAttribute("aria-label", title.textContent.replace(/\s+/g, " ").trim());
  document.querySelectorAll(".hero__title .line__in").forEach((el) => {
    const chars = [...el.childNodes].flatMap((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return [...node.textContent].map((ch) => {
          const s = document.createElement("span");
          s.className = "char";
          s.textContent = ch;
          return s;
        });
      }
      node.classList?.add("char");
      return [node];
    });
    el.replaceChildren(...chars);
    chars.forEach((c) => c.setAttribute("aria-hidden", "true"));
  });

  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  intro
    .from(".bg-grid__inner span", { scaleY: 0, duration: 1.6, stagger: 0.08, ease: "power3.inOut" }, 0)
    .from(".hero__title .char", { yPercent: 115, rotate: 6, duration: 1.2, stagger: 0.035 }, 0.15)
    .from(".hero__meta .eyebrow", { opacity: 0, y: 10, duration: 0.8, stagger: 0.1 }, 0.3)
    .fromTo(".hero__grid", { "--draw": 0 }, { "--draw": 1, duration: 1.4, ease: "power3.inOut" }, 0.4)
    .to(".hero .reveal", { opacity: 1, y: 0, duration: 1, stagger: 0.08, startAt: { y: 24 } }, 0.65)
    .from(".marquee", { opacity: 0, duration: 1 }, 0.9);

  // título do hero escorrega de leve ao rolar
  gsap.to(".hero__title .line:nth-child(2)", {
    xPercent: -6,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  // ---------- revelações genéricas ----------
  ScrollTrigger.batch(".section .reveal", {
    start: "top 88%",
    once: true,
    onEnter: (els) =>
      gsap.fromTo(els, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08 }),
  });

  // ---------- projetos ----------
  gsap.utils.toArray(".project").forEach((card) => {
    const frame = card.querySelector(".project__frame");
    const phone = card.querySelector(".project__phone, .project__frame2");
    const img = card.querySelector(".frame__media img");
    const info = card.querySelectorAll(".project__info > *");

    const intro = gsap
      .timeline({ scrollTrigger: { trigger: card, start: "top 78%", once: true }, defaults: { ease: "expo.out" } })
      .fromTo(frame, { clipPath: "inset(12% 12% 12% 12% round 10px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 10px)", opacity: 1, duration: 1.4 })
      .from(info, { y: 24, opacity: 0, duration: 0.9, stagger: 0.06 }, 0.15);

    // projetos só web (webOnly) não têm celular
    if (phone) {
      intro.from(phone, { y: 80, opacity: 0, duration: 1.2 }, 0.25);
      // parallax: celular sobe mais rápido, screenshot rola por dentro da moldura
      gsap.fromTo(phone, { yPercent: 10 }, {
        yPercent: -10, ease: "none",
        scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
    if (img) {
      gsap.fromTo(img, { yPercent: 0 }, {
        yPercent: -7, ease: "none",
        scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  });

  // ---------- linhas de tabela desenhando ----------
  gsap.utils.toArray(".timeline, .others__list, .stack__grid, .contact__list").forEach((el) => {
    gsap.fromTo(el, { "--draw": 0 }, {
      "--draw": 1, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  // ---------- botões magnéticos (só mouse) ----------
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".btn").forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.2);
        yTo((e.clientY - r.top - r.height / 2) * 0.3);
      });
      btn.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }

  // imagens lazy mudam a altura da página: recalcula os gatilhos
  addEventListener("load", () => ScrollTrigger.refresh());
}

initMotion();
