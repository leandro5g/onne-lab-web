import type { Metadata } from "next";

import { NotFoundScreen } from "@/features/not-found/screens/not-found";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundScreen />;
}
