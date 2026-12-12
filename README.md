# GPD — Currículo Vivo de Guilherme Padovine

Portfólio/currículo vivo **100% estático** (JAMstack) de **Guilherme Padovine** (`GuiPadoDevs` / `GPD`) — Desenvolvedor Fullstack & DevOps.

**Stack:** Astro · Tailwind CSS v4 · Motion (vanilla) · Astro View Transitions (`ClientRouter`).

## Rodando

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + build estático em dist/
npm run preview   # serve o build
```

## Deploy na Vercel

Importe o repositório na Vercel — o preset **Astro** é detectado automaticamente (build `npm run build`, output `dist/`). Nenhum adapter ou backend necessário.

## Estrutura

```
src/
├── assets/profile-banner.png   # arte GPD (otimizada para WebP/srcset no build)
├── data/
│   ├── profile.ts              # ⭐ todo o conteúdo do currículo (tipado)
│   └── media.ts                # quais imagens usar no hero / banner / OG
├── layouts/BaseLayout.astro    # SEO, OG, JSON-LD, fontes, View Transitions
├── scripts/motion.ts           # coreografia: reveals, scroll, tilt, abas, filtro FLIP
├── styles/global.css           # tokens (@theme) e componentes base
├── components/
│   ├── Nav.astro               # navegação fixa + progresso de scroll + menu mobile
│   ├── Hero.astro              # foto/arte, posicionamento, links rápidos
│   ├── Banner.astro            # faixa panorâmica da arte com scroll choreography
│   ├── About.astro             # Sobre & Liderança/Comunicação
│   ├── Stack.astro             # pipeline de entrega + filtro animado de tecnologias
│   ├── Experience.astro        # timeline + abas Fullstack/DevOps
│   ├── Education.astro         # Formação, Cyber AWS, IA, práticas, idiomas
│   ├── Footer.astro            # contato direto (copiar e-mail, WhatsApp, redes)
│   └── ui/                     # Icon, Logo, SectionHeading, BackgroundMesh
└── pages/
    ├── index.astro             # currículo vivo
    ├── cv.astro                # versão limpa para impressão / PDF
    └── 404.astro
```

## Tokens de design

| Token | Cor | Uso |
| --- | --- | --- |
| `ink` | `#0E1317` | fundo |
| `surface` / `line` | `#131A20` / `#1E2C36` | cards e bordas |
| `petrol` | `#1A2E35` | malha de dados/ondas |
| `brand` / `brand-deep` / `brand-soft` | `#6D28D9` / `#5B21B6` / `#A78BFA` | identidade GPD |
| `tech` / `tech-soft` | `#38BDF8` / `#7DD3FC` | sistemas / infra |
| `fg` / `muted` | `#F8FAFC` / `#94A3B8` | texto |

## Trocando imagens

Coloque o arquivo em `src/assets/` e ajuste `src/data/media.ts`. Um **retrato vertical** (ex. 1200×1500) em `heroImage` deixa o card do hero mais nítido; ajuste `heroFocus` para enquadrar o rosto.

## Acessibilidade & performance

- `prefers-reduced-motion`: sem reveals/parallax, trocas instantâneas.
- Conteúdo visível mesmo sem JS (o estado oculto só é aplicado quando o script de animação está ativo).
- Fontes self-hosted (variable, `unicode-range`), imagens otimizadas, CSS de fundo gerado em build-time.
