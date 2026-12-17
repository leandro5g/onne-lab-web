"use client";

import { useEffect } from "react";

/**
 * Movimento da página. O conteúdo só é escondido aqui, então sem JavaScript ou com movimento reduzido tudo aparece.
 * - `data-reveal={colunas}`: o bloco surge quando entra na tela, em sequência dentro da mesma linha.
 * - `data-scene`: o desenho toca a sua cena uma vez, quando já está bem visível.
 * O que já está na tela quando a página abre não recebe estado e fica parado.
 */
export function useHomeMotion() {
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const observe = (elements: Iterable<Element>, rootMargin: string, notify: (entry: IntersectionObserverEntry, observer: IntersectionObserver) => void) => {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => notify(entry, observer)), { rootMargin });
      for (const element of elements) observer.observe(element);
      observers.push(observer);
    };

    // O botão fixo do celular sai da frente do formulário.
    const fixedAction = document.querySelector("[data-fixed-action]");
    observe(document.querySelectorAll("#contato"), "0px", (entry) => fixedAction?.toggleAttribute("data-covered", entry.isIntersecting));

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const playOnce = (selector: string, rootMargin: string) => {
        const waiting = [...document.querySelectorAll<HTMLElement>(selector)].filter((element) => element.getBoundingClientRect().top >= window.innerHeight);
        for (const element of waiting) {
          const columns = Number(element.dataset.reveal);
          if (columns > 1 && element.parentElement) {
            element.style.setProperty("--column", String([...element.parentElement.children].indexOf(element) % columns));
          }
          element.dataset.state = "wait";
        }
        observe(waiting, rootMargin, (entry, observer) => {
          const passed = entry.boundingClientRect.top < 0;
          if (!entry.isIntersecting && !passed) return;
          observer.unobserve(entry.target);
          (entry.target as HTMLElement).dataset.state = "play";
        });
      };
      playOnce("[data-reveal]", "0px 0px -8% 0px");
      playOnce("[data-scene]", "0px 0px -30% 0px");
      document.documentElement.dataset.motion = "";
      // A luz da abertura para de gastar bateria fora da tela.
      observe(document.querySelectorAll("[data-glow]"), "0px", (entry) => entry.target.toggleAttribute("data-paused", !entry.isIntersecting));
    }

    return () => {
      observers.forEach((observer) => observer.disconnect());
      delete document.documentElement.dataset.motion;
    };
  }, []);
}
