/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { HOMEPAGE_CONTENT, type Language } from './content/homepageContent';
import { SITE_PAGES_CONTENT, type PageRoute } from './content/sitePagesContent';
import { TopBar } from './components/TopBar';
import { HeroStage } from './components/HeroStage';
import { PortalTransition } from './components/PortalTransition';
import { HorizontalSpectrum } from './components/HorizontalSpectrum';
import { SiteFooter } from './components/SiteFooter';
import { StudioCursor } from './components/StudioCursor';
import { StudioIntroCurtain } from './components/StudioIntroCurtain';
import { EditorialIntroSection } from './pages/EditorialIntroPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageRoute[] = ['home', 'intro', 'contact'];

function parseRouteFromHash(): PageRoute {
  const clean = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageRoute;
  return VALID_PAGES.includes(clean) ? clean : 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    const parsed = parseRouteFromHash();
    return parsed === 'intro' ? 'home' : parsed;
  });
  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | null>(() =>
    parseRouteFromHash() === 'intro' ? 'overview-stage' : null,
  );

  const isRtl = lang === 'ar';
  const copy = HOMEPAGE_CONTENT[lang];
  const pagesCopy = SITE_PAGES_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    if (currentPage === 'home' && pendingScrollTarget) {
      const targetId = pendingScrollTarget;
      const timer = window.setTimeout(() => {
        scrollToSection(targetId);
        setPendingScrollTarget(null);
      }, 260);
      return () => window.clearTimeout(timer);
    }
  }, [currentPage, pendingScrollTarget, scrollToSection]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash();
      if (next === 'intro') {
        setCurrentPage('home');
        setPendingScrollTarget('overview-stage');
      } else {
        setCurrentPage(next);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (page: PageRoute) => {
      if (page === 'intro') {
        if (window.location.hash !== '#/intro') {
          window.location.hash = '#/intro';
        }
        if (currentPage === 'home') {
          scrollToSection('overview-stage');
        } else {
          setCurrentPage('home');
          setPendingScrollTarget('overview-stage');
        }
        return;
      }

      const targetHash = page === 'home' ? '#/' : `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [currentPage, scrollToSection],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="flex min-h-screen flex-col bg-[#F1F1EE] font-editorial-intro text-[#1C1C1B] selection:bg-[#1C1C1B] selection:text-[#F1F1EE]"
      >
        <StudioIntroCurtain lang={lang} brandName={copy.brandName} tagline={copy.introTagline} />
        <StudioCursor labels={copy.cursor} isRtl={isRtl} />

        {currentPage !== 'home' && (
          <TopBar
            copy={copy}
            lang={lang}
            currentPage={currentPage}
            onSelectLanguage={setLang}
            onNavigate={navigate}
          />
        )}

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.main
              key={`${currentPage}-${lang}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {currentPage === 'home' && (
                <>
                  <HeroStage
                    copy={copy}
                    isRtl={isRtl}
                    onEnterExperience={() => scrollToSection('overview-stage')}
                  />

                  <EditorialIntroSection
                    copy={pagesCopy}
                    lang={lang}
                    onSelectLanguage={setLang}
                    onNavigate={navigate}
                    onScrollTop={() => scrollToSection('hero-stage')}
                  />

                  <PortalTransition copy={copy} />

                  <HorizontalSpectrum
                    copy={copy}
                    clientWorks={pagesCopy.clientWorks}
                    lang={lang}
                    isRtl={isRtl}
                  />
                </>
              )}

              {currentPage === 'contact' && (
                <ContactPage
                  copy={pagesCopy}
                  lang={lang}
                  onBackHome={() => navigate('intro')}
                />
              )}
            </motion.main>
          </AnimatePresence>
        </div>

        <SiteFooter copy={copy} lang={lang} onSelectLanguage={setLang} />
      </div>
    </MotionConfig>
  );
}
