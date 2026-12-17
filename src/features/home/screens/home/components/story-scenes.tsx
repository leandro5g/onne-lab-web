import Image from "next/image";
import type { ReactNode } from "react";

import type { ChapterId } from "@/features/home/config/content";

import { CheckIcon, CreditIcon, GamesIcon, HealthIcon, LogisticsIcon, RetailIcon } from "./icons";

/** Cenas dos capítulos da história: ilustrativas, escondidas do leitor de tela por quem as usa. */
function CodeScene() {
  return (
    <div className="first-app">
      <div className="editor">
        <u><i /><i /><i /></u>
        <code>
          <span>{"<Tela>"}</span>
          <span className="inner">Olá, mundo!</span>
          <span>{"</Tela>"}</span>
        </code>
      </div>
      <div className="mini-phone">
        <b>Olá, mundo!</b>
        <small><CheckIcon />Publicado</small>
      </div>
    </div>
  );
}

const sectors = [
  { name: "Crédito", icon: <CreditIcon /> },
  { name: "Varejo", icon: <RetailIcon /> },
  { name: "Saúde", icon: <HealthIcon /> },
  { name: "Jogos", icon: <GamesIcon /> },
  { name: "Logística", icon: <LogisticsIcon /> },
];

function ProductsScene() {
  return (
    <ul className="sectors">
      {sectors.map((sector) => (
        <li key={sector.name}>{sector.icon}<span>{sector.name}</span></li>
      ))}
    </ul>
  );
}

const sources = [
  { name: "Planilha", y: 48, wire: "M112 48C160 48 150 120 184 120" },
  { name: "Mensagem", y: 120, wire: "M112 120H184" },
  { name: "Arquivo", y: 192, wire: "M112 192C160 192 150 120 184 120" },
];

function IntelligenceScene() {
  return (
    <svg className="flow" viewBox="0 0 400 240">
      <g className="wires">
        {sources.map((source) => <path key={source.name} d={source.wire} />)}
      </g>
      <path className="wire-out" d="M248 120H284" />
      <g className="sources">
        {sources.map((source) => (
          <g key={source.name}>
            <rect x="8" y={source.y - 20} width="104" height="40" rx="20" />
            <text x="60" y={source.y + 5}>{source.name}</text>
          </g>
        ))}
      </g>
      <circle className="wave" cx="216" cy="120" r="32" />
      <g className="core">
        <circle cx="216" cy="120" r="32" />
        <text x="216" y="127">IA</text>
      </g>
      <g className="result">
        <rect x="284" y="84" width="108" height="72" rx="16" />
        <text x="338" y="115">Resultado</text>
        <text className="approved" x="338" y="138">revisado</text>
      </g>
    </svg>
  );
}

function BrandScene() {
  return (
    <div className="brand-mark">
      <span>
        <Image src="/marca/onne-lab_simbolo_simplificado_roxo-suave_v1.svg" alt="" width={190} height={190} />
      </span>
    </div>
  );
}

export const storyScenes: Record<ChapterId, ReactNode> = {
  code: <CodeScene />,
  products: <ProductsScene />,
  intelligence: <IntelligenceScene />,
  brand: <BrandScene />,
};
