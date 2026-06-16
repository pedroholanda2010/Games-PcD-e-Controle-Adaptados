# 🎮 Gamers PCD — Controles Adaptados

Uma plataforma web moderna, acessível e inclusiva dedicada a jogadores com deficiência. Apresentamos soluções de hardware adaptado, recursos, comunidade e guias para tornar os jogos acessíveis a todos.

## ✨ Características

- **Interface Acessível**: Design escuro (WCAG AA+), foco visível, navegação por teclado total
- **Controles Adaptados**: Catálogo completo com modelos reais (Xbox Adaptive Controller, one-hand, joysticks customizados, eye-tracking)
- **Comunidade**: Seção de recursos, links para fóruns (Reddit, Discord) e grupos de suporte
- **Formulário de Contato**: Envie dúvidas, compartilhe adaptações e contribuições
- **Design Gamers**: Tema escuro com gradientes vibrantes (rosa, violeta, azul) para atrair a comunidade

## 🚀 Quick Start

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação & Desenvolvimento

```bash
# Navegue até o diretório
cd c:\Users\ESCOLA\Documents\dev\vilavelha

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Build para Produção

```bash
npm run build
npm run start
```

## 📂 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx           # Layout raiz com header, footer, navegação
│   ├── page.tsx             # Home — apresentação, stats e CTAs
│   ├── globals.css          # Estilos globais, variáveis, acessibilidade
│   ├── controllers/
│   │   └── page.tsx         # Catálogo: XAC, joysticks, teclados, one-hand, DIY
│   ├── resources/
│   │   └── page.tsx         # Fornecedores, comunidades, tutoriais, jogos recomendados
│   ├── about/
│   │   └── page.tsx         # Missão, visão, estatísticas
│   └── contact/
│       └── page.tsx         # Formulário com assuntos categorizados
└── components/
    └── Nav.tsx              # Navegação reutilizável
```

## ♿ Acessibilidade

Desenvolvido com **acessibilidade em primeiro lugar**:

- ✅ **Tema escuro de alto contraste** para pessoas com baixa visão ou sensibilidade à luz
- ✅ **Links de pulo** ("Pular para conteúdo") para navegação por teclado eficiente
- ✅ **Foco visível** em todos os elementos interativos (anel amarelo `focus:ring-2 focus:ring-yellow-300`)
- ✅ **ARIA labels** adequados para navegação e formulários
- ✅ **Semântica HTML5** correta (`<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`)
- ✅ **Suporte mobile** responsivo 100%
- ✅ **Não depende apenas de cor** para comunicar informação
- ✅ **Contraste WCAG AA** em todo o texto

## 📋 Páginas

| Rota | Título | Descrição |
|------|--------|-----------|
| `/` | Início | Home com apresentação, cards de destaque e CTAs para explorar |
| `/controllers` | Controles Adaptados | Catálogo com 6 tipos: XAC, joysticks simples, teclados macros, one-hand, montagem, eye-tracking |
| `/resources` | Recursos & Comunidade | Fornecedores (Microsoft, 8BitDo, Razer), comunidades (Reddit, Discord, AbleGamers), tutoriais DIY |
| `/about` | Sobre | Missão, visão, estatísticas sobre acessibilidade em jogos |

## 🎨 Design & Paleta

```css
--bg: #071028;              /* Azul muito escuro — fundo */
--muted: #94a3b8;           /* Slate cinza — texto secundário */
--accent: #f59e0b;          /* Amarelo — foco e destaque */
```

- **Primário**: Gradientes `pink-500 → violet-500 → blue-500`
- **Texto**: `#e6eef8` (slate-100, branco)
- **Borders**: `#1e293b` (slate-800, sutil)

## 🛠 Stack Tecnológico

- **Framework**: Next.js 14+ (App Router)
- **Linguagem**: TypeScript
- **Estilos**: Tailwind CSS (dark mode nativo)
- **Componentes**: React 18+
- **Formulários**: React hooks (state local, sem backend por agora)

## 📱 Responsividade

- **Mobile** (até 640px): Single-column, navegação compacta
- **Tablet** (641-1024px): 2 colunas, cards em grid
- **Desktop** (1025px+): Full width com max-w-7xl, 3+ colunas

## 🎮 Conteúdo Específico

### Hardware (Página Controles)
- **Xbox Adaptive Controller (XAC)**: ~R$ 1.500, suporte modular
- **Joysticks Grandes**: ~R$ 200-500, botões 3-5cm
- **Teclados Gamers com Macros**: ~R$ 400-800, perfis por jogo
- **One-Hand**: ~R$ 300-1.200, layout mono-mão
- **Montagem/Suporte**: ~R$ 150-400, fixação em C/parafuso
- **Eye-Tracking**: ~R$ 2.000-5.000, Tobii Eye Tracker

### Comunidades (Página Recursos)
- r/DisabledGaming, r/OneHandedGaming (Reddit)
- Discord: Disabled Gamers Community
- AbleGamers (Organização sem fins lucrativos)
- Canais YouTube com tutoriais DIY

### Jogos Recomendados
- The Last of Us Part I/II
- God of War Ragnarök
- Halo Infinite
- Stardew Valley
- Elden Ring (com mods)
- Minecraft

## 🤝 Como Contribuir

Use a página `/contact` para:
- Compartilhar adaptações e DIY
- Sugerir novos controles ou recursos
- Enviar feedback sobre acessibilidade
- Propor parcerias

## 📜 Licença

Projeto aberto para a comunidade. Sinta-se livre para adaptar, modificar e distribuir.

---

**Gamers PCD** — Jogos são para todos. Acessibilidade é possível. 🎮💜

*Desenvolvido com ❤️ pela comunidade de jogadores com deficiência.*
