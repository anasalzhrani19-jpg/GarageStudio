import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { HomepageCopy } from '../content/homepageContent';

interface PortalTransitionProps {
  copy: HomepageCopy;
}

export function PortalTransition({ copy }: PortalTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const goldRingScale = useTransform(scrollYProgress, [0.08, 0.52], [0.14, 2.55]);
  const pinkRingScale = useTransform(scrollYProgress, [0.12, 0.56], [0.1, 2.45]);
  const redRingScale = useTransform(scrollYProgress, [0.16, 0.59], [0.08, 2.4]);
  const greenRingScale = useTransform(scrollYProgress, [0.19, 0.61], [0.06, 2.35]);
  const coreSlateScale = useTransform(scrollYProgress, [0.22, 0.63], [0.04, 2.5]);
  const starburstRotate = useTransform(scrollYProgress, [0.08, 0.85], [0, 60]);

  const textOpacity = useTransform(scrollYProgress, [0.33, 0.48, 0.84, 0.96], [0, 1, 1, 0.92]);
  const textY = useTransform(scrollYProgress, [0.33, 0.52], [28, 0]);
  const ribbonX = useTransform(scrollYProgress, [0.3, 0.85], [-42, 42]);

  const stmt1Opacity = useTransform(scrollYProgress, [0.36, 0.48, 0.64], [0.38, 1, 0.58]);
  const stmt2Opacity = useTransform(scrollYProgress, [0.46, 0.58, 0.74], [0.38, 1, 0.58]);
  const stmt3Opacity = useTransform(scrollYProgress, [0.56, 0.68, 0.86], [0.38, 1, 1]);

  const sublineParagraphs = copy.portal.subline.split('\n\n').filter(Boolean);

  if (prefersReduced) {
    return (
      <section
        id="portal-stage"
        className="relative overflow-hidden bg-[#3D5A80] px-5 py-24 text-[#F6F3E8] md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-[880px] text-center">
          <span className="mb-3.5 inline-block rounded-[4px] bg-[#F0DA85] px-3.5 py-1 font-display text-[11px] font-medium text-[#4B2B1E]">
            {copy.portal.kicker}
          </span>
          <h2 className="font-display text-[clamp(1.65rem,3.3vw,2.85rem)] font-normal leading-[1.12] tracking-tight [text-wrap:balance]">
            {copy.portal.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-[660px] font-editorial text-[17.5px] leading-[1.52] text-[#F0DA85] sm:text-[20px] md:text-[22px]">
            {copy.portal.statements.join(' ')}
          </p>
          <div className="mx-auto mt-4 max-w-[600px] space-y-2.5 text-[13.5px] leading-[1.68] text-[#F6F3E8]/85 sm:text-[15px]">
            {sublineParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const statementOpacities = [stmt1Opacity, stmt2Opacity, stmt3Opacity];

  return (
    <section
      id="portal-stage"
      ref={containerRef}
      data-cursor="scroll"
      className="relative h-[180vh] bg-[#F1F1EE] md:h-[195vh]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden pt-12 pb-6">
        <motion.div
          aria-hidden="true"
          style={{ scale: goldRingScale, rotate: starburstRotate }}
          className="pointer-events-none absolute flex h-[95vmax] w-[95vmax] items-center justify-center rounded-full bg-[#F0DA85]"
        >
          <svg viewBox="0 0 200 200" className="h-full w-full opacity-35" fill="none">
            <g transform="translate(100,100)">
              {Array.from({ length: 16 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx="0"
                  cy="-76"
                  rx="6"
                  ry="20"
                  fill="#BD3A41"
                  transform={`rotate(${i * 22.5})`}
                />
              ))}
            </g>
          </svg>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ scale: pinkRingScale }}
          className="pointer-events-none absolute h-[86vmax] w-[86vmax] rounded-full bg-[#F2BFD4]"
        />

        <motion.div
          aria-hidden="true"
          style={{ scale: redRingScale }}
          className="pointer-events-none absolute h-[78vmax] w-[78vmax] rounded-full bg-[#BD3A41]"
        />

        <motion.div
          aria-hidden="true"
          style={{ scale: greenRingScale }}
          className="pointer-events-none absolute h-[72vmax] w-[72vmax] rounded-full bg-[#788652]"
        />

        <motion.div
          aria-hidden="true"
          style={{ scale: coreSlateScale }}
          className="pointer-events-none absolute h-[66vmax] w-[66vmax] rounded-full bg-[#3D5A80]"
        />

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 mx-auto max-w-[880px] px-6 text-center text-[#F6F3E8]"
        >
          <span className="mb-3.5 inline-block rounded-[4px] bg-[#F0DA85] px-3.5 py-1 font-display text-[11px] font-medium text-[#4B2B1E]">
            {copy.portal.kicker}
          </span>

          <h2 className="font-display text-[clamp(1.65rem,3.3vw,2.85rem)] font-normal leading-[1.12] tracking-tight text-[#F6F3E8] [text-wrap:balance]">
            {copy.portal.headline}
          </h2>

          {/* Kinetic Yellow Reflection */}
          <p className="mx-auto mt-4 max-w-[660px] font-editorial text-[17.5px] leading-[1.52] text-[#F0DA85] sm:text-[20px] md:text-[22px]">
            {copy.portal.statements.map((statement, idx) => (
              <motion.span
                key={statement}
                style={{ opacity: statementOpacities[idx] ?? 1 }}
              >
                {idx > 0 ? ' ' : ''}
                {statement}
              </motion.span>
            ))}
          </p>

          <div className="mx-auto mt-4 max-w-[600px] space-y-2.5 text-[13.5px] leading-[1.68] text-[#F6F3E8]/85 sm:text-[15px]">
            {sublineParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <motion.div
            aria-hidden="true"
            style={{ x: ribbonX }}
            className="mx-auto mt-6 w-full max-w-[260px]"
          >
            <svg viewBox="0 0 360 68" className="h-auto w-full" fill="none">
              <path
                d="M8 42 C 95 4, 185 58, 352 14"
                stroke="#BD3A41"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M8 52 C 95 14, 185 68, 352 24"
                stroke="#E89ABA"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M8 62 C 95 24, 185 78, 352 34"
                stroke="#7EA03C"
                strokeWidth="10"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
