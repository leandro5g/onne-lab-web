"use client";

import { useRibbonThread } from "../use-ribbon-thread";

/** O fio que continua a fita pela página. Decorativo: some para leitores de tela. */
export function RibbonThread() {
  const { svgRef } = useRibbonThread();
  return (
    <svg ref={svgRef} className="page-thread" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="thread-drawn">
          <rect data-clip x="0" y="0" width="0" height="0" />
        </clipPath>
      </defs>
      <g clipPath="url(#thread-drawn)">
        <path data-wedge className="thread-wedge" d="" />
        <path data-line className="thread-line" d="" />
        <path data-runner className="thread-runner" d="" />
      </g>
    </svg>
  );
}
