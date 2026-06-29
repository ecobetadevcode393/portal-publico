import { Wifi, Smartphone, Globe, Zap, ArrowRight, Activity } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Smartphone,
    title: "App Eco Beta",
    desc: "Disponível para iOS e Android. Digitalize QR codes, acompanhe os seus pontos e encontre pontos de recolha próximos.",
    tag: "Mobile",
  },
  {
    icon: Globe,
    title: "Portal Web",
    desc: "Acesso completo à plataforma a partir de qualquer browser. Gira a sua conta, histórico e recompensas.",
    tag: "Web",
  },
  {
    icon: Wifi,
    title: "Estações IoT",
    desc: "Contentores inteligentes ligados à rede que registam automaticamente cada depósito e atribuem pontos em tempo real.",
    tag: "IoT",
  },
  {
    icon: Zap,
    title: "API Aberta",
    desc: "Integre a plataforma Eco Beta nos seus sistemas. Documentação completa para programadores.",
    tag: "API",
  },
];

const metrics = [
  { value: "99.9%", label: "uptime da plataforma" },
  { value: "<200ms", label: "tempo de resposta médio" },
  { value: "256-bit", label: "encriptação SSL" },
  { value: "RGPD", label: "conformidade total" },
];

export default function Internet() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Hero */}
      <section
        className="w-full py-20 px-4"
        style={{ backgroundColor: "#00a830" }}
        aria-labelledby="internet-heading"
      >
        <div className="max-w-[1200px] mx-auto text-white">
          <div className="max-w-[600px]">
            <p className="font-bold mb-3 opacity-80" style={{ fontSize: "14px" }}>Plataforma Digital</p>
            <h1
              id="internet-heading"
              className="font-black leading-tight mb-5"
              style={{ fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 900 }}
            >
              Conectados para<br />
              <span
                style={{
                  color: "#00a830",
                  WebkitTextStroke: "2px #fff",
                  paintOrder: "stroke fill",
                }}
              >
                reciclar
              </span>
              {" "}mais.
            </h1>
            <p className="opacity-90 mb-8 leading-relaxed" style={{ fontSize: "16px" }}>
              A infraestrutura tecnológica Eco Beta liga utilizadores, agentes e empresas
              numa rede inteligente de reciclagem.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/internet/plataforma"
                className="inline-flex items-center gap-2 px-6 py-3 font-bold rounded-full text-[#00a830] bg-white hover:bg-gray-100 transition-colors"
                style={{ fontSize: "14px", fontWeight: 700 }}
              >
                Explorar plataforma <ArrowRight size={16} />
              </Link>
              <Link
                href="/internet/iot"
                className="inline-flex items-center gap-2 px-6 py-3 font-bold rounded-full text-white border-2 border-white hover:bg-white hover:text-[#00a830] transition-colors"
                style={{ fontSize: "14px", fontWeight: 700 }}
              >
                Soluções IoT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="w-full py-20 px-4 bg-white" aria-labelledby="features-heading">
        <div className="max-w-[1200px] mx-auto">
          <h2
            id="features-heading"
            className="font-black text-center mb-14"
            style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 900, color: "#1a1a1a" }}
          >
            A plataforma completa
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <article
                  key={f.title}
                  className="flex gap-6 p-8 rounded-2xl border hover:shadow-lg transition-shadow"
                  style={{ borderColor: "#e8e8e8" }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "#e8f8ed" }}
                  >
                    <Icon size={28} style={{ color: "#00a830" }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold" style={{ fontSize: "18px", fontWeight: 700, color: "#1a1a1a" }}>
                        {f.title}
                      </h3>
                      <span
                        className="px-2 py-0.5 rounded-full font-bold"
                        style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#e8f8ed", color: "#00a830" }}
                      >
                        {f.tag}
                      </span>
                    </div>
                    <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.65 }}>{f.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section
        className="w-full py-20 px-4"
        style={{ backgroundColor: "#353535" }}
        aria-labelledby="metricas-heading"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center justify-center gap-2 mb-12">
            <Activity size={22} style={{ color: "#00a830" }} />
            <h2
              id="metricas-heading"
              className="font-black text-white"
              style={{ fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 900 }}
            >
              Infraestrutura de confiança
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center text-center p-8 rounded-2xl"
                style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
              >
                <span className="font-black text-white mb-2" style={{ fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 900 }}>
                  {m.value}
                </span>
                <span style={{ fontSize: "13px", color: "#b5b5b5" }}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
