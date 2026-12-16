import type { Language } from '../content/homepageContent';
import type { PageRoute, SitePagesCopy } from '../content/sitePagesContent';
import { withBasePath } from '../utils/assetPath';
import { HandwrittenStudioMark } from '../components/HandwrittenStudioMark';

interface EditorialIntroSectionProps {
  copy: SitePagesCopy;
  lang: Language;
  onSelectLanguage: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onScrollTop?: () => void;
}

export function EditorialIntroSection({
  copy,
  lang,
  onSelectLanguage,
  onNavigate,
  onScrollTop,
}: EditorialIntroSectionProps) {
  const { intro } = copy;
  const isRtl = lang === 'ar';

  return (
    <section
      id="overview-stage"
      aria-label="Garage Studio overview"
      className="font-editorial-intro min-h-[100dvh] bg-[#F1F1EE] text-[#1C1C1B]"
    >
      <div className="mx-auto flex min-h-[100dvh] max-w-[1340px] flex-col justify-between px-6 pb-8 pt-7 sm:px-10 sm:pt-8 md:px-12">
        {/* Top Row: Handwritten Studio Logo (Top-Start) + Minimal Nav Links & EN/AR (Top-End) */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <button
            type="button"
            onClick={onScrollTop}
            aria-label={intro.backToHomeAria}
            className="text-start text-[#141413] transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1836B2] cursor-pointer"
          >
            <HandwrittenStudioMark lang={lang} />
          </button>

          <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 pt-1 sm:gap-x-6">
            <nav
              aria-label="Editorial Navigation"
              className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5"
            >
              {intro.navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-[13px] font-normal tracking-[-0.01em] text-[#232321] transition-colors duration-150 hover:text-[#1836B2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1836B2] cursor-pointer whitespace-nowrap sm:text-[13.5px]"
                >
                  {item.label}
                </button>
              ))}
            </nav>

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
                className={`cursor-pointer px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1836B2] ${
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
                className={`cursor-pointer px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1836B2] ${
                  lang === 'ar'
                    ? 'font-medium text-[#1C1C1B] underline underline-offset-4'
                    : 'hover:text-[#1C1C1B]'
                }`}
              >
                AR
              </button>
            </div>
          </div>
        </div>

        {/* Upper-Middle Centered Editorial Paragraph */}
        <div className="mx-auto w-full max-w-[590px] py-12 sm:py-16 lg:py-20">
          <p
            className={`text-center text-[18px] text-[#1D1D1B] sm:text-[20px] md:text-[21px] ${
              isRtl
                ? 'leading-[1.72] tracking-normal'
                : 'leading-[1.35] tracking-[-0.024em]'
            }`}
          >
            {intro.statement}
          </p>
        </div>

        {/* Purely Aesthetic Artwork Strip (No Popups, Modals, or Interactive Windows) */}
        <div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 select-none">
            {/* Position 1: Artwork 1 (replaces woman holding a book) */}
            <div className="aspect-[4/4.85] w-full overflow-hidden rounded-[14px] bg-[#64A7AD]">
              <img
                src={withBasePath(intro.projectImages.col1.src)}
                alt={intro.projectImages.col1.alt}
                referrerPolicy="no-referrer"
                draggable={false}
                className="h-full w-full object-cover object-[38%_50%]"
              />
            </div>

            {/* Position 3 (Top, unchanged) & Position 2 (Bottom, exact same dimensions/position) */}
            <div className="grid aspect-[4/4.85] grid-rows-[1fr_0.96fr] gap-3.5 sm:h-full">
              <div className="flex h-full w-full items-center justify-center overflow-hidden bg-transparent px-1 py-1">
                <img
                  src={withBasePath(intro.projectImages.col2Top.src)}
                  alt={intro.projectImages.col2Top.alt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="max-h-full max-w-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#E3D3B8]">
                <img
                  src={withBasePath(intro.projectImages.col2Bottom.src)}
                  alt={intro.projectImages.col2Bottom.alt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover object-[50%_46%]"
                />
              </div>
            </div>

            {/* Position 4: Blue sushi table artwork */}
            <div className="aspect-[4/4.85] w-full overflow-hidden rounded-[14px] bg-[#69B3E7]">
              <img
                src={withBasePath(intro.projectImages.col3.src)}
                alt={intro.projectImages.col3.alt}
                referrerPolicy="no-referrer"
                draggable={false}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Position 5: Two stacked artworks — upper (> half), lower (noticeably smaller) */}
            <div className="grid aspect-[4/4.85] grid-rows-[1.68fr_1fr] gap-3.5 sm:h-full">
              <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#F5D839]">
                <img
                  src={withBasePath(intro.projectImages.col4Top.src)}
                  alt={intro.projectImages.col4Top.alt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="aspect-[584/462] h-full max-w-full justify-self-end overflow-hidden rounded-[14px] bg-[#E8B7C8]">
                <img
                  src={withBasePath(intro.projectImages.col4Bottom.src)}
                  alt={intro.projectImages.col4Bottom.alt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
