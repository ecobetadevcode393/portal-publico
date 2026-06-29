"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search as SearchIcon, MapPin, Building2, Recycle, Globe } from "lucide-react";
import { useMemo, useState } from "react";

const allResults = [
  { type: "Ponto de Recolha", title: "Ponto Eco Beta — Talatona ISPTEC", desc: "Recebe plástico, vidro e papel.", icon: MapPin, href: "/agentes-eco-beta" },
  { type: "Empresa", title: "Nação Verde - Associação sem fins lucrativos.", desc: "Parceiro certificado de reciclagem empresarial.", icon: Building2, href: "/empresas" },
  { type: "Serviço", title: "Reciclagem de Eletrodomésticos", desc: "Serviço de recolha ao domicílio disponível.", icon: Recycle, href: "/" },
  { type: "Serviço", title: "Lixo na Porta", desc: "Serviço de recolha ao domicílio disponível.", icon: Recycle, href: "/" },
  { type: "Plataforma", title: "API Eco Beta para Programadores", desc: "Integre os serviços Eco Beta nas suas aplicações.", icon: Globe, href: "/internet" },
  { type: "Ponto de Recolha", title: "Ponto Eco Beta — IPIL MAKARENCO", desc: "Recebe plástico, metal e cartão.", icon: MapPin, href: "/agentes-eco-beta" },
  { type: "Empresa", title: "Lox Recicla - EIDRA", desc: "Especialistas em embalagens recicláveis.", icon: Building2, href: "/empresas" },
];

export default function Search() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    if (!initialQuery) return allResults;
    return allResults.filter(
      (r) =>
        r.title.toLowerCase().includes(initialQuery.toLowerCase()) ||
        r.desc.toLowerCase().includes(initialQuery.toLowerCase()) ||
        r.type.toLowerCase().includes(initialQuery.toLowerCase())
    );
  }, [initialQuery]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (query.trim()) {
      params.set("q", query.trim());
    } else {
      params.delete("q");
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div
      className="min-h-[calc(100vh-110px)] px-4 py-12"
      style={{ backgroundColor: "#f7faf8", fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-[800px] mx-auto">
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-3 bg-white rounded-2xl shadow-md px-5 py-4 mb-8"
          style={{ border: "2px solid #00a830" }}
        >
          <SearchIcon size={22} style={{ color: "#00a830", flexShrink: 0 }} />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar pontos, empresas, serviços…"
            className="flex-1 outline-none bg-transparent"
            style={{ fontSize: "16px", color: "#353535" }}
            aria-label="Campo de pesquisa"
          />
          <button
            type="submit"
            className="px-5 py-2 font-bold text-white rounded-xl transition-opacity hover:opacity-85"
            style={{ backgroundColor: "#00a830", fontSize: "14px", fontWeight: 700 }}
          >
            Pesquisar
          </button>
        </form>

        <p className="mb-6" style={{ fontSize: "14px", color: "#888" }}>
          {initialQuery ? (
            <>
              {filtered.length} resultado{filtered.length !== 1 ? "s" : ""} para <strong style={{ color: "#353535" }}>&quot;{initialQuery}&quot;</strong>
            </>
          ) : (
            "Resultados em destaque"
          )}
        </p>

        {filtered.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filtered.map((r) => {
              const Icon = r.icon;
              return (
                <Link
                  key={r.title}
                  href={r.href}
                  className="flex items-center gap-5 bg-white p-5 rounded-2xl border transition-shadow hover:shadow-lg"
                  style={{ borderColor: "#e8e8e8" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "#e8f8ed" }}
                  >
                    <Icon size={22} style={{ color: "#00a830" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span
                        className="px-2 py-0.5 rounded-full font-bold"
                        style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#e8f8ed", color: "#00a830" }}
                      >
                        {r.type}
                      </span>
                    </div>
                    <h3 className="font-bold truncate" style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>
                      {r.title}
                    </h3>
                    <p className="truncate" style={{ fontSize: "13px", color: "#888" }}>{r.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <SearchIcon size={48} className="mx-auto mb-4" style={{ color: "#d0d0d0" }} />
            <h2 className="font-bold mb-2" style={{ fontSize: "18px", fontWeight: 700, color: "#353535" }}>
              Sem resultados
            </h2>
            <p style={{ fontSize: "14px", color: "#888" }}>
              Não encontrámos nada para <strong>&quot;{initialQuery}&quot;</strong>. Tente outros termos.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
