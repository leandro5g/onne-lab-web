"use client";

import { useHomeMotion } from "../use-home-motion";

/** Liga o movimento da página sem transformar as seções em componentes de navegador. */
export function HomeMotion() {
  useHomeMotion();
  return null;
}
