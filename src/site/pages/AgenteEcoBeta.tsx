import { MapPin, Star, Coins, Users, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  { number: "01", title: "Registe-se", desc: "Crie a sua conta Eco Beta e selecione o perfil de Agente." },
  { number: "02", title: "Ative o ponto", desc: "Instale o equipamento de recolha no local indicado e registe-o na plataforma." },
  { number: "03", title: "Receba resíduos", desc: "Aceite entregas de reciclagem dos utilizadores da sua área." },
  { number: "04", title: "Ganhe comissões", desc: "Receba uma percentagem de cada entrega processada no seu ponto." },
];

const benefits = [
  {
    icon: Coins,
    title: "Rendimento extra",
    desc: "Ganhe comissões por cada entrega de reciclagem efetuada no seu ponto de recolha.",
  },
  {
    icon: Star,
    title: "Reconhecimento",
    desc: "Suba no ranking de agentes e obtenha distintivos exclusivos na plataforma.",
  },
  {
    icon: MapPin,
    title: "Visibilidade local",
    desc: "O seu ponto aparece destacado no mapa Eco Beta para todos os utilizadores próximos.",
  },
  {
    icon: Users,
    title: "Comunidade",
    desc: "Faça parte de uma rede crescente de agentes comprometidos com a sustentabilidade.",
  },
];

const faqs = [
  {
    q: "Qualquer pessoa pode ser agente?",
    a: "Sim. Qualquer cidadão, loja ou espaço comercial pode candidatar-se a ponto de recolha Eco Beta.",
  },
  {
    q: "Qual é o equipamento necessário?",
    a: "Disponibilizamos o equipamento de recolha gratuitamente após aprovação da candidatura.",
  },
  {
    q: "Como são calculadas as comissões?",
    a: "As comissões são calculadas com base no peso e tipo de material recolhido, atualizadas mensalmente.",
  },
];

export default function AgenteEcoBeta() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Hero */}
      <section
        className="w-full py-20 px-4"
        style={{ backgroundColor: "#00a830" }}
        aria-labelledby="agentes-heading"
      >
        <div className="max-w-[1200px] mx-auto text-white text-center">
          <p className="font-bold mb-3 opacity-80" style={{ fontSize: "14px" }}>Eco Beta para Agentes</p>
          <h1
            id="agentes-heading"
            className="font-black leading-tight mb-5"
            style={{ fontSize: "clamp(32px, 4.5vw, 60px)", fontWeight: 900 }}
          >
            Seja um Agente Eco Beta.<br />
            <span
              style={{
                color: "#00a830",
                WebkitTextStroke: "2px #fff",
                paintOrder: "stroke fill",
              }}
            >
              Recicle
            </span>
            {" "}e ganhe.
          </h1>
          <p className="opacity-90 mb-8 mx-auto" style={{ fontSize: "16px", maxWidth: "520px" }}>
            Torne-se um ponto de recolha Eco Beta na sua área, ajude o planeta e ganhe comissões
            por cada entrega processada.
          </p>
          <Link
            href="/agentes-eco-beta/aderir"
            className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-full text-[#00a830] bg-white hover:bg-gray-100 transition-colors"
            style={{ fontSize: "15px", fontWeight: 700 }}
          >
            Candidatar-me agora <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="w-full py-20 px-4 bg-white" aria-labelledby="como-funciona-heading">
        <div className="max-w-[1200px] mx-auto">
          <h2
            id="como-funciona-heading"
            className="font-black text-center mb-14"
            style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 900, color: "#1a1a1a" }}
          >
            Como funciona
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.number} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="font-black"
                    style={{ fontSize: "38px", fontWeight: 900, color: "#00a830", lineHeight: 1 }}
                  >
                    {step.number}
                  </span>
                  {i < steps.length - 1 && (
                    <ChevronRight size={20} className="hidden lg:block" style={{ color: "#d0d0d0" }} />
                  )}
                </div>
                <h3 className="font-bold" style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section
        className="w-full py-20 px-4"
        style={{ backgroundColor: "#f7faf8" }}
        aria-labelledby="beneficios-heading"
      >
        <div className="max-w-[1200px] mx-auto">
          <h2
            id="beneficios-heading"
            className="font-black text-center mb-12"
            style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 900, color: "#1a1a1a" }}
          >
            Vantagens de ser agente
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <article
                  key={b.title}
                  className="flex flex-col gap-4 p-7 rounded-2xl bg-white border"
                  style={{ borderColor: "#e8e8e8" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: "#e8f8ed" }}
                  >
                    <Icon size={24} style={{ color: "#00a830" }} />
                  </div>
                  <h3 className="font-bold" style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                    {b.title}
                  </h3>
                  <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.6 }}>{b.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full py-20 px-4 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-[720px] mx-auto">
          <h2
            id="faq-heading"
            className="font-black text-center mb-12"
            style={{ fontSize: "clamp(22px, 2.5vw, 34px)", fontWeight: 900, color: "#1a1a1a" }}
          >
            Perguntas frequentes
          </h2>
          <div className="flex flex-col gap-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group p-6 rounded-2xl border cursor-pointer"
                style={{ borderColor: "#e8e8e8" }}
              >
                <summary
                  className="font-bold flex justify-between items-center list-none"
                  style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}
                >
                  {faq.q}
                  <ChevronRight
                    size={18}
                    className="shrink-0 transition-transform group-open:rotate-90"
                    style={{ color: "#00a830" }}
                  />
                </summary>
                <p className="mt-3" style={{ fontSize: "14px", color: "#666", lineHeight: 1.7 }}>
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
