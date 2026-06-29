import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-[calc(100vh-110px)] flex items-center justify-center px-4 py-20"
      style={{ backgroundColor: "#f7faf8", fontFamily: "'Inter', sans-serif" }}
    >
      <div className="text-center max-w-[480px]">
        <p
          className="font-black mb-4"
          style={{ fontSize: "96px", fontWeight: 900, color: "#00a830", lineHeight: 1 }}
        >
          404
        </p>
        <h1 className="font-black mb-3" style={{ fontSize: "28px", fontWeight: 900, color: "#1a1a1a" }}>
          Página não encontrada
        </h1>
        <p className="mb-8" style={{ fontSize: "15px", color: "#666" }}>
          A página que procura não existe ou foi movida.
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
