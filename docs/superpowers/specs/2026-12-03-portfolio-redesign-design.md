# Portfólio do Hudson: redesign do zero

Data: 2026-12-03 · Status: aguardando aprovação

## Por quê
O site atual tem texto genérico, projetos de exemplo ("Projeto 1, 2, 3") e rodapé de 2025. Hudson quer uma **vitrine do que vem fazendo ultimamente**, que sirva igualmente para clientes de freela e para recrutadores. Ninguém é o público "principal": o site mostra trabalho real e deixa fácil falar com ele.

## Objetivos
- Mostrar três projetos reais com screenshots reais: Restaurante do Tomaz, StokOS e Qatu.
- Apresentar Hudson como **Desenvolvedor Full Stack**, 4º semestre de Engenharia de Software (Jala, 2025–2028), aberto a **freela, estágio e PJ remoto**.
- Mostrar a experiência do currículo (Geowellex, freelas e projetos desde 2018).
- Contato em um clique: WhatsApp, e-mail, LinkedIn, Instagram e currículo em PDF.

## Não-objetivos
- Blog, CMS, i18n, formulário de contato com backend.
- Labs da faculdade, projeto TH, barras de "nível de habilidade".

## Anti-objetivos (falha mesmo funcionando)
- Cara de template genérico ou de "site feito por IA" (gradientes roxos, cards iguais, emojis como ícones).
- Animação que atrapalha a leitura ou deixa o site lento no celular.
- Texto inventado: números, clientes ou feitos que Hudson não confirmou.

## Abordagem (escolhida pelo Hudson)
| Opção | Prós | Contras |
|---|---|---|
| **1. HTML + CSS + JS puros, sem build** ✅ | mesma base do site do Tomaz, zero dependência, publica direto no GitHub Pages ou Vercel | adicionar projeto exige editar arquivo (mitigado com `projects.js`) |
| 2. Astro | projetos em Markdown, fácil de crescer | Node + build para uma página só |
| 3. React + Vite | mostra React | peso e SEO pior para uma vitrine |

## Visual (decidido)
- **Tema claro**, técnico e minimalista, um pouco criativo.
- Fundo `#F7F7F7`, texto quase preto, **destaque único `#D22002`** (vermelho da logo da Agile), com uma variação laranja só para hover e realces.
- Tipografia: sans-serif para o texto e **mono** para os detalhes técnicos (labels, stack, datas, numeração de seções). Fontes self-hosted (woff2).
- Linhas finas de grid e bordas de 1px no lugar de sombras pesadas.
- **Animações com GSAP + ScrollTrigger** (self-hosted, como no Tomaz): revelação de títulos, screenshots entrando no scroll, hover com personalidade nos cards. Tudo desliga com `prefers-reduced-motion`.

## Conteúdo, na ordem da página
1. **Header**: nome, links das seções e botão "Falar comigo".
2. **Hero**: "Hudson Silva — Desenvolvedor Full Stack", uma linha de posicionamento (Natal/RN, sistemas web para negócios reais, backend e arquitetura), status "disponível para freela, estágio e PJ remoto" e dois botões de mesmo peso: *Ver projetos* e *Falar comigo*.
3. **Projetos em destaque**, um bloco grande para cada:
   - **Restaurante do Tomaz** (cliente real, Rio do Fogo/RN): site institucional estático com GSAP e Lenis, galeria com filtros e lightbox, SEO com schema.org, CSP e headers de segurança, Cloudflare. Link para restaurantetomaz.com.br. O repo é privado, então vai sem link de código.
   - **StokOS** (produto próprio, já com clientes e aberto a novos): PDV e gestão de estoque mobile-first em React, Tailwind, Supabase e PostgreSQL. Links para o site na Vercel e para o GitHub.
   - **Qatu** (capstone de DS4 na Jala, marketplace em grupo; **a parte do Hudson foi API e infraestrutura**): API Node com Clean Architecture, PostgreSQL, Keycloak (OIDC), Docker Compose, nginx com HTTPS, OpenAPI 3.1, JSON:API e CI no GitLab. O repo é privado, então o card diz "projeto acadêmico".
4. **Outros trabalhos**: lista curta (FatCat, Prolumi, uno-capstone) com links.
5. **Experiência**: linha do tempo tirada do currículo, com Geowellex (05/2026–10/2026, backend PHP/Laravel, Reverb e WebSockets), Freelancer (2022–2024) e Projetos independentes e acadêmicos (2018–hoje).
6. **Sobre**: foto nova, texto curto, formação e idiomas (PT nativo, ES e EN intermediários).
7. **Stack**: grupos Backend, Frontend, Dados e ferramentas, e "Estudando agora" (Kubernetes, Kotlin, React Native).
8. **Contato / footer**: WhatsApp +55 84 99163-9078 (link `wa.me`), e-mail, LinkedIn, Instagram `@hudson_devweb`, GitHub e botão "Baixar currículo".

## Imagens dos projetos
- Tomaz e StokOS: screenshots dos sites no ar, tiradas com o navegador em desktop e mobile.
- Qatu: clonar o repo do grupo e subir com `docker compose`, para capturar o catálogo e o painel com os dados de demonstração.
- Tudo convertido para **WebP** e com tamanho otimizado.

## Estrutura de arquivos
```
index.html
assets/css/  tokens.css · base.css · components.css · sections.css
assets/js/   projects.js (dados dos projetos) · app.js · motion.js
assets/vendor/ gsap, ScrollTrigger
assets/fonts/  assets/img/  assets/cv/hudson-silva-cv.pdf
404.html · robots.txt · sitemap.xml
```
Os arquivos antigos (`css/index.css`, `js/`, `image/image.png`) saem.

## Restrições
- Funciona sem build. Publica no **GitHub Pages ou na Vercel**.
- Responsivo de 360px até desktop largo, com contraste AA.
- Sem formulário do formsubmit (expunha o e-mail no HTML) e sem Font Awesome via CDN: os ícones são SVG inline.

## Pendências do Hudson (não bloqueiam o início)
- Se a **Agile** deve aparecer no site (nome, o que faz, link) ou serve só de origem da cor.
- O **currículo melhorado** em PDF. Até lá vai o atual.

## Calls que eu fiz (dá para corrigir)
- Ordem dos destaques: Tomaz → StokOS → Qatu (cliente real primeiro, arquitetura por último).
- Fontes: Inter Tight (texto) + JetBrains Mono (técnico).
- O título do currículo diz "Backend / Full Stack | PHP · Laravel · React"; no site uso só "Desenvolvedor Full Stack", como você pediu.
