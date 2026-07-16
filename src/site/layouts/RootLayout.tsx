"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import imgSearch from "@/imports/TelaInicial/02cbc6244f3192fcaf5b616be238e3e7fd62c9d2.png";
import imgLogo from "@/imports/TelaInicial/85f057d4543526b11d4a67c9392b1bc62a7d06cd.png";
import imgUser from "@/imports/TelaInicial/d3ce4e52338ee064ac9b9fbc4e06a0b589b41687.png";

const topNavLinks = [
  { label: "Particulares", to: "/" },
  { label: "Empresas", to: "/empresas" },
  { label: "Agentes Eco Beta", to: "/agentes-eco-beta" },
  { label: "Internet", to: "/internet" },
];

const subNavMap: Record<string, { label: string; to: string }[]> = {
  "/": [
    { label: "Início", to: "/" },
    { label: "Produtos", to: "/produtos" },
    { label: "Serviços", to: "/servicos" },
  ],
  "/empresas": [
    { label: "Início", to: "/empresas" },
    { label: "Soluções", to: "/empresas/solucoes" },
    { label: "Parcerias", to: "/empresas/parcerias" },
  ],
  "/agentes-eco-beta": [
    { label: "Início", to: "/agentes-eco-beta" },
    { label: "Como Aderir", to: "/agentes-eco-beta/aderir" },
    { label: "Benefícios", to: "/agentes-eco-beta/beneficios" },
  ],
  "/internet": [
    { label: "Início", to: "/internet" },
    { label: "Plataforma", to: "/internet/plataforma" },
    { label: "IoT", to: "/internet/iot" },
  ],
};

function getSection(pathname: string) {
  if (pathname.startsWith("/empresas")) return "/empresas";
  if (pathname.startsWith("/agentes-eco-beta")) return "/agentes-eco-beta";
  if (pathname.startsWith("/internet")) return "/internet";
  return "/";
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const section = getSection(pathname);
  const subLinks = subNavMap[section] ?? subNavMap["/"];

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    router.push(`/pesquisar?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setSearchQuery("");
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      <nav
        className="w-full bg-[#353535] flex items-center justify-between relative z-50"
        style={{ height: "40px" }}
        aria-label="Navegação principal"
      >
        <div className="flex items-center h-full">
          {topNavLinks.map((link) => {
            const active = isActivePath(pathname, link.to);
            return (
              <Link
                key={link.to}
                href={link.to}
                className={`h-full flex items-center px-4 text-white text-sm font-bold whitespace-nowrap transition-colors hover:bg-[#444] ${
                  active ? "bg-[#1e1818]" : ""
                }`}
                style={{ fontSize: "14px", fontWeight: 700 }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <button
          onClick={() => setSearchOpen((v) => !v)}
          className="h-full flex items-center gap-2 px-4 text-white text-sm font-bold hover:bg-[#444] transition-colors"
          style={{ fontSize: "14px", fontWeight: 700 }}
          aria-label="Abrir pesquisa"
          aria-expanded={searchOpen}
        >
          <img src={imgSearch.src} alt="" className="w-5 h-5" aria-hidden="true" />
          <span className="hidden sm:inline">Pesquisar</span>
        </button>

        {searchOpen && (
          <div
            className="absolute top-full right-0 w-full sm:w-[420px] bg-white shadow-xl z-50"
            style={{ borderTop: "3px solid #00a830" }}
          >
            <form onSubmit={handleSearch} className="flex items-center px-4 py-3 gap-3">
              <img src={imgSearch.src} alt="" className="w-5 h-5 opacity-40 shrink-0" aria-hidden="true" />
              <input
                autoFocus
                type="search"
                placeholder="O que está à procura?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-[#353535] text-sm bg-transparent"
                style={{ fontSize: "15px" }}
                aria-label="Campo de pesquisa"
              />
              <button
                type="submit"
                className="px-4 py-1.5 text-white text-sm font-bold rounded transition-opacity hover:opacity-80"
                style={{ backgroundColor: "#00a830", fontSize: "13px", fontWeight: 700 }}
              >
                Pesquisar
              </button>
            </form>
          </div>
        )}
      </nav>

      <header className="w-full bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-[1200px] mx-auto px-2.5 sm:px-4 md:px-8 flex items-center justify-between h-[70px]">
          <Link href="/" aria-label="Eco Beta — Página inicial" className="shrink-0">
            <img
              src={imgLogo.src}
              alt="Eco Beta logo"
              className="h-[46px] sm:h-[52px] w-auto object-contain"
            />
          </Link>

          <nav className="hidden md:flex items-end h-full" aria-label="Navegação secundária">
            {subLinks.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  href={link.to}
                  className={`relative flex flex-col items-center justify-center h-full px-4 md:px-6 text-sm font-bold transition-colors ${
                    active ? "text-[#00a830]" : "text-[#353535] hover:text-[#00a830]"
                  }`}
                  style={{ fontWeight: 700, fontSize: "14px" }}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2"
                      style={{
                        width: "56px",
                        height: "4px",
                        backgroundColor: "#00a830",
                        borderRadius: "2px 2px 0 0",
                      }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center rounded-md px-3 h-[40px] text-[#353535] font-bold"
              style={{ backgroundColor: "#f3f3f5", fontSize: 13 }}
              aria-label="Abrir menu"
              aria-expanded={false}
              onClick={() => {
                // No mobile, como a sub-nav é escondida, o UX é: focar a navegação principal (top nav).
                // Este botão mantém consistência visual sem causar layout overflow.
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Menu
            </button>


            <Link
              href="/login"
              className={`flex flex-col items-center gap-0.5 transition-colors ${
                pathname === "/login" ? "text-[#00a830]" : "text-[#b5b5b5] hover:text-[#353535]"
              }`}
              aria-label="A minha conta Eco Beta"
            >
              <img src={imgUser.src} alt="" className="w-6 h-6" aria-hidden="true" />
              <span
                className="hidden sm:block text-xs font-bold tracking-wider whitespace-nowrap"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                MY ECO BETA
              </span>
            </Link>
          </div>
        </div>
      </header>


      <main className="flex-1">{children}</main>

      <footer
        className="w-full py-8 px-4"
        style={{ backgroundColor: "#353535" }}
        aria-label="Rodapé"
      >
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <img src={imgLogo.src} alt="Eco Beta logo" className="h-10 w-auto object-contain brightness-0 invert opacity-70" />
          <p className="text-[#b5b5b5] text-xs text-center" style={{ fontSize: "12px" }}>
            © {new Date().getFullYear()} Eco Beta. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            {["Privacidade", "Termos", "Contacto"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#b5b5b5] text-xs hover:text-white transition-colors"
                style={{ fontSize: "12px" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
