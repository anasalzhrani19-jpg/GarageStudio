import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Language } from '../content/homepageContent';
import { withBasePath } from '../utils/assetPath';
import { HandwrittenStudioMark } from './HandwrittenStudioMark';

interface StudioIntroCurtainProps {
  lang: Language;
  brandName: string;
  tagline: string;
}

export function StudioIntroCurtain({ lang, brandName, tagline }: StudioIntroCurtainProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-[#3D5A80] px-6 text-center text-[#F6F3E8] cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-[#F4EBDC] p-3 ring-[6px] ring-[#EBC85A] shadow-2xl sm:h-44 sm:w-44"
          >
            <img
              src={withBasePath('/assets/aistudio/__________9e973425.jpeg')}
              alt={brandName}
              referrerPolicy="no-referrer"
              className="h-[88%] w-[88%] object-contain brightness-[1.08] contrast-[1.07] saturate-[1.04] mix-blend-multiply"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="text-[#F6F3E8]" aria-label={brandName}>
              <HandwrittenStudioMark lang={lang} className="h-auto w-[104px] sm:w-[116px]" />
            </div>
            <p className="text-xs font-medium tracking-wide text-[#F0DA85]">
              {tagline}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
