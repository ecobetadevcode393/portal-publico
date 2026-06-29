"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import img1 from "@/imports/TelaInicial/lixo-naporta.png";
import img2 from "@/imports/TelaInicial/roupas-usadas.png";
import img3 from "@/imports/TelaInicial/plastico.png";
import img4 from "@/imports/TelaInicial/organico-tratamento.png";
import img5 from "@/imports/TelaInicial/vidro.png";
import img6 from "@/imports/TelaInicial/jardinagem.png";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type ServiceCard = {
  title: string;
  description: string;
  href: string;
  imageSrc: { src: string; width?: number; height?: number };
};

const services: ServiceCard[] = [
  {
    title: "Recolha ao Domicílio - Lixo na Porta",
    description:
      "Serviço de recolha agendada para reduzir deslocações e garantir encaminhamento correto dos resíduos.",
    href: "https://example.com/recolha",
    imageSrc: img1,
  },
  {
    title: "Reciclagem de Têxteis",
    description:
      "Catálogo de serviços para têxteis e vestuário: triagem, encaminhamento e boas práticas de reutilização.",
    href: "https://example.com/textis",
    imageSrc: img2,
  },
  {
    title: "Separação Inteligente",
    description:
      "Guias e apoio para separar corretamente materiais (plástico, papel, metal e vidro) antes do encaminhamento.",
    href: "https://example.com/separacao",
    imageSrc: img3,
  },
  {
    title: "Tratamento de Orgânicos",
    description:
      "Soluções para resíduos orgânicos com encaminhamento adequado e encaminhamento para compostagem/valorização.",
    href: "https://example.com/organicos",
    imageSrc: img4,
  },
  {
    title: "Recolha de Vidro e Metal",
    description:
      "Serviços para vidro e metal com orientações para preparação e acesso ao site do parceiro.",
    href: "https://example.com/vidro-metal",
    imageSrc: img5,
  },
  {
    title: "Jardinagem & Verdes",
    description:
      "Gestão de verdes e resíduos do jardim para manter o espaço em equilíbrio com encaminhamento responsável.",
    href: "https://example.com/jardinagem",
    imageSrc: img6,
  },
];

export default function ServicosParticularesCarousel() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <section
        className="w-full py-20 px-4"
        style={{ backgroundColor: "#00a830" }}
        aria-labelledby="servicos-particulares-heading"
      >
        <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
          <div>
            <p className="font-bold mb-3" style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>
              Eco Beta para Particulares
            </p>
            <h1
              id="servicos-particulares-heading"
              className="font-black leading-tight"
              style={{ fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 900, color: "#fff" }}
            >
              Catálogos de serviços
              <br />
              para o seu dia a dia.
            </h1>
            <p className="leading-relaxed opacity-90 mt-4" style={{ fontSize: "16px", maxWidth: 680, color: "#eaffef" }}>
              Navegue pelos serviços em carrossel (deslize) e aceda ao site para mais informações.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-black mb-3" style={{ fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 900, color: "#1a1a1a" }}>
              Serviços em destaque
            </h2>
            <p style={{ fontSize: "16px", color: "#666" }}>Navegue pelos links de acesso.</p>
          </div>

          {/* Carrossel */}
          <div className="relative">
            <Carousel
              opts={{ loop: true }}
              className="w-full"
            >
              <CarouselContent>
                {services.map((s) => (
                  <CarouselItem key={s.title} className="md:basis-1/2 lg:basis-1/3 basis-full">
                    <article
                      className="flex flex-col rounded-2xl border transition-shadow hover:shadow-xl overflow-hidden h-full"
                      style={{ borderColor: "#e8e8e8" }}
                    >
                      <div style={{ backgroundColor: "#e8f8ed" }} className="p-5">
                        <div className="rounded-2xl overflow-hidden">
                          <ImageWithFallback
                            src={s.imageSrc.src}
                            alt={s.title}
                            className="w-full h-44 object-cover"
                          />
                        </div>
                      </div>

                      <div className="p-6 flex flex-col gap-3 flex-1">
                        <h3 className="font-bold" style={{ fontSize: "18px", fontWeight: 800, color: "#1a1a1a" }}>
                          {s.title}
                        </h3>
                        <p className="leading-relaxed" style={{ fontSize: "14px", color: "#666" }}>
                          {s.description}
                        </p>

                        <div className="mt-auto">
                          <Link
                            href={s.href}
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
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious
                className="hidden sm:flex"
                style={{ backgroundColor: "#353535", color: "#fff" }}
              />
              <CarouselNext
                className="hidden sm:flex"
                style={{ backgroundColor: "#353535", color: "#fff" }}
              />
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}

