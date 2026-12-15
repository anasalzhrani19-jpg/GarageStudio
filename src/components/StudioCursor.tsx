import { useEffect, useRef, useState } from 'react';

interface StudioCursorProps {
  labels: {
    explore: string;
    inspect: string;
    scroll: string;
    switch: string;
  };
  isRtl: boolean;
}

export function StudioCursor({ labels, isRtl }: StudioCursorProps) {
  const mainRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'explore' | 'inspect' | 'scroll' | 'switch'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let trailX = -100;
    let trailY = -100;
    let frameId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      const mode = cursorZone?.dataset.cursor as 'explore' | 'inspect' | 'scroll' | 'switch' | undefined;
      setCursorMode(mode || 'default');
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.24;
      currentY += (mouseY - currentY) * 0.24;
      trailX += (mouseX - trailX) * 0.11;
      trailY += (mouseY - trailY) * 0.11;

      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
      }

      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  if (!enabled) return null;

  const modeLabel =
    cursorMode === 'explore'
      ? labels.explore
      : cursorMode === 'inspect'
        ? labels.inspect
        : cursorMode === 'scroll'
          ? labels.scroll
          : cursorMode === 'switch'
            ? labels.switch
            : null;

  const bgByMode =
    cursorMode === 'inspect' || cursorMode === 'explore' || cursorMode === 'switch' || cursorMode === 'scroll'
      ? 'bg-[#1C1C1B] text-[#F1F1EE]'
      : 'bg-[#1C1C1B]';

  return (
    <>
      <div
        ref={trailRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-50 -ml-2 -mt-2 h-4 w-4 rounded-full border border-[#1C1C1B]/25 bg-[#F1F1EE]/50 transition-opacity duration-200 ${
          visible && !modeLabel ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={mainRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-50 transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {modeLabel ? (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-md px-3 py-1 text-[11.5px] font-medium tracking-tight shadow-sm transition-transform duration-150 whitespace-nowrap ${bgByMode} ${
              isRtl ? 'font-body' : 'font-editorial-intro'
            }`}
          >
            {modeLabel}
          </div>
        ) : (
          <div className="-ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-[#1C1C1B] ring-2 ring-[#F1F1EE]" />
        )}
      </div>
    </>
  );
}
