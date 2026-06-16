export default function Controllers() {
  const controllers = [
    {
      title: "Joystick Adaptado XAC (Xbox Adaptive Controller)",
      desc: "O controle adaptativo oficial da Microsoft com suporte modular para montagem em qualquer posição, botões customizáveis e sensibilidade ajustável.",
      price: "~R$ 1.500",
      features: ["Botões plug-and-play", "Mapeamento via Xbox", "Suporte para 1-4 mãos", "Compatível com PC/Xbox"],
      brand: "Microsoft",
    },
    {
      title: "Joystick Simples (Botões Grandes)",
      desc: "Joystick ergonômico com botões de grande área sensível, ideal para quem tem tremores ou dificuldade motora fina.",
      price: "~R$ 200-500",
      features: ["Botões de 3-5cm", "Antiderrapante", "Baixa resistência", "USB ou sem fio"],
      brand: "Vários",
    },
    {
      title: "Teclado Gamer com Macros",
      desc: "Teclado mecânico compacto com perfis programáveis por jogo. Ideal para RPGs e jogos que exigem muitos comandos.",
      price: "~R$ 400-800",
      features: ["Macros personalizadas", "Chaves programáveis", "RGB ajustável", "Layout compacto"],
      brand: "Corsair, SteelSeries, Razer",
    },
    {
      title: "Controle One-Hand (Mão Única)",
      desc: "Dispositivos projetados especificamente para operação com uma mão, com layout ergonômico e todos os botões ao alcance do polegar.",
      price: "~R$ 300-1.200",
      features: ["Layout mono-mão", "Botões no polegar", "Leve (100-200g)", "Customizável"],
      brand: "XAC, 8BitDo Ultimate, DIY",
    },
    {
      title: "Joystick de Montagem (Pedestal/Suporte)",
      desc: "Joystick fixado em pedestal, mesa ou cadeira. Ótimo para quem não consegue segurar o controle ou precisa de posição fixa.",
      price: "~R$ 150-400",
      features: ["Fixação em C/parafuso", "Altura ajustável", "Suporta qualquer joystick", "Estável"],
      brand: "Vários fabricantes",
    },
    {
      title: "Eye-Tracking / Rastreamento Ocular",
      desc: "Sistema que permite jogar apenas com os olhos. Integrado com software de mapeamento de comandos via movimentos visuais.",
      price: "~R$ 2.000-5.000",
      features: ["Rastreamento de olho", "Blinks como botão", "Software compatível", "Sem necessidade de mãos"],
      brand: "Tobii Eye Tracker",
    },
  ];

  const tips = [
    "Comece testando com simuladores e jogos indie acessíveis antes de investir em hardware caro.",
    "Ajuste sensibilidade e deadzone no jogo ou via software específico para seu tipo de deficiência.",
    "Use etiquetas táteis ou texturas para identificar botões importantes sem olhar.",
    "Considere soluções modulares (XAC) que permitem adicionar acessórios conforme necessário.",
    "Procure por grupos de DIY na comunidade para adaptações customizadas e de baixo custo.",
    "Muitos jogos modernos têm configurações nativas de acessibilidade — explore as opções antes de adaptar controles.",
  ];

  const games = [
    "The Last of Us Part I/II",
    "God of War (2018/Ragnarök)",
    "Halo Infinite",
    "Xbox Game Pass",
    "Forza Horizon 5",
    "Elden Ring (com mods)",
    "Stardew Valley",
    "Minecraft",
  ];

  return (
    <div className="min-h-screen">
      <header className="mb-8">
        <h2 className="text-4xl font-extrabold mb-2">Controles Adaptados 🎮</h2>
        <p className="text-slate-300 text-lg">Explore opções de hardware para tornar qualquer jogo acessível ao seu tipo de mobilidade.</p>
      </header>

      {/* Hardware Options */}
      <section className="mb-12">
        <h3 className="mb-6 text-2xl font-bold text-pink-400">Opções de Hardware</h3>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {controllers.map((c) => (
            <article
              key={c.title}
              className="rounded-lg border border-slate-700 bg-slate-900/50 p-5 hover:border-pink-500/50 hover:bg-slate-900/70 transition backdrop-blur"
            >
              <h4 className="text-lg font-bold text-pink-300 mb-1">{c.title}</h4>
              <p className="text-xs text-slate-400 mb-3">📦 {c.brand}</p>
              <p className="text-sm text-slate-300 mb-3">{c.desc}</p>
              <p className="font-semibold text-yellow-400 mb-3">{c.price}</p>
              <ul className="text-xs text-slate-300 space-y-1">
                {c.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-violet-400 font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Tips Section */}
      <section className="mb-12 rounded-lg bg-slate-900/30 border border-slate-700 p-6">
        <h3 className="mb-4 text-2xl font-bold text-violet-400">💡 Dicas de Seleção e Configuração</h3>
        <ul className="grid gap-3 md:grid-cols-2 text-slate-300 text-sm">
          {tips.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/30 text-violet-300 text-xs font-bold">
                {idx + 1}
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Games with Native Accessibility */}
      <section className="mb-12 rounded-lg bg-slate-900/30 border border-slate-700 p-6">
        <h3 className="mb-4 text-2xl font-bold text-blue-400">🎯 Jogos com Acessibilidade Nativa</h3>
        <p className="text-slate-300 mb-4 text-sm">Estes títulos têm suporte excelente para controles adaptados e configurações nativas:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {games.map((game) => (
            <div key={game} className="rounded bg-slate-800/50 px-3 py-2 text-sm font-medium text-slate-200 border border-slate-700 hover:border-blue-500/50 transition">
              {game}
            </div>
          ))}
        </div>
      </section>

      {/* DIY/Community Section */}
      <section className="rounded-lg bg-linear-to-br from-violet-900/20 via-pink-900/20 to-blue-900/20 border border-slate-700 p-6">
        <h3 className="mb-3 text-2xl font-bold text-yellow-400">🛠️ DIY & Comunidade</h3>
        <p className="text-slate-300 mb-4">
          Não encontrou a solução ideal? A comunidade PCD cria adaptações caseiras todos os dias. Recursos:
        </p>
        <ul className="text-slate-300 space-y-2 text-sm">
          <li>🔗 Grupos no Reddit: r/DisabledGaming, r/OneHandedGaming</li>
          <li>📺 Canais YouTube com tutoriais DIY de controles adaptados</li>
          <li>💬 Discord de comunidades PCD gamer</li>
          <li>📋 Repositórios de código aberto para mapeamento de botões</li>
        </ul>
        <p className="text-slate-300 mt-4 text-sm">
          <a href="/resources" className="text-yellow-400 font-semibold hover:text-yellow-300 underline">Veja recursos e dicas para compartilhar sua adaptação →</a>
        </p>
      </section>
    </div>
  );
}
