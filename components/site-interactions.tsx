"use client";

import { useEffect } from "react";

/**
 * Ports the original design's vanilla-JS scroll behaviors (reveal-on-scroll,
 * proof-section/rope parallax, process-steps tracker, FAQ accordion, count-up
 * stats) onto the same data-* attributes/classes emitted by the server components.
 */
export default function SiteInteractions() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // --- Scroll reveal ---
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const revealFallback = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-in");
      });
    };

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => io.observe(el));
    revealFallback();
    const fbTimeout = setTimeout(revealFallback, 1600);
    const fbScroll = () => revealFallback();
    window.addEventListener("scroll", fbScroll, { passive: true });

    // --- Proof-section parallax + rope-robot parallax ---
    let plxTick = false;
    const plxFrame = () => {
      plxTick = false;
      if (reducedMotion.matches) return;
      const rope = document.querySelector<HTMLElement>("[data-rope-plx]");
      const ropeSec = document.querySelector<HTMLElement>("[data-rope-section]");
      if (rope && ropeSec) {
        const rr = ropeSec.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (window.innerHeight - rr.top) / (window.innerHeight + rr.height)));
        rope.style.transform = `translateY(${Math.round(50 - p * 100)}px)`;
      }
      const sec = document.querySelector<HTMLElement>("[data-plx-section]");
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const d = r.top + r.height / 2 - window.innerHeight / 2;
      const els = Array.from(sec.querySelectorAll<HTMLElement>("[data-plx]"));
      if (!els.length) return;
      const lefts = [...new Set(els.map((el) => Math.round(el.offsetLeft)))].sort((a, b) => a - b);
      const threeCols = lefts.length === 3;
      els.forEach((el) => {
        let f = 0.045;
        if (!threeCols) f = 0;
        else if (Math.round(el.offsetLeft) === lefts[1]) f = -0.04;
        el.style.transform = f ? `translateY(${(d * f).toFixed(1)}px)` : "none";
      });
    };
    const plxScroll = () => {
      if (!plxTick) {
        plxTick = true;
        requestAnimationFrame(plxFrame);
      }
    };
    window.addEventListener("scroll", plxScroll, { passive: true });
    window.addEventListener("resize", plxScroll, { passive: true });
    plxScroll();

    // --- Process steps scroll tracker ---
    let stepTick = false;
    const stepFrame = () => {
      stepTick = false;
      const steps = Array.from(document.querySelectorAll<HTMLElement>(".rc-step"));
      if (!steps.length) return;
      const fill = document.querySelector<HTMLElement>("[data-steps-fill]");
      const track = document.querySelector<HTMLElement>("[data-steps-track]");
      if (reducedMotion.matches) {
        steps.forEach((el) => el.classList.add("is-active"));
        if (fill) fill.style.height = "100%";
        return;
      }
      const mid = window.innerHeight * 0.55;
      const rects = steps.map((el) => el.getBoundingClientRect());
      let idx = -1;
      rects.forEach((r, i) => {
        if (r.top + Math.min(r.height / 2, 150) <= mid) idx = i;
      });
      if (idx < 0 && rects[0].top < window.innerHeight * 0.88) idx = 0;
      steps.forEach((el, i) => {
        el.classList.toggle("is-active", i === idx);
        el.classList.toggle("is-past", i < idx);
      });
      if (fill && track) {
        const start = rects[0].top + 35;
        const end = rects[rects.length - 1].top + 35;
        const p = Math.max(0, Math.min(1, (mid - start) / (end - start)));
        const railH = track.getBoundingClientRect().height - 70;
        fill.style.height = `${Math.round(p * railH)}px`;
        const robot = document.querySelector<HTMLElement>("[data-robot-plx]");
        if (robot) {
          const tr = track.getBoundingClientRect();
          const rh = robot.getBoundingClientRect().height;
          const pr = Math.max(0, Math.min(1, (window.innerHeight - tr.top) / (window.innerHeight * 0.8 + tr.height)));
          const travel = Math.max(0, tr.height + 140 - rh);
          robot.style.transform = `translateY(${Math.round(pr * travel)}px)`;
        }
      }
    };
    const stepScroll = () => {
      if (!stepTick) {
        stepTick = true;
        requestAnimationFrame(stepFrame);
      }
    };
    window.addEventListener("scroll", stepScroll, { passive: true });
    window.addEventListener("resize", stepScroll, { passive: true });
    stepScroll();

    // --- FAQ accordion (event delegation, matches original) ---
    const faqToggle = (e: Event) => {
      const target = e.target as HTMLElement;
      const btn = target.closest<HTMLElement>(".rc-faq-btn");
      if (!btn) return;
      const item = btn.closest<HTMLElement>(".rc-faq");
      if (!item) return;
      const open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    document.addEventListener("pointerdown", faqToggle, true);

    // --- Animated stat counters ---
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countIO.unobserve(entry.target);
          const el = entry.target as HTMLElement;
          const target = parseFloat(el.dataset.count || "0");
          if (reducedMotion.matches) {
            el.textContent = `${target}`;
            return;
          }
          const t0 = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const t = Math.min(1, (now - t0) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${Math.round(eased * target)}`;
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => countIO.observe(el));

    return () => {
      io.disconnect();
      countIO.disconnect();
      clearTimeout(fbTimeout);
      window.removeEventListener("scroll", fbScroll);
      window.removeEventListener("scroll", plxScroll);
      window.removeEventListener("resize", plxScroll);
      window.removeEventListener("scroll", stepScroll);
      window.removeEventListener("resize", stepScroll);
      document.removeEventListener("pointerdown", faqToggle, true);
    };
  }, []);

  return null;
}
