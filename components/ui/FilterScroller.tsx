"use client";

import { useRef, type ReactNode } from 'react';

export default function FilterScroller({ children }: { children: ReactNode }) {
  const drag = useRef<{ x: number; scroll: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  return (
    <div
      className="mb-14 max-w-full overflow-x-auto no-scrollbar touch-pan-x max-md:cursor-grab max-md:active:cursor-grabbing"
      onPointerDown={(event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0 || window.innerWidth >= 768) return;
        suppressClick.current = false;
        drag.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false };
      }}
      onPointerMove={(event) => {
        const start = drag.current;
        if (!start) return;
        const distance = event.clientX - start.x;
        if (!start.moved && Math.abs(distance) > 6) {
          start.moved = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }
        if (start.moved) {
          event.preventDefault();
          event.currentTarget.scrollLeft = start.scroll - distance;
        }
      }}
      onPointerUp={() => {
        suppressClick.current = drag.current?.moved ?? false;
        drag.current = null;
      }}
      onPointerCancel={() => { drag.current = null; }}
      onPointerLeave={() => {
        if (!drag.current?.moved) drag.current = null;
      }}
      onClickCapture={(event) => {
        if (!suppressClick.current) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }}
    >
      <div className="flex w-max min-w-full items-center justify-start sm:justify-center gap-2.5 py-3 px-2">
        {children}
      </div>
    </div>
  );
}
