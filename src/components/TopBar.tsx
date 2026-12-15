import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { HomepageCopy, Language } from '../content/homepageContent';
import type { PageRoute } from '../content/sitePagesContent';
import { HandwrittenStudioMark } from './HandwrittenStudioMark';

interface TopBarProps {
  copy: HomepageCopy;
  lang: Language;
  currentPage: PageRoute;
  onSelectLanguage: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
}

export function TopBar({
  copy,
  lang,
  currentPage,
  onSelectLanguage,
  onNavigate,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: Exclude<PageRoute, 'home'>;
    label: string;
  }[] = [
    { id: 'intro', label: copy.nav.intro },
    { id: 'contact', label: copy.nav.contact },
  ];

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="font-editorial-intro sticky top-0 z-40 w-full border-b border-[#1C1C1B]/8 bg-[#F1F1EE]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-6 px-6 py-4 sm:px-10 md:px-12">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label={copy.brandName}
            className="shrink-0 text-start text-[#141413] transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1B] cursor-pointer"
          >
            <HandwrittenStudioMark lang={lang} />
          </button>

          <div className="flex items-center gap-6">
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-6"
            >
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(item.id)}
                    className={`min-h-[36px] text-[13.5px] leading-none transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1B] cursor-pointer ${
                      isActive
                        ? 'font-medium text-[#1C1C1B] underline decoration-[#1C1C1B]/75 underline-offset-[6px]'
                        : 'font-normal text-[#595954] hover:text-[#1C1C1B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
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
                className={`min-h-[34px] cursor-pointer px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1B] ${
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
                className={`min-h-[34px] cursor-pointer px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1B] ${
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
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? copy.navMenuClose : copy.navMenuOpen}
              className="flex md:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#1C1C1B]/12 text-[#1C1C1B] hover:bg-[#EAEAE5] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="font-editorial-intro fixed inset-0 z-50 flex flex-col justify-between bg-[#F1F1EE] px-6 py-8 text-[#1C1C1B] md:hidden"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              aria-label={copy.brandName}
              className="text-[#141413] cursor-pointer"
            >
              <HandwrittenStudioMark lang={lang} />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={copy.navMenuClose}
              className="flex min-h-[42px] min-w-[42px] items-center justify-center rounded-md border border-[#1C1C1B]/15 text-[#1C1C1B] hover:bg-[#EAEAE5] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[#1C1C1B]/10 border-y border-[#1C1C1B]/10">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[60px] items-center justify-between py-4 text-start text-xl transition-opacity hover:opacity-65 cursor-pointer ${
                    isActive ? 'font-medium text-[#1C1C1B]' : 'font-normal text-[#595954]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span aria-hidden="true" className="text-xs text-[#666661]">
                      —
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center justify-between gap-4 pt-4 text-xs text-[#666661]">
            <div dir="ltr" className="flex items-center gap-1.5">
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => {
                  onSelectLanguage('en');
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[36px] px-1.5 cursor-pointer ${
                  lang === 'en' ? 'font-medium text-[#1C1C1B] underline underline-offset-4' : ''
                }`}
              >
                EN
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                aria-pressed={lang === 'ar'}
                onClick={() => {
                  onSelectLanguage('ar');
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[36px] px-1.5 cursor-pointer ${
                  lang === 'ar' ? 'font-medium text-[#1C1C1B] underline underline-offset-4' : ''
                }`}
              >
                AR
              </button>
            </div>
            <span>{copy.footer.prototypeBadge}</span>
          </div>
        </div>
      )}
    </>
  );
}
