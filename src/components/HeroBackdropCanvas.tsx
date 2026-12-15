import { useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'motion/react';

interface HeroBackdropCanvasProps {
  nx: number;
  ny: number;
}

export function HeroBackdropCanvas({ nx, ny }: HeroBackdropCanvasProps) {
  const prefersReduced = useReducedMotion();

  const springConfig = { stiffness: 110, damping: 18, mass: 0.6 };
  const deepX = useSpring(prefersReduced ? 0 : nx * -24, springConfig);
  const deepY = useSpring(prefersReduced ? 0 : ny * -20, springConfig);
  const midX = useSpring(prefersReduced ? 0 : nx * 22, springConfig);
  const midY = useSpring(prefersReduced ? 0 : ny * 18, springConfig);
  const frontX = useSpring(prefersReduced ? 0 : nx * 36, springConfig);
  const frontY = useSpring(prefersReduced ? 0 : ny * 28, springConfig);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem] sm:rounded-[3.25rem]">
      {/* Warm Linen Neutral Base */}
      <div className="absolute inset-0 bg-[#EFE9DA]" />

      {/* Organic Painterly Cobalt-Denim Wave Zone */}
      <motion.div
        style={{ x: deepX, y: deepY }}
        className="absolute -top-24 -start-16 h-[70%] w-[72%] -rotate-12 rounded-[5.5rem] bg-[#3B5F9E] sm:w-[64%]"
      />

      {/* Sweeping Espresso & Cappuccino Checkerboard Field */}
      <motion.div
        style={{ x: deepX, y: deepY }}
        className="absolute -bottom-16 -end-12 h-[60%] w-[76%] -rotate-6 overflow-hidden rounded-[4.5rem] bg-checkerboard opacity-95 shadow-inner sm:w-[68%]"
      />

      {/* Tilted Checkerboard Accent Island */}
      <motion.div
        style={{ x: midX, y: midY }}
        className="hidden sm:block absolute -top-12 end-[12%] h-40 w-64 rotate-12 overflow-hidden rounded-[2.75rem] bg-checkerboard opacity-90 shadow-lg md:h-48 md:w-80"
      />

      {/* Tricolor Sweeping Ribbon (Bistro Crimson, Blush Rose, Olive Botanical) */}
      <motion.svg
        style={{ x: deepX, y: deepY }}
        aria-hidden="true"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-[47%] -start-[4%] h-[190px] w-[108%] opacity-95 sm:h-[230px]"
        fill="none"
      >
        <path
          d="M0 120 C 320 40, 820 220, 1440 76"
          stroke="#BD3A41"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M0 144 C 320 64, 820 244, 1440 100"
          stroke="#E89ABA"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M0 168 C 320 88, 820 268, 1440 124"
          stroke="#7EA03C"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Radiating Sunlit Butter & Bistro Crimson Sunburst Orb */}
      <motion.div
        style={{ x: frontX, y: frontY }}
        className="absolute end-5 top-6 sm:end-12 sm:top-10"
      >
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#F0DA85] shadow-lg sm:h-32 sm:w-32 animate-slow-orbit">
          <svg viewBox="0 0 100 100" className="h-[88%] w-[88%]" fill="none">
            <g transform="translate(50,50)">
              {Array.from({ length: 12 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx="0"
                  cy="-35"
                  rx="4"
                  ry="12"
                  fill="#BD3A41"
                  transform={`rotate(${i * 30})`}
                />
              ))}
              <circle r="13" fill="#BD3A41" />
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Graphic Pop Arch */}
      <motion.button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        style={{ x: midX, y: midY }}
        whileHover={prefersReduced ? undefined : { scale: 1.07, rotate: -6 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
        className="pointer-events-auto absolute start-5 top-5 z-20 flex h-20 w-32 -rotate-10 items-center justify-center rounded-full bg-[#788652] shadow-xl cursor-pointer sm:start-12 sm:top-10 sm:h-28 sm:w-44"
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="h-6 w-6 rounded-full bg-[#F0DA85] sm:h-9 sm:w-9" />
          <span className="h-6 w-6 rounded-full bg-[#A8CFE0] sm:h-9 sm:w-9" />
          <span className="h-4 w-4 rounded-full bg-[#F6F3E8] sm:h-5 sm:w-5" />
        </div>
      </motion.button>

      {/* Geometric Stamp */}
      <motion.button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        style={{ x: frontX, y: frontY }}
        whileHover={prefersReduced ? undefined : { scale: 1.08, rotate: -4 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
        className="pointer-events-auto absolute bottom-6 end-5 z-20 flex h-24 w-24 -rotate-12 items-center justify-center rounded-[2rem] bg-[#F0DA85] shadow-xl cursor-pointer sm:bottom-10 sm:end-12 sm:h-32 sm:w-32 sm:rounded-[2.4rem]"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8298B0] sm:h-20 sm:w-20">
          <div className="h-6 w-6 rounded-full bg-[#788652] sm:h-9 sm:w-9" />
        </div>
      </motion.button>

      {/* Spinning Espresso Vinyl Studio Record with Moving Tonearm */}
      <TurntableRecord
        midX={midX}
        midY={midY}
        prefersReduced={Boolean(prefersReduced)}
      />

      {/* Floating Color Capsules */}
      <motion.div
        style={{ x: frontX, y: frontY }}
        className="animate-gentle-float absolute start-[46%] top-6 h-8 w-20 rounded-full bg-[#A8CFE0] shadow-md sm:h-10 sm:w-28"
      />
      <motion.div
        style={{ x: midX, y: midY }}
        className="animate-gentle-float-alt absolute bottom-10 start-[30%] h-10 w-10 rounded-full bg-[#BD3A41] shadow-md sm:h-12 sm:w-12"
      />
      <motion.div
        style={{ x: frontX, y: frontY }}
        className="animate-gentle-float absolute end-6 top-[43%] hidden h-12 w-12 rounded-full bg-[#F0DA85] shadow-md sm:block sm:end-10 sm:h-14 sm:w-14"
      />
    </div>
  );
}

function TurntableRecord({
  midX,
  midY,
  prefersReduced,
}: {
  midX: ReturnType<typeof useSpring>;
  midY: ReturnType<typeof useSpring>;
  prefersReduced: boolean;
}) {
  const [tonearmParked, setTonearmParked] = useState(false);

  return (
    <motion.button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onClick={() => setTonearmParked((prev) => !prev)}
      style={{ x: midX, y: midY }}
      whileHover={prefersReduced ? undefined : { scale: 1.06 }}
      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
      className="pointer-events-auto absolute bottom-6 start-5 z-20 h-24 w-24 cursor-pointer overflow-visible sm:bottom-10 sm:start-12 sm:h-32 sm:w-32"
    >
      {/* Spinning Vinyl Disc */}
      <div
        className={`relative flex h-full w-full items-center justify-center rounded-full bg-[#4B2B1E] shadow-2xl ${
          !tonearmParked && !prefersReduced ? 'animate-spin-vinyl' : ''
        }`}
      >
        {/* Specular Vinyl Grooves & Highlight Arc */}
        <svg viewBox="0 0 128 128" className="absolute inset-0 h-full w-full" fill="none">
          <circle cx="64" cy="64" r="57" stroke="#F6F3E8" strokeOpacity="0.14" strokeWidth="1" />
          <circle cx="64" cy="64" r="49" stroke="#F6F3E8" strokeOpacity="0.18" strokeWidth="1.2" />
          <circle cx="64" cy="64" r="41" stroke="#F6F3E8" strokeOpacity="0.12" strokeWidth="1" />
          <path
            d="M 24 44 A 45 45 0 0 1 68 19"
            stroke="#F6F3E8"
            strokeOpacity="0.22"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 88 103 A 45 45 0 0 1 56 109"
            stroke="#F6F3E8"
            strokeOpacity="0.16"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        {/* Blush Center Label & Rotating Track Dot */}
        <div className="relative flex h-[41%] w-[41%] items-center justify-center rounded-full bg-[#F2BFD4] ring-1 ring-[#F6F3E8]/30">
          <span className="absolute top-1.5 h-1.5 w-1.5 rounded-full bg-[#BD3A41]" />
          <div className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#F0DA85]">
            <div className="h-1.5 w-1.5 rounded-full bg-[#4B2B1E]" />
          </div>
        </div>
      </div>

      {/* Articulated Animated Tonearm Assembly */}
      <svg
        viewBox="0 0 152 152"
        className="pointer-events-none absolute -top-4 -end-4 h-[119%] w-[119%] overflow-visible rtl:-scale-x-100"
        fill="none"
      >
        {/* Tonearm Pivot Base (Polished Metal Slate) */}
        <g>
          <circle cx="126" cy="24" r="12.5" fill="#8298B0" stroke="#4B2B1E" strokeWidth="2.2" />
          <circle cx="126" cy="24" r="7" fill="#F6F3E8" />
        </g>

        {/* Moving Tonearm + Counterweight + Crimson Headshell */}
        <motion.g
          style={{ transformOrigin: '126px 24px' }}
          animate={
            prefersReduced
              ? { rotate: tonearmParked ? -14 : 0 }
              : tonearmParked
                ? { rotate: -18 }
                : { rotate: [0, 3.8, 1.4, 4.4, 0] }
          }
          transition={
            tonearmParked || prefersReduced
              ? { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
              : { duration: 5.4, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          {/* Rear Counterweight */}
          <line
            x1="126"
            y1="24"
            x2="134"
            y2="13"
            stroke="#4B2B1E"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect
            x="128"
            y="8"
            width="12"
            height="8"
            rx="2.5"
            transform="rotate(-54 134 12)"
            fill="#F0DA85"
            stroke="#4B2B1E"
            strokeWidth="1.8"
          />

          {/* Slender S-Curved Arm */}
          <path
            d="M 126 24 L 122 52 C 120 66, 110 74, 102 88"
            stroke="#4B2B1E"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M 126 24 L 122 52 C 120 66, 110 74, 102 88"
            stroke="#F6F3E8"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Pivot Screw Cap */}
          <circle cx="126" cy="24" r="3.4" fill="#F0DA85" stroke="#4B2B1E" strokeWidth="1.5" />

          {/* Bistro Crimson Headshell & Stylus Tip */}
          <g transform="translate(102, 88) rotate(26)">
            <rect
              x="-5"
              y="-3"
              width="10"
              height="15"
              rx="2.5"
              fill="#BD3A41"
              stroke="#4B2B1E"
              strokeWidth="1.8"
            />
            <line
              x1="5"
              y1="2"
              x2="9"
              y2="0"
              stroke="#F0DA85"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="0" cy="12" r="2" fill="#F6F3E8" />
          </g>
        </motion.g>
      </svg>
    </motion.button>
  );
}
