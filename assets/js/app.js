import { projects, others } from "./projects.js";

const ARROW_OUT =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function projectLinks(p) {
  const out = [];
  if (p.links.live) out.push(`<a class="link-arrow" href="${esc(p.links.live)}" target="_blank" rel="noopener">Ver site${ARROW_OUT}</a>`);
  if (p.links.code) out.push(`<a class="link-arrow" href="${esc(p.links.code)}" target="_blank" rel="noopener">Código${ARROW_OUT}</a>`);
  if (!out.length && p.showRepoNote !== false) out.push('<span class="project__private mono">Repositório privado · código sob demanda</span>');
  return out.join("");
}

function projectCard(p, i) {
  const n = String(i + 1).padStart(2, "0");
  const links = projectLinks(p);
  const img = (v) => `assets/img/projects/${p.slug}-${v}.webp`;
  return `
  <article class="project" data-slug="${esc(p.slug)}">
    <div class="project__visual${p.webOnly ? (p.secondary ? " project__visual--duo" : " project__visual--solo") : ""}">
      <div class="frame project__frame">
        <div class="frame__bar" aria-hidden="true"><span class="frame__dots"><i></i><i></i><i></i></span><span class="frame__url">${esc(p.url)}</span></div>
        <div class="frame__media" data-placeholder="${esc(p.title)}">
          <img src="${img("desktop")}" width="1440" height="900" alt="Tela do ${esc(p.title)} no computador" loading="lazy" decoding="async">
        </div>
      </div>
      ${p.webOnly ? "" : `<div class="phone project__phone" data-placeholder="${esc(p.title)}">
        <div class="phone__body">
          <div class="phone__screen" style="--status-bar: ${esc(p.statusBar || "#fff")}">
            <img src="${img("mobile")}" width="390" height="794" alt="${esc(p.title)} no celular" loading="lazy" decoding="async">
          </div>
        </div>
      </div>`}
      ${p.webOnly && p.secondary ? `<div class="frame project__frame2">
        <div class="frame__bar" aria-hidden="true"><span class="frame__dots"><i></i><i></i><i></i></span><span class="frame__url">${esc(p.secondary.url)}</span></div>
        <div class="frame__media" data-placeholder="${esc(p.title)}">
          <img src="${img(p.secondary.image)}" width="1440" height="900" alt="${esc(p.secondary.alt)}" loading="lazy" decoding="async">
        </div>
      </div>` : ""}
    </div>
    <div class="project__info">
      <div class="project__head">
        <span class="project__num mono" aria-hidden="true">${n}</span>
        <span class="eyebrow">${esc(p.kind)} · ${esc(p.year)}</span>
      </div>
      <h3 class="project__title">${esc(p.title)}</h3>
      <p class="project__summary">${esc(p.summary)}</p>
      <ul class="project__list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="tags">${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
      ${links ? `<div class="project__links">${links}</div>` : ""}
    </div>
  </article>`;
}

export function renderProjects(root) {
  if (!root) return;
  root.innerHTML = projects.map(projectCard).join("");
  // imagem que falhar vira um placeholder desenhado em CSS, sem layout pulando.
  // Só o evento "error": no Chrome, imagem lazy ainda não carregada já diz complete=true e naturalWidth=0.
  root.querySelectorAll("img").forEach((im) => {
    im.addEventListener("error", () => im.closest("[data-placeholder]")?.classList.add("is-missing"), { once: true });
  });
}

export function renderOthers(root) {
  if (!root) return;
  root.innerHTML = others
    .map((o) => {
      const tag = o.href ? "a" : "div";
      const attrs = o.href ? ` href="${esc(o.href)}" target="_blank" rel="noopener"` : "";
      return `
    <li><${tag} class="others__row"${attrs}>
      <span class="mono others__year">${esc(o.year)}</span>
      <span class="others__title">${esc(o.title)}</span>
      <span class="others__desc">${esc(o.desc)}</span>
      <span class="mono others__stack">${esc(o.stack)}</span>
      ${o.href ? ARROW_OUT : ""}
    </${tag}></li>`;
    })
    .join("");
}

function initMenu() {
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  if (!btn || !nav) return;
  const set = (open) => {
    const wasOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", open);
    // teclado: ao abrir, foco no primeiro link; ao fechar com o foco lá dentro, volta para o botão
    if (open && !wasOpen) nav.querySelector("a")?.focus({ preventScroll: true });
    if (!open && nav.contains(document.activeElement)) btn.focus({ preventScroll: true });
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  matchMedia("(min-width: 900px)").addEventListener("change", () => set(false));
}

function initClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const fmt = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Fortaleza" });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 15000);
}

function initHeader() {
  const header = document.querySelector(".header");
  if (!header) return;
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 8);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });
}

renderProjects(document.getElementById("projects-root"));
renderOthers(document.getElementById("others-root"));
initMenu();
initClock();
initHeader();
document.documentElement.classList.add("js");
