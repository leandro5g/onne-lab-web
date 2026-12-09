"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * ViewModel da pausa: é o único dono do atributo data-paused do <html>,
 * que o CSS usa para parar a dobra da fita e o traço do fio.
 */
export function useMotionPause() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-paused", paused);
    return () => root.removeAttribute("data-paused");
  }, [paused]);

  const toggle = useCallback(() => setPaused((current) => !current), []);
  return { paused, toggle };
}
