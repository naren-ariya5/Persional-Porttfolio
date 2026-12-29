import { useEffect, useRef } from "react";
import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";

function App() {
  const cursorRef = useRef(null);
  const spotlightRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ---------- Custom cursor + mouse spotlight (shared rAF loop) ---------- */
    const cursor = cursorRef.current;
    const spotlight = spotlightRef.current;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let spotX = mouseX;
    let spotY = mouseY;
    let rafId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      // Cursor follows closely; spotlight trails behind for a soft glow.
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      spotX += (mouseX - spotX) * 0.06;
      spotY += (mouseY - spotY) * 0.06;

      if (cursor) {
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
      }
      if (spotlight) {
        spotlight.style.transform = `translate(${spotX}px, ${spotY}px) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    if (finePointer && !reducedMotion) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      rafId = requestAnimationFrame(animate);
    }

    /* ---------- Cursor grow on interactive elements (delegated) ---------- */
    const onMouseOver = (e) => {
      if (!cursor) return;
      if (e.target.closest("a, button")) cursor.classList.add("cursor-hover");
    };
    const onMouseOut = (e) => {
      if (!cursor) return;
      if (e.target.closest("a, button")) {
        cursor.classList.remove("cursor-hover");
      }
    };
    if (finePointer) {
      document.addEventListener("mouseover", onMouseOver);
      document.addEventListener("mouseout", onMouseOut);
    }

    /* ---------- Scroll progress bar ---------- */
    const progress = progressRef.current;
    const updateProgress = () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      progress.style.width = `${pct}%`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    /* ---------- Scroll reveal (sections + glass cards) ---------- */
    let observer = null;
    const revealTargets = document.querySelectorAll(
      "main section, .glass, .glass-strong"
    );
    if (!reducedMotion && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealTargets.forEach((el) => {
        el.classList.add("reveal-init");
        observer.observe(el);
      });
    }
    // Reduced motion / no IO: content stays visible (no reveal-init added).

    /* ---------- 3D tilt on glass cards (fine pointer only) ---------- */
    let activeCard = null;
    const resetCard = (card) => {
      if (!card) return;
      card.classList.remove("tilting");
      card.style.transform = "";
    };
    const onTiltMove = (e) => {
      const card = e.target.closest(".glass, .glass-strong");
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
      }
      if (!card) return;
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = px * 12; // max ±6deg
      const rotateX = py * -12; // max ±6deg
      card.classList.add("tilting");
      card.style.transform =
        `perspective(900px) translateY(-6px) scale(1.015) ` +
        `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    };
    const onTiltLeave = (e) => {
      if (activeCard && !activeCard.contains(e.relatedTarget)) {
        resetCard(activeCard);
        activeCard = null;
      }
    };
    if (finePointer && !reducedMotion) {
      document.addEventListener("mousemove", onTiltMove, { passive: true });
      document.addEventListener("mouseout", onTiltLeave);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      document.removeEventListener("mousemove", onTiltMove);
      document.removeEventListener("mouseout", onTiltLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      resetCard(activeCard);
      revealTargets.forEach((el) =>
        el.classList.remove("reveal-init", "revealed")
      );
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Scroll progress */}
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      {/* Mouse spotlight glow */}
      <div ref={spotlightRef} className="spotlight" aria-hidden="true" />

      {/* Unique Cursor */}
      <div ref={cursorRef} className="cursor" aria-hidden="true"></div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
