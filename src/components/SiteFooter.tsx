import { Instagram } from 'lucide-react';
import type { HomepageCopy, Language } from '../content/homepageContent';
import { HandwrittenStudioMark } from './HandwrittenStudioMark';

interface SiteFooterProps {
  copy: HomepageCopy;
  lang: Language;
  onSelectLanguage: (lang: Language) => void;
}

export function SiteFooter({ copy, lang, onSelectLanguage }: SiteFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="font-editorial-intro border-t border-[#1C1C1B]/10 bg-[#F1F1EE] px-6 py-8 text-[#1C1C1B] sm:px-10 md:px-12">
      <div className="mx-auto flex max-w-[1340px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#666661]">
          <div
            className="flex items-center gap-2 text-[#1C1C1B]"
            aria-label={copy.footer.copyright}
          >
            <span className="text-sm">©</span>
            <HandwrittenStudioMark lang={lang} className="h-auto w-[66px]" />
          </div>
          <span aria-hidden="true">·</span>
          <span>{copy.footer.prototypeBadge}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#232321]">
          <a
            href="https://www.instagram.com/grg.studio.co?knvt=d3lvYmI3YWI5MGM0&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Garage Studio on Instagram (@grg.studio.co)"
            dir="ltr"
            className="inline-flex min-h-[36px] items-center gap-1.5 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1B] whitespace-nowrap"
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            <span>@grg.studio.co</span>
          </a>

          <div
            role="group"
            aria-label="Language switcher"
            dir="ltr"
            className="flex items-center gap-1 text-[12px] tracking-[0.02em] text-[#666661]"
          >
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => onSelectLanguage('en')}
              className={`min-h-[32px] cursor-pointer px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1B] ${
                lang === 'en'
                  ? 'font-medium text-[#1C1C1B] underline underline-offset-4'
                  : 'hover:text-[#1C1C1B]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              aria-pressed={lang === 'ar'}
              onClick={() => onSelectLanguage('ar')}
              className={`min-h-[32px] cursor-pointer px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1B] ${
                lang === 'ar'
                  ? 'font-medium text-[#1C1C1B] underline underline-offset-4'
                  : 'hover:text-[#1C1C1B]'
              }`}
            >
              AR
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1B] whitespace-nowrap"
          >
            <span>{copy.footer.backToTop}</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
