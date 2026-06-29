"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import img1 from "@/imports/TelaInicial/tshirts.png";
import img2 from "@/imports/TelaInicial/organicos.png";
import img3 from "@/imports/TelaInicial/jardinagem.png";
import img4 from "@/imports/TelaInicial/plasticos-pea.jpg";
import img5 from "@/imports/TelaInicial/vidro.png";
import img6 from "@/imports/TelaInicial/papel.png";

import { ImageWithFallback } from "./figma/ImageWithFallback";

type Product = {
  title: string;
  description: string;
  href: string;
  imageSrc: { src: string; width?: number; height?: number };
};

const products: Product[] = [
  {
    title: "Lavandaria & Têxteis",
    description:
      "Particulares que pretendem comprar e obter serviços de lavandaria. Encontre o serviço certo e aceda ao site para comprar.",
    href: "https://example.com/lavandaria",
    imageSrc: img1,
  },
  {
    title: "Alimentação & Orgânicos",
    description:
      "Soluções para separação e encaminhamento de resíduos orgânicos. Veja opções disponíveis e aceda ao parceiro mais próximo.",
    href: "https://example.com/organicos",
    imageSrc: img2,
  },
  {
    title: "Jardinagem & Verdes",
    description:
      "Gestão de resíduos verdes para manter o seu espaço em equilíbrio. Consulte o catálogo e aceda para saber como aderir.",
    href: "https://example.com/jardinagem",
    imageSrc: img3,
  },
  {
    title: "Plástico & Embalagens",
    description:
      "Catálogo para separar plásticos e embalagens corretamente, com orientações práticas e acesso ao site para mais detalhes.",
    href: "https://example.com/plastico",
    imageSrc: img4,
  },
  {
    title: "Vidro & Metal",
    description:
      "Encaminhamento de vidro e metais com boas práticas de separação. Aceda ao site para conhecer opções e disponibilidade.",
    href: "https://example.com/vidro-metal",
    imageSrc: img5,
  },
  {
    title: "Papel & Cartão",
    description:
      "Separação de papel e cartão, preparação e encaminhamento. Consulte o catálogo e aceda ao parceiro para continuidade.",
    href: "https://example.com/papel-cartao",
    imageSrc: img6,
  },
];

export default function ProdutosParticularesCatalogo() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <section
        className="w-full py-20 px-4"
        style={{ backgroundColor: "#00a830" }}
        aria-labelledby="produtos-particulares-heading"
      >
        <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
          <div>
            <p className="font-bold mb-3" style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>
              Eco Beta para Particulares
            </p>
            <h1
              id="produtos-particulares-heading"
              className="font-black leading-tight"
              style={{ fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 900, color: "#fff" }}
            >
              Catálogos de produtos
              <br />
              para o seu dia a dia.
            </h1>
            <p className="leading-relaxed opacity-90 mt-4" style={{ fontSize: "16px", maxWidth: 640, color: "#eaffef" }}>
              Escolha um tema, veja a descrição e aceda ao site para obter mais informações.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-black mb-3" style={{ fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 900, color: "#1a1a1a" }}>
              Catálogo
            </h2>
            <p style={{ fontSize: "16px", color: "#666" }}>
             Serviços excluivos para nossos clientes
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <article
                key={p.title}
                className="flex flex-col rounded-2xl border transition-shadow hover:shadow-xl overflow-hidden"
                style={{ borderColor: "#e8e8e8" }}
              >
                <div style={{ backgroundColor: "#e8f8ed" }} className="p-5">
                  <div className="rounded-2xl overflow-hidden">
                    <ImageWithFallback
                      src={p.imageSrc.src}
                      alt={p.title}
                      className="w-full h-44 object-cover"
                    />
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="font-bold" style={{ fontSize: "18px", fontWeight: 800, color: "#1a1a1a" }}>
                    {p.title}
                  </h3>
                  <p className="leading-relaxed" style={{ fontSize: "14px", color: "#666" }}>
                    {p.description}
                  </p>

                  <div className="mt-auto">
                    <Link
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-opacity hover:opacity-85"
                      style={{ backgroundColor: "#00a830", color: "#fff", fontSize: "14px" }}
                    >
                      Aceder ao site <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

