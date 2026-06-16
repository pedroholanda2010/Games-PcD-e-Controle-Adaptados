export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="mb-12 rounded-xl bg-linear-to-br from-pink-600/20 via-violet-600/20 to-blue-600/20 border border-slate-700 p-8 md:p-12">
        <h2 className="mb-4 text-5xl font-extrabold tracking-tight">Bem-vindo ao <span className="bg-linear-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">Gamers PCD</span></h2>
        <p className="text-xl text-slate-300">A plataforma oficial de controles adaptados e recursos para jogadores com deficiência. Jogar é um direito. Acessibilidade é possível.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href="/controllers" className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-pink-500 to-violet-500 px-6 py-3 font-bold text-white hover:from-pink-600 hover:to-violet-600 focus:ring-2 focus:ring-yellow-300 transition" aria-label="Explorar controles adaptados">
            🎮 Explorar Controles
          </a>
        </div>
      </section>

      {/* Main Cards */}
      <section className="mb-12 grid gap-6 md:grid-cols-3">
        <article className="group rounded-xl border border-slate-700 bg-slate-900/50 p-6 backdrop-blur hover:bg-slate-900/70 hover:border-pink-500/50 transition">
          <h3 className="text-2xl font-bold text-pink-400">🕹️ Controles Adaptados</h3>
          <p className="mt-3 text-slate-300">Joysticks customizados, teclados com macros, controles one-handed e soluções de montagem para todos os tipos de mobilidade.</p>
          <a href="/controllers" className="mt-4 inline-block text-pink-300 font-semibold hover:text-pink-200 underline focus:outline-none focus:ring-2 focus:ring-pink-400 rounded px-2 py-1">Explorar →</a>
        </article>

        <article className="group rounded-xl border border-slate-700 bg-slate-900/50 p-6 backdrop-blur hover:bg-slate-900/70 hover:border-violet-500/50 transition">
          <h3 className="text-2xl font-bold text-violet-400">📚 Recursos & Guias</h3>
          <p className="mt-3 text-slate-300">Tutoriais, adaptações DIY, lista de fornecedores, jogos acessíveis e grupos de comunidade para trocar experiências.</p>
          <a href="/resources" className="mt-4 inline-block text-violet-300 font-semibold hover:text-violet-200 underline focus:outline-none focus:ring-2 focus:ring-violet-400 rounded px-2 py-1">Descobrir →</a>
        </article>

        <article className="group rounded-xl border border-slate-700 bg-slate-900/50 p-6 backdrop-blur hover:bg-slate-900/70 hover:border-blue-500/50 transition">
          <h3 className="text-2xl font-bold text-blue-400">🤝 Comunidade</h3>
          <p className="mt-3 text-slate-300">Conecte-se com outros jogadores PCD, compartilhe adaptações, dúvidas e soluções. Somos uma comunidade inclusiva.</p>
        </article>
      </section>

      {/* Stats / Info Section */}
      <section className="mb-12 rounded-xl bg-slate-900/40 border border-slate-700 p-8">
        <h3 className="mb-6 text-3xl font-bold">Por que Acessibilidade em Jogos Importa</h3>
        <ul className="grid gap-4 md:grid-cols-2 text-slate-300">
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold text-lg">✓</span>
            <span>Centenas de milhões de pessoas com deficiência deveriam poder jogar sem barreiras.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold text-lg">✓</span>
            <span>Adaptações beneficiam todos: idosos, pessoas com lesão temporária, etc.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold text-lg">✓</span>
            <span>Existem soluções comprovadas e acessíveis já disponíveis.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-yellow-400 font-bold text-lg">✓</span>
            <span>Cada adaptação abre novas formas de disfrutar de games.</span>
          </li>
        </ul>
      </section>

      {/* More Info Section */}
      <section className="mb-12 rounded-xl bg-slate-900/50 border border-slate-700 p-8">
        <h3 className="mb-6 text-3xl font-bold">Mais informações</h3>
        <div className="space-y-4 text-slate-300">
          <p>Explore controles adaptados, tutoriais e fornecedores que ajudam jogadores com deficiência a jogar com mais conforto e autonomia.</p>
          <p>Este site reúne dicas práticas, experiências de usuários e recursos para ajudar você a encontrar a melhor forma de jogar.</p>
          <p className="text-sm text-slate-400">Use o menu para navegar por controles, guias e informações sobre o projeto. A comunidade está aqui para apoiar suas jornadas nos jogos.</p>
        </div>
      </section>

      {/* Team Section */}
      <section className="rounded-xl bg-linear-to-r from-slate-900 to-slate-800 border border-slate-700 p-8 text-center">
        <h3 className="text-3xl font-bold mb-3">Equipe de Desenvolvimento</h3>
        <ul className="mx-auto max-w-md space-y-2 text-slate-300 text-left">
          <li className="rounded border border-slate-700 bg-slate-900/60 p-3">Ana Clara Silva Vila Nova</li>
          <li className="rounded border border-slate-700 bg-slate-900/60 p-3">Pedro Henrique de Sousa Holanda</li>
        </ul>
      </section>
    </div>
  );
}
