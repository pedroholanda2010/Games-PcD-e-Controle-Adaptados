import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gamers PcD | Jogos Acessíveis e Controles Adaptados",
  description:
    "Portal brasileiro sobre acessibilidade nos games. Conheça controles adaptados, jogos inclusivos, tecnologia assistiva e participe da comunidade Gamers PcD.",
  keywords: [
    "gamers pcd",
    "acessibilidade nos jogos",
    "controle adaptado",
    "jogos inclusivos",
    "tecnologia assistiva",
    "xbox adaptive controller",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <html lang="pt-BR">
      <body
        className="min-h-screen flex flex-col bg-[#071028] text-slate-100 font-sans"
        suppressHydrationWarning
      >
        {/* Skip Link */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 rounded-lg bg-yellow-300 px-4 py-2 font-semibold text-slate-900 shadow-lg"
        >
          Pular para o conteúdo principal
        </a>

        {/* HEADER */}
        <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-linear-to-r from-[#071028] via-[#0b2540] to-[#071028] shadow-lg backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="flex items-center gap-4 transition hover:opacity-90"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 via-blue-500 to-violet-500 text-2xl shadow-lg"
                aria-hidden="true"
              >
                🎮
              </div>

              <div>
                <h1 className="bg-linear-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-lg font-bold text-transparent sm:text-xl">
                  Gamers PcD
                </h1>

                <p className="hidden text-xs text-slate-400 sm:block">
                  Jogos sem barreiras
                </p>
              </div>
            </Link>

            <Nav />
          </div>
        </header>

        {/* MAIN */}
        <main
          id="main"
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8"
        >
          {/* HERO */}
          <section className="mb-12 overflow-hidden rounded-3xl border border-slate-800 bg-linear-to-br from-blue-950 via-slate-900 to-violet-950 p-10 text-center shadow-2xl">
            <span className="mb-4 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
              ♿ Inclusão • 🎮 Games • ❤️ Comunidade
            </span>

            <h2 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
              Jogos sem Barreiras
            </h2>

            <p className="mx-auto mb-8 max-w-3xl text-lg text-slate-300">
              Descubra controles adaptados, jogos acessíveis, tecnologias
              assistivas e faça parte de uma comunidade dedicada à inclusão de
              jogadores PcD.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/controllers"
                className="rounded-xl bg-yellow-400 px-6 py-3 font-bold text-slate-900 transition hover:bg-yellow-300"
              >
                Ver Controles Adaptados
              </Link>

              <Link
                href="/community"
                className="rounded-xl border border-slate-600 px-6 py-3 transition hover:border-cyan-400 hover:text-cyan-300"
              >
                Entrar na Comunidade
              </Link>
            </div>
          </section>

          {/* RECURSOS */}
          <section className="mb-12">
            <h2 className="mb-8 text-center text-3xl font-bold">
              Recursos para Jogadores PcD
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-cyan-500">
                <div className="mb-4 text-4xl">🎮</div>

                <h3 className="mb-3 text-xl font-bold">
                  Jogos Acessíveis
                </h3>

                <p className="text-sm text-slate-400">
                  Descubra títulos com suporte a legendas avançadas, remapeamento
                  de controles, narração de menus e recursos inclusivos.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-violet-500">
                <div className="mb-4 text-4xl">♿</div>

                <h3 className="mb-3 text-xl font-bold">
                  Controles Adaptados
                </h3>

                <p className="text-sm text-slate-400">
                  Conheça soluções desenvolvidas para diferentes necessidades
                  motoras, físicas e sensoriais.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-pink-500">
                <div className="mb-4 text-4xl">👥</div>

                <h3 className="mb-3 text-xl font-bold">
                  Comunidade
                </h3>

                <p className="text-sm text-slate-400">
                  Compartilhe experiências, dicas, adaptações e histórias com
                  outros gamers PcD.
                </p>
              </article>
            </div>
          </section>

          {/* CONTROLES */}
          <section className="mb-12">
            <h2 className="mb-8 text-center text-3xl font-bold">
              Controles Adaptados em Destaque
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <h3 className="mb-3 text-xl font-bold text-cyan-300">
                  Xbox Adaptive Controller
                </h3>

                <p className="text-sm text-slate-400">
                  Controle modular desenvolvido para oferecer maior
                  acessibilidade e personalização para jogadores com mobilidade
                  reduzida.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <h3 className="mb-3 text-xl font-bold text-violet-300">
                  Joysticks Personalizados
                </h3>

                <p className="text-sm text-slate-400">
                  Soluções criadas sob medida para atender necessidades
                  específicas de cada jogador.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <h3 className="mb-3 text-xl font-bold text-pink-300">
                  Switches e Pedais
                </h3>

                <p className="text-sm text-slate-400">
                  Dispositivos auxiliares que ampliam as possibilidades de
                  controle e interação durante as partidas.
                </p>
              </article>
            </div>
          </section>

          {/* ESTATÍSTICAS */}
          <section className="mb-12 rounded-3xl border border-slate-800 bg-slate-900/30 p-8">
            <div className="grid gap-8 text-center md:grid-cols-4">
              <div>
                <div className="text-4xl font-extrabold text-cyan-300">
                  100%
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  Foco em acessibilidade
                </p>
              </div>

              <div>
                <div className="text-4xl font-extrabold text-violet-300">
                  ♿
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  Inclusão para todos
                </p>
              </div>

              <div>
                <div className="text-4xl font-extrabold text-pink-300">
                  🎮
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  Jogos acessíveis
                </p>
              </div>

              <div>
                <div className="text-4xl font-extrabold text-yellow-300">
                  ❤️
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  Comunidade ativa
                </p>
              </div>
            </div>
          </section>

          {children}
        </main>

        {/* FOOTER */}
        <footer className="mt-16 border-t border-slate-800 bg-linear-to-r from-slate-900/60 via-slate-900/30 to-slate-900/60 px-4 py-10 text-sm text-slate-400">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-4">
              <div>
                <h3 className="mb-3 font-bold text-slate-200">
                  Gamers PcD
                </h3>

                <p className="text-xs leading-relaxed">
                  Promovendo acessibilidade, inclusão e autonomia para todos os
                  jogadores através da tecnologia e da comunidade.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-bold text-slate-200">
                  Navegação
                </h3>

                <ul className="space-y-2 text-xs">
                  <li>
                    <Link href="/" className="hover:text-cyan-300">
                      Início
                    </Link>
                  </li>

                  <li>
                    <Link href="/controllers" className="hover:text-cyan-300">
                      Controles
                    </Link>
                  </li>

                  <li>
                    <Link href="/games" className="hover:text-cyan-300">
                      Jogos
                    </Link>
                  </li>

                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-bold text-slate-200">
                  Recursos
                </h3>

                <ul className="space-y-2 text-xs">
                  <li>
                    <Link href="/guides" className="hover:text-cyan-300">
                      Guias de Acessibilidade
                    </Link>
                  </li>

                  <li>
                    <Link href="/controllers" className="hover:text-cyan-300">
                      Controles Adaptados
                    </Link>
                  </li>

                  <li>
                    <Link href="/community" className="hover:text-cyan-300">
                      Comunidade
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-bold text-slate-200">
                  Comunidade
                </h3>

                <ul className="space-y-2 text-xs">
                  <li>
                    <a
                      href="#"
                      className="hover:text-cyan-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Discord
                    </a>
                  </li>

                  <li>
                    <a
                      href="#"
                      className="hover:text-cyan-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      YouTube
                    </a>
                  </li>

                  <li>
                    <a
                      href="#"
                      className="hover:text-cyan-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-700 pt-6 text-center text-xs">
              © {currentYear} Gamers PcD — Plataforma de acessibilidade em
              jogos, controles adaptados e inclusão digital para jogadores.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}