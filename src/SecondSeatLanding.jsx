import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const filmReelIcon = (
  <svg
    width="72"
    height="72"
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="36" cy="36" r="31" stroke="#8B1E1E" strokeWidth="3" />
    <circle cx="36" cy="36" r="11" stroke="#8B1E1E" strokeWidth="3" />
    <circle cx="36" cy="16.5" r="4.5" fill="#8B1E1E" />
    <circle cx="52.5" cy="27" r="4.5" fill="#8B1E1E" />
    <circle cx="48" cy="49.5" r="4.5" fill="#8B1E1E" />
    <circle cx="24" cy="49.5" r="4.5" fill="#8B1E1E" />
    <circle cx="19.5" cy="27" r="4.5" fill="#8B1E1E" />
  </svg>
);

export default function SecondSeatLanding() {
  const [finePointer, setFinePointer] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });

  const logoSrc = "/secondseatlogo.png";
  const founderImage = "/founder_image.jpg";

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const updatePointer = () => setFinePointer(query.matches);
    updatePointer();
    query.addEventListener("change", updatePointer);

    return () => {
      query.removeEventListener("change", updatePointer);
    };
  }, []);

  useEffect(() => {
    if (!finePointer) {
      return;
    }

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;
    mouseRef.current = { x: startX, y: startY };
    ringPosRef.current = { x: startX, y: startY };

    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${startX - 4}px, ${startY - 4}px)`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate(${startX - 12}px, ${startY - 12}px)`;
    }

    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    let frameId;
    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot) {
        dot.style.transform = `translate(${mouseRef.current.x - 4}px, ${mouseRef.current.y - 4}px)`;
      }

      ringPosRef.current = {
        x: ringPosRef.current.x + (mouseRef.current.x - ringPosRef.current.x) * 0.18,
        y: ringPosRef.current.y + (mouseRef.current.y - ringPosRef.current.y) * 0.18,
      };

      if (ring) {
        ring.style.transform = `translate(${ringPosRef.current.x - 12}px, ${ringPosRef.current.y - 12}px)`;
      }

      frameId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(frameId);
    };
  }, [finePointer]);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal-on-scroll");
    if (!items.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page relative min-h-screen overflow-x-hidden bg-[var(--color-bg-black)] text-center text-[var(--color-cream)]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;700&display=swap');

        :root {
          --color-bg-black: #0B0B0B;
          --color-bg-charcoal: #1A1A1A;
          --color-red-deep: #8B1E1E;
          --color-red-wine: #5A0F0F;
          --color-amber: #F5C16C;
          --color-cream: #F2E6C9;
          --fs-label-tight: clamp(0.78rem, 0.74rem + 0.22vw, 0.9rem);
          --fs-label: clamp(0.82rem, 0.76rem + 0.24vw, 0.96rem);
          --fs-body: clamp(0.98rem, 0.92rem + 0.24vw, 1.06rem);
          --fs-title-hero: clamp(2rem, 1.4rem + 3.2vw, 3.35rem);
          --fs-title-founder: clamp(2.05rem, 1.5rem + 2.6vw, 3.5rem);
        }

        html {
          scroll-behavior: smooth;
          background: var(--color-bg-black);
        }

        body {
          margin: 0;
          background: var(--color-bg-black);
          font-family: 'DM Sans';
          color: var(--color-cream);
          overflow-x: hidden;
        }

        .font-bebas {
          font-family: 'Bebas Neue';
        }

        .font-dm {
          font-family: 'DM Sans';
        }

        .type-nav {
          font-size: var(--fs-label-tight);
          letter-spacing: 0.28em;
        }

        .type-rec {
          font-size: var(--fs-label-tight);
          letter-spacing: 0.28em;
        }

        .type-kicker {
          font-size: var(--fs-label);
          letter-spacing: 0.4em;
        }

        .hero-kicker {
          font-size: clamp(1.21rem, 1.08rem + 0.46vw, 1.43rem);
        }

        .type-hero-title {
          font-size: var(--fs-title-hero);
          line-height: 1.02;
          letter-spacing: 0.055em;
        }

        .type-body {
          font-size: var(--fs-body);
          line-height: 1.82;
        }

        .type-founder-title {
          font-size: var(--fs-title-founder);
          line-height: 1;
          letter-spacing: 0.05em;
        }

        .type-founder-role {
          font-size: var(--fs-label);
          letter-spacing: 0.14em;
        }

        .type-founder-body {
          font-size: var(--fs-body);
          line-height: 1.9;
        }

        .type-cta {
          font-size: var(--fs-label-tight);
          letter-spacing: 0.14em;
        }

        .text-soft-glow {
          text-shadow: 0 2px 20px rgba(11,11,11,0.75);
        }

        .page {
          opacity: 0;
          animation: fadeIn 0.8s ease forwards;
        }

        .grain {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 7;
          opacity: 0.04;
          background-image: url("/grain.png");
          mix-blend-mode: overlay;
        }

        .hero-grain {
          animation: grainHero 16s linear infinite;
        }

        .hero-bg {
          animation: slowZoom 20s ease-in-out infinite alternate;
          transform-origin: center;
          will-change: transform;
        }

        .hero {
          position: relative;
          overflow: hidden;
        }

        .background-layer {
          z-index: 1;
        }

        .hero::before {
          content: "";
          position: absolute;
          top: -5%;
          left: -10%;
          width: 420px;
          height: 1400px;
          background: linear-gradient(
            115deg,
            rgba(245,193,108,0.55) 0%,
            rgba(245,193,108,0.35) 6%,
            rgba(245,193,108,0.18) 14%,
            rgba(245,193,108,0.08) 22%,
            transparent 30%
          );
          transform-origin: top left;
          transform: rotate(-24deg);
          filter: blur(18px);
          pointer-events: none;
          z-index: 2;
          will-change: transform;
          animation: beamLeft 24s ease-in-out infinite alternate;
        }

        .hero::after {
          content: "";
          position: absolute;
          top: -5%;
          right: -10%;
          width: 420px;
          height: 1400px;
          background: linear-gradient(
            245deg,
            rgba(245,193,108,0.55) 0%,
            rgba(245,193,108,0.35) 6%,
            rgba(245,193,108,0.18) 14%,
            rgba(245,193,108,0.08) 22%,
            transparent 30%
          );
          transform-origin: top right;
          transform: rotate(24deg);
          filter: blur(18px);
          pointer-events: none;
          z-index: 2;
          will-change: transform;
          animation: beamRight 27s ease-in-out infinite alternate;
        }

        .hero-bg-base {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, #120707 0%, #0B0B0B 48%, #080808 100%);
        }

        .hero-layer {
          position: absolute;
          inset: 0;
        }

        .hero-bg-image {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to bottom, rgba(11,11,11,0.6), rgba(11,11,11,0.75)),
            url("/assets/theatre-stage.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          filter: saturate(0.82) brightness(0.7) contrast(0.98);
          overflow: hidden;
        }

        .hero-bg-image::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(0,0,0,0.15),
            transparent 15%,
            transparent 85%,
            rgba(0,0,0,0.15)
          );
          pointer-events: none;
        }

        .hero-bg-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: radial-gradient(
            ellipse at center,
            transparent 45%,
            rgba(0,0,0,0.8) 100%
          );
        }

        .hero-title {
          opacity: 0;
          animation: slideUp 0.7s ease forwards;
          animation-delay: 0.22s;
        }

        .hero-content {
          position: relative;
          z-index: 3;
          width: 100%;
        }

        .hero-icon {
          position: relative;
          display: block;
          margin: 0 auto;
          margin-bottom: -2rem;
          width: clamp(120px, 30vw, 220px);
          height: auto;
          max-width: 100%;
          z-index: 2;
        }

        .hero-copy {
          width: 90%;
          max-width: 560px;
          padding-left: clamp(20px, 3vw, 34px);
          padding-right: clamp(20px, 3vw, 34px);
          box-sizing: border-box;
        }

        .founder-copy {
          padding-left: clamp(20px, 2.8vw, 32px);
          padding-right: clamp(20px, 2.8vw, 32px);
          box-sizing: border-box;
        }

        .film-tape-divider {
          position: relative;
          height: 42px;
          overflow: hidden;
          background: var(--color-bg-charcoal);
          border-top: 1px solid rgba(139,30,30,0.25);
          border-bottom: 1px solid rgba(139,30,30,0.2);
        }

        .film-tape-divider::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            repeating-linear-gradient(
              90deg,
              transparent 0 12px,
              var(--color-bg-black) 12px 18px,
              transparent 18px 44px
            ) 0 4px / 44px 10px repeat-x,
            repeating-linear-gradient(
              90deg,
              transparent 0 12px,
              var(--color-bg-black) 12px 18px,
              transparent 18px 44px
            ) 0 calc(100% - 4px) / 44px 10px repeat-x,
            linear-gradient(180deg, rgba(26,26,26,0.95) 0%, rgba(22,22,22,0.95) 100%);
          animation: filmStripMove 2.2s linear infinite;
          will-change: background-position;
        }

        .navbar {
          background: rgba(11, 11, 11, 0.6);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(139, 30, 30, 0.3);
        }

        section {
          padding: 100px 0;
        }

        .hero-section {
          min-height: 100vh;
          padding-top: 80px;
          padding-bottom: 112px;
        }

        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
          will-change: opacity, transform;
        }

        .reveal-on-scroll.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .rec-pulse {
          animation: pulse 2.4s ease-in-out infinite;
        }

        .cta-button {
          transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          background: var(--color-red-deep);
          border-color: var(--color-red-deep);
          box-shadow: 0 8px 20px rgba(139, 30, 30, 0.4);
        }

        @media (max-width: 768px) {
          section {
            padding: 100px 0;
          }

          .hero {
            padding-top: 80px;
            padding-bottom: 80px;
          }

          .hero-section {
            min-height: 100svh;
            padding-top: 80px;
            padding-bottom: 80px;
          }

          .hero-content {
            max-width: 100%;
          }

          .hero-icon {
            width: 160px;
          }

          .hero-description {
            max-width: 44ch;
            margin-left: auto;
            margin-right: auto;
          }

          .hero-copy {
            margin-top: 2rem;
            width: 100%;
            padding-left: 32px;
            padding-right: 32px;
          }

          .founder-copy {
            padding-left: 32px;
            padding-right: 32px;
          }

          .film-tape-divider {
            height: 36px;
          }

          .hero::before,
          .hero::after {
            width: 420px;
            height: 900px;
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            box-shadow: 0 0 8px 4px rgba(245,193,108,0.6);
          }
          50% {
            opacity: 0.3;
            box-shadow: none;
          }
        }

        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.05); }
        }

        @keyframes beamLeft {
          0% {
            transform: rotate(-24deg) translate(0px, 0px);
          }
          100% {
            transform: rotate(-24deg) translate(35px, 60px);
          }
        }

        @keyframes beamRight {
          0% {
            transform: rotate(24deg) translate(0px, 0px);
          }
          100% {
            transform: rotate(24deg) translate(-35px, 60px);
          }
        }

        @keyframes fadeIn {
          to { opacity: 1; }
        }

        @keyframes filmStripMove {
          from {
            background-position: 0 4px, 0 calc(100% - 4px), 0 0;
          }
          to {
            background-position: -44px 4px, -44px calc(100% - 4px), 0 0;
          }
        }

        @keyframes grainHero {
          0% { transform: translate(0, 0); }
          50% { transform: translate(1.5%, -1.5%); }
          100% { transform: translate(0, 0); }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="grain" aria-hidden="true" />
      <div className="relative">
        <nav
          className="navbar fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between px-5 md:px-8"
        >
          <img
            src={logoSrc}
            alt="The Second Seat logo mark"
            className="h-11 w-auto object-contain opacity-90 md:h-23"
            style={{ filter: "drop-shadow(0 0 8px rgba(139,30,30,0.35))" }}
          />
          <span
            className="font-bebas type-nav text-soft-glow"
            style={{ color: "var(--color-amber)" }}
          >
            COMING SOON
          </span>
        </nav>

        <section
          className="hero hero-section relative flex items-center justify-center px-5"
          style={{
            background:
              "radial-gradient(circle at center, rgba(139,30,30,0.15) 0%, rgba(11,11,11,1) 62%), #0B0B0B",
          }}
        >
          <div className="hero-bg background-layer pointer-events-none absolute inset-0 overflow-hidden">
            <div className="hero-bg-base" />
            <div className="hero-bg-image" />
            <div className="hero-bg-vignette" />
          </div>

          <div
            className="hero-grain pointer-events-none absolute inset-0 z-[1] opacity-[0.04]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.05' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\")",
            }}
          />

          <div className="hero-content mx-auto w-full max-w-3xl">
            <motion.img
              src={logoSrc}
              alt="The Second Seat"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="hero-icon"
              style={{
                filter:
                  "drop-shadow(0 0 20px rgba(139,30,30,0.12)) drop-shadow(0 0 92px rgba(139,30,30,0.05))",
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
              className="hero-kicker mt-0 font-bebas type-kicker text-soft-glow uppercase"
              style={{ color: "var(--color-amber)" }}
            >
              THE SECOND SEAT
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
              className="mt-4 flex items-center justify-center gap-3"
            >
              <span
                className="rec-pulse inline-block h-[10px] w-[10px] rounded-full"
                style={{ background: "var(--color-amber)" }}
              />
              <span
                className="font-bebas type-rec text-soft-glow opacity-90"
                style={{ color: "var(--color-cream)" }}
              >
                COMING SOON
              </span>
            </motion.div>

            <div className="hero-copy mx-auto mt-10">
              <div
                className="mx-auto my-5 h-px w-[60px]"
                style={{ background: "rgba(139,30,30,0.5)" }}
              />
              <h1
                className="hero-title font-bebas type-hero-title text-soft-glow"
                style={{ color: "var(--color-cream)" }}
              >
                WHERE FILM MEETS CONVERSATION
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.9, ease: "easeOut" }}
                className="hero-description font-dm type-body text-soft-glow mx-auto mt-6"
                style={{ color: "rgba(242,230,201,0.84)" }}
              >
                The Second Seat is an cinematic conversational platform exploring the
                stories behind the screen. Every episode is a conversation held
                in the dark between the film, the filmmaker, and the frame.
              </motion.p>
            </div>
          </div>

        </section>

        <div className="film-tape-divider" aria-hidden="true" />

        <section
          className="relative px-5"
          style={{ background: "#111111" }}
        >
          <div className="mx-auto grid w-full max-w-[1000px] grid-cols-1 items-center gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-12">
            <div className="reveal-on-scroll mx-auto w-full max-w-[320px] md:max-w-[380px]">
              <div
                className="relative overflow-hidden rounded-xl border"
                style={{
                  borderColor: "rgba(245,193,108,0.2)",
                  background: "var(--color-bg-charcoal)",
                  boxShadow: "0 0 26px rgba(90,15,15,0.24)",
                }}
              >
                {founderImage ? (
                  <img
                    src={founderImage}
                    alt="Founder portrait"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-[440px] w-full items-center justify-center md:h-[500px]">
                    {filmReelIcon}
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(26,26,26,0) 45%, rgba(90,15,15,0.4) 100%)",
                  }}
                />
              </div>
            </div>

            <div className="founder-copy reveal-on-scroll mx-auto w-full max-w-[520px] text-center md:text-left">
              <p
                className="font-bebas type-kicker uppercase"
                style={{ color: "var(--color-red-deep)" }}
              >
                MEET THE FOUNDER
              </p>
              <h2
                className="font-bebas type-founder-title mt-3"
                style={{ color: "var(--color-cream)" }}
              >
                DARSHIM SAXENA
              </h2>
              <p
                className="font-dm type-founder-role mt-3"
                style={{ color: "var(--color-amber)" }}
              >
                Film Analyst · Storyteller · Creator
              </p>
              <div
                className="mx-auto my-6 h-px w-[60px] md:mx-0"
                style={{ background: "rgba(139,30,30,0.5)" }}
              />
              <p
                className="font-dm type-founder-body"
                style={{ color: "rgba(242,230,201,0.82)" }}
              >
                She brings an academic eye and a cinephile&apos;s heart to every
                conversation. With years spent dissecting cinema&apos;s language,
                she now invites you to take the second seat right beside her.
              </p>
              <a
                href="https://www.darshim.com/"
                className="cta-button font-dm type-cta mt-8 inline-flex items-center justify-center rounded-full border px-7 py-3"
                style={{
                  borderColor: "var(--color-red-deep)",
                  borderWidth: "1.5px",
                  color: "var(--color-cream)",
                  background: "transparent",
                }}
              >
                EXPLORE HER FILM ANALYSIS →
              </a>
            </div>
          </div>
        </section>
      </div>

      {finePointer && (
        <>
          <div
            ref={dotRef}
            className="pointer-events-none fixed z-[90] h-2 w-2 rounded-full"
            style={{
              background: "var(--color-red-deep)",
              boxShadow: "0 0 8px rgba(139,30,30,0.75)",
              willChange: "transform",
            }}
          />
          <div
            ref={ringRef}
            className="pointer-events-none fixed z-[89] h-6 w-6 rounded-full border"
            style={{
              borderColor: "rgba(245,193,108,0.62)",
              boxShadow: "0 0 12px rgba(245,193,108,0.35)",
              willChange: "transform",
            }}
          />
        </>
      )}
    </div>
  );
}
