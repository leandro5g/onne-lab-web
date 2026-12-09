"use client";

import { useEffect, useRef } from "react";

import { buildThread, drawnUntil, litSteps, THREAD_MIN_WIDTH } from "./model";

/** Velocidade do traço claro que percorre o fio, em px por segundo. */
const RUNNER_SPEED = 120;
const RUNNER_LENGTH = 34;

/**
 * ViewModel do momento principal: mede a primeira tela, desenha o fio no SVG,
 * revela o fio com a rolagem, acende as paradas e abre a barra do contato.
 * O conteúdo já vem visível no HTML; este hook só liga os estados animados (data-motion).
 */
export function useRibbonThread() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const svg = svgRef.current;
    const screen = document.querySelector<HTMLElement>("[data-first-screen]");
    const ribbon = document.querySelector<HTMLElement>("[data-ribbon]");
    const landing = document.querySelector<HTMLElement>("[data-landing]");
    const steps = [...document.querySelectorAll<HTMLElement>("[data-step]")];
    if (!svg || !screen || !ribbon || !landing) return;

    const clip = svg.querySelector<SVGRectElement>("[data-clip]");
    const wedge = svg.querySelector<SVGPathElement>("[data-wedge]");
    const line = svg.querySelector<SVGPathElement>("[data-line]");
    const runner = svg.querySelector<SVGPathElement>("[data-runner]");
    if (!clip || !wedge || !line || !runner) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const docY = (el: Element) => el.getBoundingClientRect().top + scrollY;
    let stepYs: number[] = [];
    let landingY = Number.POSITIVE_INFINITY;
    let docHeight = 0;
    let hasThread = false;
    let runnerAnimation: Animation | null = null;

    root.setAttribute("data-motion", "");

    function update() {
      const drawn = drawnUntil(scrollY, innerHeight, reduced.matches);
      if (hasThread) clip!.setAttribute("height", String(Math.max(0, Math.min(drawn, docHeight))));
      litSteps(stepYs, drawn).forEach((lit, i) => steps[i].toggleAttribute("data-lit", lit));
      if (landingY <= drawn) landing!.setAttribute("data-landed", "");
    }

    function measure() {
      hasThread = innerWidth > THREAD_MIN_WIDTH;
      root.toggleAttribute("data-thread", hasThread);
      runnerAnimation?.cancel();
      runnerAnimation = null;
      let landingX: number | null = null;

      if (hasThread) {
        svg!.style.height = "0px";
        const width = root.clientWidth;
        const geometry = buildThread(
          {
            screenHeight: screen!.offsetHeight,
            left: ribbon!.offsetLeft,
            top: ribbon!.offsetTop,
            width: ribbon!.offsetWidth,
            height: ribbon!.offsetHeight,
          },
          innerWidth,
          docY(landing!) + 1,
        );
        root.style.setProperty("--line-x", `${geometry.lineX}px`);
        docHeight = root.scrollHeight;
        svg!.setAttribute("width", String(width));
        svg!.setAttribute("height", String(docHeight));
        svg!.setAttribute("viewBox", `0 0 ${width} ${docHeight}`);
        svg!.style.height = `${docHeight}px`;
        clip!.setAttribute("width", String(width));
        wedge!.setAttribute("d", geometry.wedgePath);
        line!.setAttribute("d", geometry.linePath);
        runner!.setAttribute("d", geometry.linePath);

        const length = line!.getTotalLength();
        runner!.style.strokeDasharray = `${RUNNER_LENGTH} ${length + RUNNER_LENGTH}`;
        runner!.style.display = reduced.matches ? "none" : "";
        if (!reduced.matches) {
          runnerAnimation = runner!.animate([{ strokeDashoffset: RUNNER_LENGTH }, { strokeDashoffset: -length }], {
            duration: (length / RUNNER_SPEED) * 1000,
            iterations: Number.POSITIVE_INFINITY,
          });
          if (root.hasAttribute("data-paused")) runnerAnimation.pause();
        }
        landingX = geometry.lineX;
      } else {
        root.style.removeProperty("--line-x");
      }

      const barLeft = landing!.getBoundingClientRect().left;
      landing!.style.setProperty("--landing-x", landingX === null ? "0px" : `${landingX - barLeft}px`);
      stepYs = steps.map((step) => docY(step) + 15);
      landingY = docY(landing!);
      update();
    }

    let frame = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, 120);
    };
    const pauseObserver = new MutationObserver(() => {
      if (!runnerAnimation) return;
      if (root.hasAttribute("data-paused")) runnerAnimation.pause();
      else runnerAnimation.play();
    });

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    reduced.addEventListener("change", measure);
    pauseObserver.observe(root, { attributes: true, attributeFilter: ["data-paused"] });
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) measure();
    });
    measure();

    return () => {
      alive = false;
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      reduced.removeEventListener("change", measure);
      pauseObserver.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      runnerAnimation?.cancel();
      root.removeAttribute("data-motion");
      root.removeAttribute("data-thread");
    };
  }, []);

  return { svgRef };
}
