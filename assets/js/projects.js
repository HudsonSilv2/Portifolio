// Projetos em destaque. Para adicionar um, copie um objeto e ponha as imagens em assets/img/projects/.
// Imagens: <slug>-desktop.webp (16:10) e <slug>-mobile.webp (390×794). Sem versão mobile: webOnly: true.
// statusBar: cor do topo da tela do celular, atrás da câmera. showRepoNote: false esconde o aviso de repositório privado.
// Link de acesso (links.live) só em site público. Em "others", href é opcional.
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
    statusBar: "#0a312f",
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
    links: { code: "https://github.com/HudsonSilv2/StokOS-Page" },
    url: "stokos · app",
    statusBar: "#fefefe",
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
  {
    slug: "agt-passeios",
    title: "AGT Passeios",
    kind: "Produto próprio · AGILE",
    year: "2026",
    summary:
      "App de reservas por assinatura para guias e vendedores de passeio. O guia cadastra a reserva no celular, o app calcula comissão e saldo e abre o WhatsApp do cliente com a confirmação pronta.",
    highlights: [
      "Pré-reserva colada do WhatsApp vira formulário preenchido, por regras e sem IA",
      "Mensalidade por Pix ou cartão, confirmada por webhook",
      "Lista de embarque do dia e relatório de vendas por semana",
      "Dados de cada guia isolados no banco com Row Level Security",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Supabase", "PWA", "Docker"],
    links: {},
    url: "agt passeios · app",
    statusBar: "#f4f1de",
  },
  {
    slug: "diarias",
    title: "Diárias",
    kind: "App web",
    year: "2026",
    summary:
      "Agenda para quem trabalha por diária. Um toque marca o dia trabalhado, e o app soma na hora o total do mês e o acumulado.",
    highlights: [
      "Valor da diária por mês: mudar o preço não altera o histórico",
      "Funciona sem cadastro, com os dados salvos só no aparelho",
      "Backup em arquivo, para exportar e importar",
      "Feito sem framework, com seis paletas de cor",
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    links: {},
    showRepoNote: false,
    url: "diárias · app",
    statusBar: "#3d9d63",
  },
  {
    slug: "agt-fotos",
    title: "AGT Fotos",
    kind: "Cliente · Em testes",
    year: "2026",
    summary:
      "App para registrar a venda de pacotes de foto e calcular a comissão dos guias. O funcionário registra pelo celular, e o administrador acompanha as vendas e paga as comissões.",
    highlights: [
      "Venda registrada mesmo sem internet e enviada depois",
      "Foto só com autorização do cliente, sem metadados e apagada após 30 dias",
      "Comissão por guia, com pagamento, correção e histórico",
      "Testes de API, banco e telas no CI",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Supabase", "PWA", "Docker"],
    links: {},
    url: "agt fotos · app",
    statusBar: "#f4f1de",
  },
];

export const others = [
  {
    title: "Comissões dos Guias",
    desc: "App para restaurantes controlarem a comissão dos guias de turismo",
    stack: "JavaScript · PWA",
    year: "2026",
  },
  {
    title: "FatCat",
    desc: "Jogo para navegador",
    stack: "TypeScript",
    year: "2026",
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
  },
];
