// Projetos em destaque. Para adicionar um, copie um objeto e ponha as imagens em assets/img/projects/.
// Imagens: <slug>-desktop.webp (16:10) e <slug>-mobile.webp (390×844). Sem versão mobile: webOnly: true.
export const projects = [
  {
    slug: "tomaz",
    title: "Restaurante do Tomaz",
    kind: "Cliente · Freela",
    year: "2026",
    summary:
      "Site institucional de um restaurante à beira-mar em Rio do Fogo/RN. Apresenta o lugar com fotos reais e leva o visitante direto ao WhatsApp e ao mapa.",
    highlights: [
      "Galeria com filtros e lightbox, animada com GSAP e Lenis",
      "SEO local com dados estruturados (schema.org) e sitemap",
      "Headers de segurança e CSP, publicado na Cloudflare",
      "Fotos padronizadas e convertidas para WebP por script",
    ],
    stack: ["HTML", "CSS", "JavaScript", "GSAP", "Cloudflare"],
    links: { live: "https://restaurantetomaz.com.br/" },
    url: "restaurantetomaz.com.br",
  },
  {
    slug: "stokos",
    title: "StokOS",
    kind: "Produto próprio · Em uso por clientes",
    year: "2026",
    summary:
      "PDV e gestão de estoque mobile-first para pequenos negócios: controle de peças, comandas de atendimento e visão financeira, com o estoque atualizado em tempo real.",
    highlights: [
      "Estoque sincronizado entre usuários via Supabase Realtime",
      "Validação do estoque antes de cada venda e estorno automático ao cancelar uma comanda",
      "Relatórios exportáveis em CSV filtrados por contexto",
      "Autenticação com JWT e dados no PostgreSQL",
    ],
    stack: ["React", "Tailwind CSS", "Supabase", "PostgreSQL", "Framer Motion"],
    links: {
      live: "https://stok-os-page.vercel.app/",
      code: "https://github.com/HudsonSilv2/StokOS-Page",
    },
    url: "stok-os-page.vercel.app",
  },
  {
    slug: "qatu",
    title: "Qatu",
    kind: "Projeto acadêmico · Minha parte: API e infraestrutura",
    year: "2026",
    summary:
      "Marketplace de aparelhos usados: vendedores aprovados publicam ofertas, compradores comparam, conversam com o vendedor antes de comprar e avaliam o que compraram. Projeto final de Desenvolvimento de Software 4 na Jala University, feito em grupo.",
    highlights: [
      "API REST em Node.js com Clean Architecture e especificação OpenAPI 3.1",
      "Login com Keycloak (OpenID Connect) e papéis de comprador, vendedor e admin",
      "Catálogo no padrão JSON:API com paginação, filtros e ordenação",
      "Docker Compose com proxy nginx em HTTPS, containers sem root e CI no GitLab",
    ],
    stack: ["Node.js", "PostgreSQL", "Keycloak", "Docker", "nginx", "GitLab CI"],
    links: {},
    url: "qatu · ambiente local",
    webOnly: true, // só versão web: sem mockup de celular
    // segunda tela sobreposta no lugar do celular
    secondary: { image: "catalogo", url: "qatu · produtos", alt: "Catálogo de produtos do Qatu com filtros" },
  },
];

export const others = [
  {
    title: "FatCat",
    desc: "Jogo para navegador",
    stack: "TypeScript",
    year: "2026",
    href: "https://fat-cat-game-five.vercel.app",
  },
  {
    title: "UNO · API",
    desc: "Backend do jogo UNO com usuários, partidas e baralho",
    stack: "Node.js · Express · Sequelize",
    year: "2026",
    href: "https://github.com/HudsonSilv2/uno-capstone",
  },
  {
    title: "Prolumi",
    desc: "Landing page de uma empresa de iluminação",
    stack: "React · Vite · Tailwind",
    year: "2026",
    href: "https://prolumi-page.vercel.app",
  },
];
