# Portfólio redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o portfólio atual por uma página única, estática, de tema claro e técnico, com três projetos reais, experiência, sobre, stack e contato.

**Architecture:** Um `index.html` com o conteúdo fixo; os projetos vêm de `assets/js/projects.js` e são renderizados por `app.js`; `motion.js` aplica GSAP/ScrollTrigger só quando não há `prefers-reduced-motion`. CSS em camadas (`tokens` → `base` → `components` → `sections`).

**Tech Stack:** HTML, CSS, JS (ES modules), GSAP 3 + ScrollTrigger self-hosted, fontes woff2 self-hosted.

**Spec:** `docs/superpowers/specs/2026-12-03-portfolio-redesign-design.md`

## Global Constraints
- Sem build, sem CDN: tudo em `assets/`.
- Cores: fundo `#F7F7F7`, texto `#111111`, destaque `#D22002`, laranja só em hover/realce.
- Fontes: Inter Tight (texto) e JetBrains Mono (técnico).
- Só informação confirmada pelo Hudson (spec + currículo FlowCV 2026-11-03). Nada inventado.
- WhatsApp `https://wa.me/5584991639078`; e-mail `hudson.s19072006@gmail.com`; LinkedIn `linkedin.com/in/hudson-silva-16b1982a0`; Instagram `@hudson_devweb`; GitHub `HudsonSilv2`.
- Imagens em WebP. Contraste AA. Funciona de 360px ao desktop largo.

## Review Focus
1. Sem JS ou com GSAP falhando ao carregar: todo o conteúdo e os projetos continuam visíveis (nada fica com `opacity:0` preso).
2. `prefers-reduced-motion: reduce`: nenhuma animação de scroll roda.
3. Tela de 360px: sem rolagem horizontal, menu utilizável.
4. Navegação só por teclado: foco visível em todos os links e botões.
5. Imagens de projeto lentas: espaço reservado (`width`/`height`), sem layout pulando.

Verificação de cada item: Task 5 (checagem no navegador).

---

### Task 1: Assets reais (screenshots, foto, vendors, fontes)
**Files:** Create `assets/img/projects/{tomaz,stokos,qatu}-{desktop,mobile}.webp`, `assets/img/hudson.webp`, `assets/vendor/gsap.min.js`, `assets/vendor/ScrollTrigger.min.js`, `assets/fonts/*.woff2`, `assets/cv/hudson-silva-cv.pdf`.
- [ ] Screenshot de restaurantetomaz.com.br e stok-os-page.vercel.app em 1440×900 e 390×844.
- [ ] Clonar o capstone (grupo-03) no scratchpad, `docker compose up --build --wait`, capturar catálogo e uma tela logada; `docker compose down -v` depois.
- [ ] Converter tudo para WebP (≤ 200 KB cada); foto nova do Hudson → `hudson.webp`.
- [ ] Baixar GSAP 3 e ScrollTrigger (npm tarball oficial) e as fontes (woff2 latin).
- [ ] Verificar: `ls assets/img/projects` lista 6 arquivos `.webp`.

### Task 2: Base (tokens, reset, layout, componentes)
**Files:** Create `assets/css/{tokens,base,components}.css`; remove `css/`, `js/`, `image/image.png`.
**Produces:** variáveis `--bg --fg --muted --line --accent --accent-2 --font-sans --font-mono --space-* --radius`; classes `.container .eyebrow .btn .btn--primary .btn--ghost .tag .reveal`.
- [ ] `.reveal` só esconde quando `html.js-motion` está presente (Review Focus 1).
- [ ] Verificar: página em branco com fonte e cores corretas.

### Task 3: Conteúdo (index.html + projects.js + app.js)
**Files:** Create `index.html`, `assets/js/projects.js`, `assets/js/app.js`, `404.html`, `robots.txt`, `sitemap.xml`, `assets/css/sections.css`.
**Produces:** `export const projects = [{ slug, title, kind, summary, role, highlights: string[], stack: string[], links: {live?, code?}, images: {desktop, mobile} }]`; `renderProjects(root: HTMLElement): void`.
- [ ] Seções na ordem do spec: header, hero, projetos (Tomaz → StokOS → Qatu), outros trabalhos, experiência, sobre, stack, contato/footer.
- [ ] Textos do spec e do currículo; Qatu sem link de código, marcado "Projeto acadêmico · minha parte: API e infraestrutura".
- [ ] Menu mobile com `aria-expanded`; ícones SVG inline; a seção de projetos traz, dentro do HTML, um fallback (lista simples com links) que `renderProjects` substitui. Meta OG + title + description.
- [ ] Verificar: `python -m http.server 8000` e todas as seções aparecem.

### Task 4: Animações
**Files:** Create `assets/js/motion.js`.
**Produces:** `initMotion(): void` — sai cedo com `matchMedia('(prefers-reduced-motion: reduce)')`; adiciona `html.js-motion` só depois que GSAP carregou.
- [ ] Hero: título revelando por linha; grid de fundo desenhando.
- [ ] Projetos: imagem com leve parallax e entrada em clip-path; contador `01/02/03` mono.
- [ ] Hover dos cards e botões com destaque `#D22002`.
- [ ] Verificar: com reduced-motion emulado, nada anima e tudo visível.

### Task 5: Verificação e entrega
- [ ] Navegador: desktop 1440, mobile 375/360; checar os 5 itens do Review Focus; console sem erros.
- [ ] Commit em branch `feat/redesign` e oferecer PR.
