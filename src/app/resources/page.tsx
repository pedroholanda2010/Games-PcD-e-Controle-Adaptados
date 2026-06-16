export default function Resources() {
  const resources = [
    {
      category: "Fornecedores Internacionais",
      items: [
        { name: "Xbox Adaptive Controller (Microsoft)", url: "#" },
        { name: "Azerty & Associates (Controles adaptados)", url: "#" },
        { name: "8BitDo (Controles Bluetooth)", url: "#" },
        { name: "Redragon (Periféricos gamers)", url: "#" },
      ],
    },
    {
      category: "Comunidades Online",
      items: [
        { name: "r/DisabledGaming (Reddit)", url: "#" },
        { name: "r/OneHandedGaming (Reddit)", url: "#" },
        { name: "Discord: Disabled Gamers Community", url: "#" },
        { name: "AbleGamers (Organização sem fins lucrativos)", url: "#" },
      ],
    },
    {
      category: "Guias & Tutoriais",
      items: [
        { name: "DIY Joystick Adaptation (YouTube)", url: "#" },
        { name: "WCAG 2.1 Game Accessibility", url: "#" },
        { name: "Documentos AbleGamers Accessibility Guidelines", url: "#" },
        { name: "Setup Guide: Xbox Adaptive Controller", url: "#" },
      ],
    },
    {
      category: "Softwares & Ferramentas",
      items: [
        { name: "AutoHotkey (Remapeamento de teclas)", url: "#" },
        { name: "JoyToKey (Mapeador de joystick)", url: "#" },
        { name: "Accessibility Inspector (Windows)", url: "#" },
        { name: "Controller Companion (Steam)", url: "#" },
      ],
    },
  ];

  const gamesList = [
    { title: "The Last of Us Part I", reason: "Compatibilidade total com XAC, menu acessível" },
    { title: "God of War Ragnarok", reason: "Suporte a controles adaptados, fontes grandes" },
    { title: "Halo Infinite", reason: "Mapeamento customizável total, subtítulos completos" },
    { title: "Stardew Valley", reason: "Jogo casual, fácil de adaptar, sem limite de tempo" },
    { title: "Elden Ring (com mods)", reason: "Comunidade criou mods de acessibilidade" },
    { title: "Minecraft", reason: "Configurável, modo criativo relaxante" },
  ];

  return (
    <div className="min-h-screen">
      <header className="mb-8">
        <h2 className="text-4xl font-extrabold mb-2">Recursos & Comunidade 📚</h2>
        <p className="text-slate-300 text-lg">Links, guias, fornecedores e comunidades que apoiam acessibilidade em jogos.</p>
      </header>

      {/* Resources by Category */}
      <section className="mb-12">
        <h3 className="mb-6 text-2xl font-bold text-violet-400">Links Úteis</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {resources.map((cat) => (
            <article
              key={cat.category}
              className="rounded-lg border border-slate-700 bg-slate-900/50 p-5 hover:bg-slate-900/70 hover:border-violet-500/50 transition backdrop-blur"
            >
              <h4 className="text-lg font-bold text-violet-300 mb-4">{cat.category}</h4>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.url}
                      className="text-yellow-400 text-sm font-medium hover:text-yellow-300 underline focus:outline-none focus:ring-2 focus:ring-yellow-300 rounded px-1"
                    >
                      → {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Accessible Games */}
      <section className="mb-12 rounded-lg bg-slate-900/30 border border-slate-700 p-6">
        <h3 className="mb-4 text-2xl font-bold text-blue-400">Jogos Recomendados para PCD 🎮</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {gamesList.map((game) => (
            <div key={game.title} className="rounded bg-slate-800/50 border border-slate-700 p-4 hover:border-blue-500/50 transition">
              <h4 className="font-bold text-white">{game.title}</h4>
              <p className="text-sm text-slate-300 mt-2">👉 {game.reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="rounded-lg bg-linear-to-br from-pink-900/20 to-violet-900/20 border border-slate-700 p-6">
        <h3 className="mb-4 text-2xl font-bold text-pink-400">Diretrizes da Comunidade 🤝</h3>
        <ul className="space-y-2 text-slate-300 text-sm">
          <li className="flex gap-3">
            <span className="text-pink-300 font-bold">✓</span>
            <span>Respeito: Todas as deficiências e tipos de mobilidade são válidos.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-pink-300 font-bold">✓</span>
            <span>Compartilhamento: Divida suas adaptações, tutoriais e experiências.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-pink-300 font-bold">✓</span>
            <span>Apoio: Ajude outros jogadores PCD com dúvidas e orientação.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-pink-300 font-bold">✓</span>
            <span>Inovação: Teste soluções criativas e documente os resultados.</span>
          </li>
        </ul>
        <p className="mt-6 text-slate-300 text-sm">
          <a href="/controllers" className="text-yellow-400 font-semibold hover:text-yellow-300 underline">Descubra controles e experiências adaptadas →</a>
        </p>
      </section>
    </div>
  );
}
