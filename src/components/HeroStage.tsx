import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { HomepageCopy } from '../content/homepageContent';
import { withBasePath } from '../utils/assetPath';
import { HeroBackdropCanvas } from './HeroBackdropCanvas';

interface HeroStageProps {
  copy: HomepageCopy;
  isRtl: boolean;
  onEnterExperience: () => void;
}

export function HeroStage({
  copy,
  isRtl,
  onEnterExperience,
}: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const logoScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.92]);
  const logoY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 28]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero-stage"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="bg-[#F6F3E8] px-3 pb-4 pt-3 sm:px-5 sm:pb-6 sm:pt-4 md:px-8"
    >
      {/* Full-Screen Centerpiece Garage Studio Stage */}
      <div className="relative mx-auto flex h-[calc(100svh-28px)] min-h-[560px] max-h-[940px] w-full max-w-[1440px] items-center justify-center overflow-hidden rounded-[2.5rem] sm:h-[calc(100svh-40px)] sm:rounded-[3.25rem]">
        <HeroBackdropCanvas nx={pointerOffset.x} ny={pointerOffset.y} />

        {/* Centerpiece Circular Seal with Rotating Slate-Cobalt Text Frame */}
        <motion.div
          style={{
            scale: logoScale,
            y: logoY,
            transform: prefersReduced
              ? undefined
              : `translate3d(${pointerOffset.x * 14}px, ${pointerOffset.y * 14}px, 0)`,
          }}
          className="relative z-30 flex h-[285px] w-[285px] items-center justify-center rounded-full bg-[#F6F3E8] ring-[10px] ring-[#EBC85A] shadow-[0_28px_80px_rgba(75,43,30,0.28)] sm:h-[385px] sm:w-[385px] lg:h-[430px] lg:w-[430px]"
        >
          <div
            aria-hidden="true"
            dir="ltr"
            className="pointer-events-none absolute inset-1.5"
          >
            <svg
              viewBox="0 0 360 360"
              width="360"
              height="360"
              className="block h-full w-full animate-slow-orbit"
            >
              <defs>
                <path
                  id="heroSealOrbitPath"
                  d="M 180, 180 m -150, 0 a 150,150 0 1,1 300,0 a 150,150 0 1,1 -300,0"
                />
              </defs>
              <text
                fill="#3B5F9E"
                fontSize="11.5"
                fontWeight="600"
                letterSpacing={isRtl ? '0' : '2.7'}
                className="font-display"
              >
                <textPath href="#heroSealOrbitPath" startOffset="1%">
                  {copy.hero.orbitText.repeat(2)}
                </textPath>
              </text>
            </svg>
          </div>

          <div className="relative z-10 flex h-[75%] w-[75%] items-center justify-center overflow-hidden rounded-full bg-[#F4EBDC] p-3 ring-2 ring-[#3B5F9E]/25 sm:p-5">
            <img
              src={withBasePath('/assets/aistudio/__________9e973425.jpeg')}
              alt={copy.hero.logoAlt}
              referrerPolicy="no-referrer"
              className="h-[88%] w-[88%] select-none object-contain brightness-[1.08] contrast-[1.07] saturate-[1.04] mix-blend-multiply"
            />
          </div>
        </motion.div>

        {/* Quiet Bottom Scroll Cue Into Stage 2 */}
        <button
          type="button"
          data-cursor="explore"
          onClick={onEnterExperience}
          className="font-button absolute bottom-5 left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#4B2B1E] px-6 py-2.5 text-sm text-[#F6F3E8] shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#BD3A41] active:scale-95 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0DA85] sm:bottom-7"
        >
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#F0DA85]" />
          <span>{copy.hero.primaryCta}</span>
        </button>
      </div>
    </section>
  );
}
