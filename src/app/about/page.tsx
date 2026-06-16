export default function About() {
  return (
    <div className="min-h-screen">
      <header className="mb-8">
        <h2 className="text-4xl font-extrabold mb-2">Sobre o Gamers PCD 🎮</h2>
        <p className="text-slate-300 text-lg">Acessibilidade em jogos é um direito, não uma novidade.</p>
      </header>

      <section className="mb-8 rounded-lg bg-slate-900/30 border border-slate-700 p-6">
        <h3 className="mb-4 text-2xl font-bold text-pink-400">Missão</h3>
        <p className="text-slate-300 leading-relaxed">
          O Gamers PCD existe para conectar, informar e empoderar pessoas com deficiência que querem jogar. 
          Jogos não devem ser privilégio de pessoas sem deficiência. Queremos criar um espaço onde <strong>todas as adaptações</strong> são celebradas 
          e onde <strong>nenhuma barreira</strong> é aceitável.
        </p>
      </section>

      <section className="mb-8 rounded-lg bg-slate-900/30 border border-slate-700 p-6">
        <h3 className="mb-4 text-2xl font-bold text-violet-400">Visão</h3>
        <p className="text-slate-300 leading-relaxed">
          Imaginar um futuro onde:
        </p>
        <ul className="mt-3 space-y-2 text-slate-300 text-sm">
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold">●</span>
            <span>Todo jogo tem opções nativas de acessibilidade</span>
          </li>
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold">●</span>
            <span>Controles adaptados são acessíveis em preço e disponibilidade</span>
          </li>
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold">●</span>
            <span>A comunidade PCD é forte, unida e visível</span>
          </li>
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold">●</span>
            <span>Soluções DIY são documentadas e compartilhadas livremente</span>
          </li>
        </ul>
      </section>

      <section className="rounded-lg bg-gradient-to-br from-blue-900/20 to-violet-900/20 border border-slate-700 p-6">
        <h3 className="mb-4 text-2xl font-bold text-blue-400">Estatísticas que Importam 📊</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded bg-slate-800/50 border border-slate-700 p-4">
            <p className="text-3xl font-bold text-yellow-400">1 em 4</p>
            <p className="text-sm text-slate-300 mt-2">Adultos têm alguma forma de deficiência</p>
          </div>
          <div className="rounded bg-slate-800/50 border border-slate-700 p-4">
            <p className="text-3xl font-bold text-pink-400">61%</p>
            <p className="text-sm text-slate-300 mt-2">De jogadores querem mais opções de acessibilidade</p>
          </div>
          <div className="rounded bg-slate-800/50 border border-slate-700 p-4">
            <p className="text-3xl font-bold text-violet-400">~200M</p>
            <p className="text-sm text-slate-300 mt-2\">Jogadores com deficiência no mundo</p>
          </div>
          <div className="rounded bg-slate-800/50 border border-slate-700 p-4">
            <p className="text-3xl font-bold text-blue-400">∞</p>
            <p className="text-sm text-slate-300 mt-2\">Potencial de inovação na comunidade</p>
          </div>
        </div>
      </section>
    </div>
  );
}
