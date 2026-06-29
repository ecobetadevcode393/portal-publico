"use client";

import { useState } from "react";
import imgHeroApp from "@/imports/TelaInicial/cdeefbfcee12c57eb4ea73086b8277dc33737c79.png";
import imgLeftArrow from "@/imports/TelaInicial/e3a6397b482eebde81de542cc3442c302f5c3dcd.png";
import imgRightArrow from "@/imports/TelaInicial/c2a1a60198d7fb7997154a15ee24e6cc27f90b9d.png";

const slides = [
  {
    id: 0,
    label: "Ecobeta App",
    h1: "Onde estiver.",
    h2Accent: "Recicle",
    h2Rest: " fácil.",
    h3: "Ganhe pontos verdes.",
    body: "Cada garrafa ou resíduo\nque descarta vale pontos\nque pode transformar\nem dinheiro ou recompensas.",
  },
  {
    id: 1,
    label: "Ecobeta ",
    h1: "Simples e rápido.",
    h2Accent: "Pontue",
    h2Rest: " hoje.",
    h3: "Transforme resíduos em valor.",
    body: "Digitalize o QR CODE,\nescolha o material e peso,\ne finalize a reciclagem\nem segundos.",
  },
  {
    id: 2,
    label: "Ecobeta ",
    h1: "Juntos somos.",
    h2Accent: "Mais",
    h2Rest: " verdes.",
    h3: "Impacto real, comunidade real.",
    body: "Cada ponto ganho contribui\npara um planeta mais limpo.\nJunte-se à comunidade\nEco Beta hoje.",
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#00a830", minHeight: "clamp(480px, 55vw, 832px)" }}
      aria-label="Eco Beta — Destaque"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-8 md:px-14 flex flex-col md:flex-row items-center gap-8 py-12 md:py-0 min-h-[inherit]">
        <div className="flex-1 flex flex-col gap-5 text-white md:py-24">
          <p className="font-bold text-sm" style={{ fontSize: "15px", fontWeight: 700 }}>
            {slide.label}
          </p>

          <div className="flex flex-col gap-1">
            <h1
              className="font-black leading-[1.03]"
              style={{ fontSize: "clamp(34px, 4.2vw, 62px)", fontWeight: 900 }}
            >
              {slide.h1}
            </h1>
            <h2
              className="font-black leading-[1.03]"
              style={{ fontSize: "clamp(34px, 4.2vw, 62px)", fontWeight: 900 }}
            >
              <span
                style={{
                  color: "#00a830",
                  WebkitTextStroke: "2.5px #fff",
                  paintOrder: "stroke fill",
                }}
              >
                {slide.h2Accent}
              </span>
              {slide.h2Rest}
            </h2>
            <h3
              className="font-black leading-snug mt-1"
              style={{ fontSize: "clamp(16px, 2vw, 26px)", fontWeight: 900 }}
            >
              {slide.h3}
            </h3>
          </div>

          <p
            className="leading-relaxed opacity-90 whitespace-pre-line"
            style={{ fontSize: "clamp(13px, 1vw, 15px)", fontWeight: 400 }}
          >
            {slide.body}
          </p>

          <div className="flex items-center gap-2 mt-2" role="tablist" aria-label="Slides">
            {slides.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === current}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? "32px" : "14px",
                  height: "12px",
                  borderRadius: i === current ? "6px" : "50%",
                  backgroundColor: i === current ? "#017c24" : "#d9d9d9",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 flex justify-center md:justify-end items-end">
          <img
            src={imgHeroApp.src}
            alt="Ecrã da aplicação móvel Eco Beta"
            className="w-full max-w-[500px] md:max-w-none object-contain drop-shadow-2xl"
            style={{ maxHeight: "clamp(320px, 50vw, 720px)" }}
          />
        </div>
      </div>

      <button
        onClick={prev}
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center rounded-full hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        style={{ width: 58, height: 58, backgroundColor: "#353535" }}
        aria-label="Slide anterior"
      >
        <img src={imgLeftArrow.src} alt="" className="w-8 h-8" aria-hidden="true" />
      </button>

      <button
        onClick={next}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center rounded-full hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        style={{ width: 58, height: 58, backgroundColor: "#353535" }}
        aria-label="Próximo slide"
      >
        <img src={imgRightArrow.src} alt="" className="w-8 h-8" aria-hidden="true" />
      </button>
    </section>
  );
}
