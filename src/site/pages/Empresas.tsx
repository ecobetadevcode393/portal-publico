import { Recycle, BarChart3, Award, Building2, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

const solutions = [
  {
    icon: Recycle,
    title: "Programa de Reciclagem Corporativa",
    description:
      "Implemente uma política de reciclagem eficaz na sua empresa. Fornecemos os equipamentos, a logística e a formação necessária.",
    items: ["Contentores inteligentes", "Recolha agendada", "Relatórios mensais"],
  },
  {
    icon: BarChart3,
    title: "Dashboard de Sustentabilidade",
    description:
      "Acompanhe em tempo real o impacto ambiental da sua empresa. Dados claros para relatórios ESG e certificações.",
    items: ["Métricas em tempo real", "Exportação de relatórios", "Integração ESG"],
  },
  {
    icon: Award,
    title: "Certificado Eco Beta",
    description:
      "Obtenha o certificado de empresa sustentável Eco Beta. Valorize a sua marca e demonstre compromisso ambiental.",
    items: ["Auditoria ambiental", "Certificado digital", "Visibilidade na plataforma"],
  },
];

const stats = [
  { value: "2.4M", label: "toneladas recicladas" },
  { value: "1.800+", label: "empresas parceiras" },
  { value: "98%", label: "satisfação" },
  { value: "€12M", label: "economia gerada" },
];

export default function Empresas() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Hero */}
      <section
        className="w-full py-20 px-4"
        style={{ backgroundColor: "#00a830" }}
        aria-labelledby="empresas-heading"
      >
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-white">
            <p className="font-bold mb-3" style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)" }}>
              Eco Beta para Empresas
            </p>
            <h1
              id="empresas-heading"
              className="font-black leading-tight mb-4"
              style={{ fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 900 }}
            >
              Sustentabilidade<br />que gera resultado.
            </h1>
            <p className="leading-relaxed mb-8 opacity-90" style={{ fontSize: "16px", maxWidth: "480px" }}>
              Ajudamos empresas a reduzir resíduos, obter certificações ambientais e transformar
              reciclagem em vantagem competitiva.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/empresas/solucoes"
                className="flex items-center gap-2 px-6 py-3 font-bold rounded-full text-[#00a830] bg-white hover:bg-gray-100 transition-colors"
                style={{ fontSize: "14px", fontWeight: 700 }}
              >
                Ver soluções <ArrowRight size={16} />
              </Link>
              <Link
                href="/empresas/parcerias"
                className="flex items-center gap-2 px-6 py-3 font-bold rounded-full text-white border-2 border-white hover:bg-white hover:text-[#00a830] transition-colors"
                style={{ fontSize: "14px", fontWeight: 700 }}
              >
                Tornar-se parceiro
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1 grid grid-cols-2 gap-4 w-full max-w-[400px]">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center p-6 rounded-2xl text-center"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <span className="font-black text-white" style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 900 }}>
                  {s.value}
                </span>
                <span className="text-white opacity-80 mt-1" style={{ fontSize: "13px" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="w-full py-20 px-4 bg-white" aria-labelledby="solucoes-heading">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <h2
              id="solucoes-heading"
              className="font-black mb-3"
              style={{ fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 900, color: "#1a1a1a" }}
            >
              As nossas soluções
            </h2>
            <p style={{ fontSize: "16px", color: "#666" }}>
              Tudo o que a sua empresa precisa para ser mais sustentável.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {solutions.map((sol) => {
              const Icon = sol.icon;
              return (
                <article
                  key={sol.title}
                  className="flex flex-col p-8 rounded-2xl border transition-shadow hover:shadow-xl"
                  style={{ borderColor: "#e8e8e8" }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: "#e8f8ed" }}
                  >
                    <Icon size={28} style={{ color: "#00a830" }} />
                  </div>
                  <h3 className="font-bold mb-3" style={{ fontSize: "18px", fontWeight: 700, color: "#1a1a1a" }}>
                    {sol.title}
                  </h3>
                  <p className="leading-relaxed mb-5" style={{ fontSize: "14px", color: "#666", flexGrow: 1 }}>
                    {sol.description}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {sol.items.map((item) => (
                      <li key={item} className="flex items-center gap-2" style={{ fontSize: "13px", color: "#444" }}>
                        <CheckCircle size={15} style={{ color: "#00a830", flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="w-full py-16 px-4"
        style={{ backgroundColor: "#353535" }}
        aria-labelledby="cta-empresas-heading"
      >
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <Building2 size={40} style={{ color: "#00a830", marginBottom: "12px" }} />
            <h2
              id="cta-empresas-heading"
              className="font-black mb-2"
              style={{ fontSize: "clamp(22px, 2.5vw, 34px)", fontWeight: 900 }}
            >
              Pronto para começar?
            </h2>
            <p style={{ fontSize: "15px", color: "#b5b5b5" }}>
              Fale com a nossa equipa e receba uma proposta personalizada.
            </p>
          </div>
          <Link
            href="/login"
            className="shrink-0 flex items-center gap-2 px-8 py-4 font-bold rounded-full text-white transition-opacity hover:opacity-85"
            style={{ backgroundColor: "#00a830", fontSize: "15px", fontWeight: 700 }}
          >
            Criar conta empresarial <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}
