"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const plans = [
  {
    name: "Principiante",
    desc: "Desde cero absoluto hasta tu registro.",
    whatsapp: "5491162229854",
  },
  {
    name: "Intermedio",
    desc: "Perfeccioná tu técnica y ganá confianza.",
    whatsapp: "5491162229854",
  },
  {
    name: "Full Pack",
    desc: "El entrenamiento total.",
    whatsapp: "5491162229854",
  },
];

export default function Plans() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    gsap.set(cards, {
      position: "absolute",
      top: "50%",
      left: "50%",
      xPercent: -50,
      yPercent: -50,
      transformOrigin: "center",
    });

    const setPositions = (activeIndex: number) => {
      cards.forEach((card, i) => {
        const offset = (i - activeIndex + cards.length) % cards.length;

        if (offset === 0) {
          gsap.to(card, {
            x: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            zIndex: 3,
            duration: 0.7,
            ease: "power3.inOut",
          });
        } else if (offset === 1) {
          gsap.to(card, {
            x: 260,
            scale: 0.88,
            rotation: 6,
            opacity: 0.6,
            zIndex: 2,
            duration: 0.7,
          });
        } else {
          gsap.to(card, {
            x: -260,
            scale: 0.88,
            rotation: -6,
            opacity: 0.6,
            zIndex: 1,
            duration: 0.7,
          });
        }
      });
    };

    let index = 0;
    setPositions(index);

    const interval = setInterval(() => {
      index = (index + 1) % cards.length;
      setPositions(index);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleClick = (i: number) => {
    const card = cardsRef.current[i];
    if (!card) return;

    gsap.to(card, {
      scale: 1.05,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
    });
  };

  const handleWhatsApp = (phone: string, planName: string) => {
    const message = `Hola! Quiero información sobre el plan ${planName}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative py-24 md:py-40 bg-black text-white overflow-hidden">

      {/* 🌟 BACKGROUND BUBBLES */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* TITULO */}
      <div className="text-center mb-16 md:mb-24 relative z-10 px-4">
        <h2 className="text-4xl md:text-7xl font-black tracking-tight">
          Elegí tu <span className="text-yellow-500">plan</span> de manejo
        </h2>

        <div className="w-16 md:w-24 h-1 bg-yellow-400 mx-auto mt-4 md:mt-6 rounded-full" />

        <p className="text-gray-400 mt-4 md:mt-6 text-sm md:text-lg">
          Aprendé a manejar con confianza, seguridad y estilo profesional
        </p>
      </div>

      {/* CARDS */}
      <div className="relative h-[460px] md:h-[520px] flex items-center justify-center">

        {plans.map((plan, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) cardsRef.current[i] = el;
            }}
            onClick={() => handleClick(i)}
            className="w-[260px] md:w-[340px] h-[360px] md:h-[430px] rounded-[2rem] p-5 md:p-8 flex flex-col justify-between cursor-pointer border border-yellow-500/20 backdrop-blur-xl shadow-2xl"
            style={{
              background:
                i === 1 ? "#111" : i === 0 ? "#ffffff" : "#0a0a0a",
              color: i === 1 ? "#fff" : i === 0 ? "#111" : "#fff",
              boxShadow:
                i === 1 ? "0 0 40px rgba(250, 204, 21, 0.15)" : undefined,
            }}
          >
            {/* BADGE */}
            <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-70">
              {i === 0 && "Más elegido"}
              {i === 1 && "Recomendado"}
              {i === 2 && "Máximo rendimiento"}
            </div>

            {/* TITLE */}
            <div>
              <h3 className="text-xl md:text-3xl font-black mt-2">
                {plan.name}
              </h3>

              <p className="text-xs md:text-sm opacity-80 mt-2">
                {plan.desc}
              </p>

              {/* FEATURES */}
              <div className="mt-4 md:mt-6 space-y-1 md:space-y-2 text-xs md:text-sm">
                {i === 0 && (
                  <>
                    <p>✔ Clases básicas de manejo</p>
                    <p>✔ Control del vehículo</p>
                    <p>✔ Seguridad vial inicial</p>
                  </>
                )}

                {i === 1 && (
                  <>
                    <p>✔ Maniobras avanzadas</p>
                    <p>✔ Tránsito urbano real</p>
                    <p>✔ Simulación de examen</p>
                    <p>✔ Corrección personalizada</p>
                  </>
                )}

                {i === 2 && (
                  <>
                    <p>✔ Entrenamiento completo</p>
                    <p>✔ Auto en pista + ciudad</p>
                    <p>✔ Preparación examen final</p>
                    <p>✔ Instructor dedicado</p>
                    <p>✔ Prioridad en horarios</p>
                  </>
                )}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleWhatsApp(plan.whatsapp, plan.name);
              }}
              className="mt-4 md:mt-6 font-bold text-xs md:text-sm bg-yellow-400 text-black py-2 rounded-xl hover:bg-yellow-300 transition"
            >
              Ver plan →
            </button>
          </div>
        ))}
      </div>

      {/* CSS BUBBLES */}
      <style>{`
        .bubble {
          position: absolute;
          width: 180px;
          height: 180px;
          background: radial-gradient(
            circle,
            rgba(250, 204, 21, 0.25) 0%,
            rgba(250, 204, 21, 0.05) 40%,
            transparent 70%
          );
          border-radius: 50%;
          filter: blur(20px);
          animation: floatBubble linear infinite;
          opacity: 0;
        }

        @keyframes floatBubble {
          0% { transform: translate(0,0) scale(0.8); opacity: 0; }
          20% { opacity: 0.6; }
          50% { transform: translate(60px,-80px) scale(1); }
          100% { transform: translate(-80px,120px) scale(1.2); opacity: 0; }
        }
      `}</style>
    </section>
  );
}