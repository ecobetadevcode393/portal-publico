import Link from "next/link";
import { ArrowRight } from "lucide-react";

const labels: Record<string, { title: string; desc: string }> = {
  "/produtos": { title: "Produtos Eco Beta", desc: "Conheça todos os produtos disponíveis para particulares." },
  "/servicos": { title: "Serviços Eco Beta", desc: "Serviços de reciclagem para o seu dia a dia." },
  "/empresas/solucoes": { title: "Soluções para Empresas", desc: "Programas de sustentabilidade à medida da sua empresa." },
  "/empresas/parcerias": { title: "Parcerias Empresariais", desc: "Torne-se parceiro certificado da rede Eco Beta." },
  "/agentes-eco-beta/aderir": { title: "Como Aderir", desc: "Passo a passo para se tornar um Agente Eco Beta." },
  "/agentes-eco-beta/beneficios": { title: "Benefícios dos Agentes", desc: "Vantagens exclusivas para os nossos agentes." },
  "/internet/plataforma": { title: "A Plataforma Digital", desc: "Infraestrutura tecnológica da Eco Beta." },
  "/internet/iot": { title: "Soluções IoT", desc: "Contentores e sensores inteligentes ligados em rede." },
};

type SubPageProps = {
  pathname: string;
};

export default function SubPage({ pathname }: SubPageProps) {
  const info = labels[pathname] ?? { title: "Em construção", desc: "Esta secção estará disponível em breve." };

  return (
    <div
      className="min-h-[calc(100vh-110px)] flex items-center justify-center px-4 py-20"
      style={{ backgroundColor: "#f7faf8", fontFamily: "'Inter', sans-serif" }}
    >
      <div className="text-center max-w-[520px]">
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8"
          style={{ backgroundColor: "#e8f8ed" }}
        >
          <span style={{ fontSize: "36px" }}>🌿</span>
        </div>
        <h1
          className="font-black mb-4"
          style={{ fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 900, color: "#1a1a1a" }}
        >
          {info.title}
        </h1>
        <p className="mb-8 leading-relaxed" style={{ fontSize: "15px", color: "#666" }}>
          {info.desc}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3 font-bold text-white rounded-full transition-opacity hover:opacity-85"
          style={{ backgroundColor: "#00a830", fontSize: "14px", fontWeight: 700 }}
        >
          Voltar ao início <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
