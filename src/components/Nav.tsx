import Link from "next/link";

export default function Nav() {
  const links = [
    { href: "/", label: "Início" },
    { href: "/controllers", label: "Controles" },
    { href: "/resources", label: "Recursos" },
    { href: "/about", label: "Sobre" },
  ];

  return (
    <nav className="flex flex-wrap items-center gap-1" aria-label="Navegação principal">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-lg px-3 py-2 text-sm font-medium transition text-slate-100 hover:bg-slate-800/50 hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
