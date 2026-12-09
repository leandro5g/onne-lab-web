"use client";

import { useMotionPause } from "../use-motion-pause";

/** Pausa o movimento contínuo (dobra da fita e traço do fio). Só aparece com JavaScript e sem movimento reduzido. */
export function PauseButton() {
  const { paused, toggle } = useMotionPause();
  return (
    <button
      type="button"
      onClick={toggle}
      className="pause-button absolute bottom-3 left-(--margin) z-2 min-h-11 cursor-pointer items-center text-sm font-medium text-muted-foreground underline decoration-1 underline-offset-5 transition-transform duration-160 ease-out-strong active:scale-[0.97]"
    >
      {paused ? "Retomar animação" : "Pausar animação"}
    </button>
  );
}
