import { describe, expect, it } from "vitest";

import { buildThread, drawnUntil, litSteps, RIBBON_SLANT, threadLineX } from "./model";

const box = { screenHeight: 900, left: 1200, top: -180, width: 132, height: 1260 };

describe("buildThread", () => {
  it("começa a cunha na base da primeira tela, deslocada pela inclinação da fita", () => {
    const { wedgePath } = buildThread(box, 1440, 4000);
    const dy = 900 - (-180 + 630);
    const xl = 1200 - RIBBON_SLANT * dy;
    expect(wedgePath.startsWith(`M ${xl} 899 L ${xl + 132} 899`)).toBe(true);
  });

  it("desce a linha reta até o fim pedido", () => {
    const { linePath } = buildThread(box, 1440, 4000);
    const lineX = threadLineX(box, 1440);
    expect(linePath).toMatch(new RegExp(`${lineX} [0-9.]+ V 4000$`));
  });

  it("põe a descida à esquerda de onde a fita encosta na base", () => {
    const lineX = threadLineX(box, 1440);
    const xl = 1200 - RIBBON_SLANT * (900 - 450);
    expect(lineX).toBeLessThan(xl);
  });

  it("limita o afinamento a 300 px em telas largas", () => {
    expect(threadLineX(box, 3000)).toBe(threadLineX(box, 1500));
  });
});

describe("drawnUntil", () => {
  it("desenha até 72% da altura da janela", () => {
    expect(drawnUntil(1000, 800, false)).toBeCloseTo(1576);
  });

  it("mostra tudo com movimento reduzido", () => {
    expect(drawnUntil(0, 800, true)).toBe(Number.POSITIVE_INFINITY);
  });
});

describe("litSteps", () => {
  it("acende só as paradas já alcançadas", () => {
    expect(litSteps([100, 200, 300], 250)).toEqual([true, true, false]);
  });
});

describe("threadLineX", () => {
  it("não depende do fim da linha", () => {
    const x = threadLineX(box, 1440);
    expect(buildThread(box, 1440, 3000).linePath).toContain(`${x} V 3000`.split(" V")[0]);
    expect(buildThread(box, 1440, 5000).linePath).toContain(`Q ${x} `);
  });
});
