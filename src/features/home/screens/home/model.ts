/**
 * Geometria do fio: a fita da primeira tela continua pela página.
 * Funções puras, sem DOM, para poder testar.
 */

/** Inclinação da fita (30°), a mesma do símbolo da logo. */
export const RIBBON_SLANT = Math.tan(Math.PI / 6);

/** Largura mínima da janela para o fio contínuo. Abaixo disso cada seção mostra o seu pedaço. */
export const THREAD_MIN_WIDTH = 1100;

/** Fração da altura da janela até onde a rolagem já "desenhou" o fio. */
export const DRAW_RATIO = 0.72;

export interface RibbonBox {
  /** Altura da primeira tela. */
  screenHeight: number;
  /** Posição e tamanho da fita antes da inclinação (offsetLeft/Top/Width/Height). */
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ThreadGeometry {
  /** Cunha: a fita afinando logo abaixo da primeira tela. */
  wedgePath: string;
  /** Linha que desce até a barra do contato. */
  linePath: string;
}

/** Ponto onde a fita encosta na base da primeira tela e onde ela termina de afinar. */
function ribbonFoot(box: RibbonBox, viewportWidth: number) {
  const t = RIBBON_SLANT;
  const H = box.screenHeight;
  const dy = H - (box.top + box.height / 2);
  const xl = box.left - t * dy;
  const xr = box.left + box.width - t * dy;
  const taper = Math.min(300, viewportWidth * 0.2);
  return { H, xl, xr, taper, y1: H + taper, c1: xl - t * taper + 2 };
}

const LINE_INSET = 70;

/**
 * Coordenada x da descida vertical. Não depende do fim da linha: o layout usa este valor
 * (--line-x) antes de se medir onde a barra do contato ficou.
 */
export function threadLineX(box: RibbonBox, viewportWidth: number): number {
  return Math.round(ribbonFoot(box, viewportWidth).c1 - LINE_INSET);
}

/**
 * Como a fita vira linha: a borda de fora segue reta; a de dentro curva até encontrá-la.
 * Depois o fio faz a curva e desce reto até endY.
 */
export function buildThread(box: RibbonBox, viewportWidth: number, endY: number): ThreadGeometry {
  const t = RIBBON_SLANT;
  const { H, xl, xr, taper, y1, c1 } = ribbonFoot(box, viewportWidth);
  const lineX = threadLineX(box, viewportWidth);
  const k = taper * 0.5;
  const wedgePath = `M ${xl} ${H - 1} L ${xr} ${H - 1} Q ${xr - t * k} ${H + k} ${c1 + 2} ${y1 + 1} L ${c1 - 2} ${y1 + 1} Z`;
  const linePath = `M ${c1} ${y1} Q ${lineX} ${y1 + LINE_INSET / t} ${lineX} ${y1 + (2 * LINE_INSET) / t} V ${endY}`;
  return { wedgePath, linePath };
}


/** Até que y (no documento) o fio está desenhado. Com movimento reduzido, tudo aparece de uma vez. */
export function drawnUntil(scrollY: number, viewportHeight: number, reducedMotion: boolean): number {
  return reducedMotion ? Number.POSITIVE_INFINITY : scrollY + viewportHeight * DRAW_RATIO;
}

/** Quais paradas o fio já alcançou. */
export function litSteps(stepYs: readonly number[], drawnY: number): boolean[] {
  return stepYs.map((y) => y <= drawnY);
}
