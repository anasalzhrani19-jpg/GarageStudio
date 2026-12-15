import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ClientLogoEntry, HomepageCopy, Language } from '../content/homepageContent';
import type { ClientWorkShowcase, ProjectGalleryItem } from '../content/sitePagesContent';

interface ClientWorkModalProps {
  clients: ClientLogoEntry[];
  activeClient: ClientLogoEntry | null;
  clientWorks: ClientWorkShowcase[];
  copy: HomepageCopy['clientsShowcase'];
  lang: Language;
  onSelectClient: (clientId: string) => void;
  onClose: () => void;
}

function ArtworkPlate({
  item,
  aspectClass,
  onOpenLightbox,
  className = '',
  imgClassName = 'object-cover',
}: {
  item: ProjectGalleryItem;
  aspectClass: string;
  onOpenLightbox: (item: ProjectGalleryItem) => void;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <button
      type="button"
      data-cursor="inspect"
      onClick={() => onOpenLightbox(item)}
      aria-label={item.imageAlt || item.title}
      className={`group relative block w-full overflow-hidden rounded-[8px] bg-[#E8E7E1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1B] cursor-pointer ${aspectClass} ${className}`}
    >
      <img
        src={item.imageSrc}
        alt={item.imageAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015] ${imgClassName}`}
      />
    </button>
  );
}

function CalimeraWordmarkMask({ colorClass }: { colorClass: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block aspect-[3348/626] w-[54%] max-w-[180px] [mask-image:url(/assets/calimera/wordmark-alpha.png)] [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center] transition-transform duration-300 ease-out group-hover:scale-[1.03] ${colorClass}`}
    />
  );
}

function CalimeraColorArchitecture() {
  const colorColumns = [
    { id: 'porcelain', bgClass: 'bg-[#FFF5DE]' },
    { id: 'butter', bgClass: 'bg-[#F6C653]' },
    { id: 'mist', bgClass: 'bg-[#B9D9E4]' },
    { id: 'cornflower', bgClass: 'bg-[#537FBA]' },
    { id: 'plum', bgClass: 'bg-[#342635]' },
  ];

  const colorwayPanels = [
    { id: 'cream-plum', bgClass: 'bg-[#FFF5DE]', markClass: 'bg-[#342635]' },
    { id: 'plum-butter', bgClass: 'bg-[#342635]', markClass: 'bg-[#F6C653]' },
    { id: 'mist-plum', bgClass: 'bg-[#B9D9E4]', markClass: 'bg-[#342635]' },
    { id: 'cornflower-cream', bgClass: 'bg-[#537FBA]', markClass: 'bg-[#FFF5DE]' },
  ];

  return (
    <div
      aria-label="Calimera Coffee visual color system"
      className="overflow-hidden rounded-[8px] bg-[#E8E7E1]"
    >
      {/* Upper Contrast Colorway Triptych / Quartet */}
      <div className="grid grid-cols-2 sm:grid-cols-4">
        {colorwayPanels.map((panel) => (
          <div
            key={panel.id}
            className={`group flex h-28 items-center justify-center sm:h-36 lg:h-44 ${panel.bgClass}`}
          >
            <CalimeraWordmarkMask colorClass={panel.markClass} />
          </div>
        ))}
      </div>

      {/* Architectural Full-Bleed Vertical Color Monoliths (Unlabelled) */}
      <div className="flex h-52 w-full sm:h-72 lg:h-80">
        {colorColumns.map((col) => (
          <div
            key={col.id}
            className={`h-full flex-1 transition-[flex-grow] duration-300 ease-out hover:flex-[1.55] ${col.bgClass}`}
          />
        ))}
      </div>
    </div>
  );
}

function CalimeraExhibition({
  showcase,
  onOpenLightbox,
}: {
  showcase: ClientWorkShowcase;
  onOpenLightbox: (item: ProjectGalleryItem) => void;
}) {
  const [cupsPlate, wordmarkPlate, stickersPlate, carryBagPlate, pastryBoxesPlate, icedPlate] =
    showcase.galleryShowcase.items;

  return (
    <div className="space-y-6 sm:space-y-8 lg:space-y-10">
      {cupsPlate && (
        <ArtworkPlate
          item={cupsPlate}
          aspectClass="aspect-[3/2]"
          onOpenLightbox={onOpenLightbox}
        />
      )}

      {(wordmarkPlate || stickersPlate) && (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
          {wordmarkPlate && (
            <ArtworkPlate
              item={wordmarkPlate}
              aspectClass="aspect-[3/2] md:aspect-auto md:h-full"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-5"
            />
          )}
          {stickersPlate && (
            <ArtworkPlate
              item={stickersPlate}
              aspectClass="aspect-[3/2]"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-7"
            />
          )}
        </div>
      )}

      <CalimeraColorArchitecture />

      {(carryBagPlate || pastryBoxesPlate || icedPlate) && (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
          {carryBagPlate && (
            <ArtworkPlate
              item={carryBagPlate}
              aspectClass="aspect-[3/4] md:aspect-auto md:h-full"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-6"
            />
          )}

          {(pastryBoxesPlate || icedPlate) && (
            <div className="flex flex-col gap-6 md:col-span-6 lg:gap-8">
              {pastryBoxesPlate && (
                <ArtworkPlate
                  item={pastryBoxesPlate}
                  aspectClass="aspect-[3/2]"
                  onOpenLightbox={onOpenLightbox}
                />
              )}
              {icedPlate && (
                <ArtworkPlate
                  item={icedPlate}
                  aspectClass="aspect-[3/2]"
                  onOpenLightbox={onOpenLightbox}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MyPajamasExhibition({
  showcase,
  onOpenLightbox,
}: {
  showcase: ClientWorkShowcase;
  onOpenLightbox: (item: ProjectGalleryItem) => void;
}) {
  const [bagsPlate, wordmarkPlate, lockupPlate, plinthPlate, detailPlate, stackPlate, specPlate] =
    showcase.galleryShowcase.items;

  return (
    <div className="space-y-6 sm:space-y-8 lg:space-y-10">
      {bagsPlate && (
        <ArtworkPlate
          item={bagsPlate}
          aspectClass="aspect-[3/2]"
          onOpenLightbox={onOpenLightbox}
        />
      )}

      {(wordmarkPlate || lockupPlate) && (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
          {wordmarkPlate && (
            <ArtworkPlate
              item={wordmarkPlate}
              aspectClass="aspect-[3/2] md:aspect-auto md:h-full"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-5"
            />
          )}
          {lockupPlate && (
            <ArtworkPlate
              item={lockupPlate}
              aspectClass="aspect-[3/2]"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-7"
            />
          )}
        </div>
      )}

      {(plinthPlate || detailPlate) && (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
          {plinthPlate && (
            <ArtworkPlate
              item={plinthPlate}
              aspectClass="aspect-[3/2]"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-7"
            />
          )}
          {detailPlate && (
            <ArtworkPlate
              item={detailPlate}
              aspectClass="aspect-[3/2] md:aspect-auto md:h-full"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-5"
            />
          )}
        </div>
      )}

      {(stackPlate || specPlate) && (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
          {stackPlate && (
            <ArtworkPlate
              item={stackPlate}
              aspectClass="aspect-[3/2] md:aspect-auto md:h-full"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-5"
            />
          )}
          {specPlate && (
            <ArtworkPlate
              item={specPlate}
              aspectClass="aspect-[3/2]"
              onOpenLightbox={onOpenLightbox}
              className="md:col-span-7"
            />
          )}
        </div>
      )}
    </div>
  );
}

function SpatialIdentityExhibition({
  showcase,
  onOpenLightbox,
}: {
  showcase: ClientWorkShowcase;
  onOpenLightbox: (item: ProjectGalleryItem) => void;
}) {
  const [entrancePlate, signageDetailPlate, notebookPlate, mugPlate, totePlate] =
    showcase.galleryShowcase.items;

  return (
    <div className="space-y-6 sm:space-y-8 lg:space-y-10">
      {entrancePlate && (
        <ArtworkPlate
          item={entrancePlate}
          aspectClass="aspect-[3/2]"
          onOpenLightbox={onOpenLightbox}
        />
      )}

      {(signageDetailPlate || notebookPlate) && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {signageDetailPlate && (
            <ArtworkPlate
              item={signageDetailPlate}
              aspectClass="aspect-square"
              onOpenLightbox={onOpenLightbox}
            />
          )}
          {notebookPlate && (
            <ArtworkPlate
              item={notebookPlate}
              aspectClass="aspect-square"
              onOpenLightbox={onOpenLightbox}
            />
          )}
        </div>
      )}

      {(mugPlate || totePlate) && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {mugPlate && (
            <ArtworkPlate
              item={mugPlate}
              aspectClass="aspect-square"
              onOpenLightbox={onOpenLightbox}
            />
          )}
          {totePlate && (
            <ArtworkPlate
              item={totePlate}
              aspectClass="aspect-square"
              onOpenLightbox={onOpenLightbox}
            />
          )}
        </div>
      )}
    </div>
  );
}

export function ClientWorkModal({
  clients,
  activeClient,
  clientWorks,
  copy,
  lang,
  onSelectClient,
  onClose,
}: ClientWorkModalProps) {
  const prefersReduced = useReducedMotion();
  const isRtl = lang === 'ar';
  const [lightboxItem, setLightboxItem] = useState<ProjectGalleryItem | null>(null);

  const activeWork = activeClient
    ? clientWorks.find((work) => work.clientId === activeClient.id) ?? null
    : null;

  const activeIdx = activeClient
    ? clients.findIndex((c) => c.id === activeClient.id)
    : -1;

  const nextClient =
    clients.length > 1 && activeIdx >= 0
      ? clients[(activeIdx + 1) % clients.length]
      : null;

  const galleryItems = activeWork?.galleryShowcase.items ?? [];
  const lightboxIdx = lightboxItem
    ? galleryItems.findIndex((it) => it.id === lightboxItem.id)
    : -1;

  const stepClient = (delta: number) => {
    if (clients.length <= 1 || activeIdx < 0) return;
    const nextIdx = (activeIdx + delta + clients.length) % clients.length;
    setLightboxItem(null);
    onSelectClient(clients[nextIdx].id);
  };

  const stepLightbox = (delta: number) => {
    if (galleryItems.length <= 1 || lightboxIdx < 0) return;
    const nextIdx = (lightboxIdx + delta + galleryItems.length) % galleryItems.length;
    setLightboxItem(galleryItems[nextIdx]);
  };

  useEffect(() => {
    setLightboxItem(null);
  }, [activeClient?.id]);

  useEffect(() => {
    if (!activeClient) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxItem) {
          setLightboxItem(null);
        } else {
          onClose();
        }
      } else if (lightboxItem && galleryItems.length > 1) {
        if (e.key === 'ArrowRight') {
          const curIdx = Math.max(
            0,
            galleryItems.findIndex((it) => it.id === lightboxItem.id),
          );
          setLightboxItem(galleryItems[(curIdx + 1) % galleryItems.length]);
        } else if (e.key === 'ArrowLeft') {
          const curIdx = Math.max(
            0,
            galleryItems.findIndex((it) => it.id === lightboxItem.id),
          );
          setLightboxItem(
            galleryItems[(curIdx - 1 + galleryItems.length) % galleryItems.length],
          );
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeClient, lightboxItem, galleryItems, onClose]);

  return (
    <AnimatePresence>
      {activeClient && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeWork?.title ?? activeClient.name}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="font-editorial-intro fixed inset-0 z-50 overflow-y-auto bg-[#F1F1EE] text-[#1C1C1B]"
        >
          {/* Minimal Editorial Top Bar */}
          <div className="sticky top-0 z-20 bg-[#F1F1EE]/92 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-5 sm:px-10 md:px-12">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center gap-2 text-[13px] text-[#1C1C1B] transition-opacity hover:opacity-60 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1B]"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                <span>{copy.backToClientsLabel}</span>
              </button>

              <div className="flex items-center gap-4">
                {clients.length > 1 && (
                  <div className="flex items-center gap-3 text-[13px] text-[#666661]">
                    <button
                      type="button"
                      aria-label={copy.prevClientLabel}
                      onClick={() => stepClient(-1)}
                      className="flex min-h-[36px] min-w-[36px] items-center justify-center text-[#1C1C1B] transition-opacity hover:opacity-55 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={copy.nextClientLabel}
                      onClick={() => stepClient(1)}
                      className="flex min-h-[36px] min-w-[36px] items-center justify-center text-[#1C1C1B] transition-opacity hover:opacity-55 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.backToClientsLabel}
                  className="flex min-h-[36px] min-w-[36px] items-center justify-center text-[#1C1C1B] transition-opacity hover:opacity-55 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Monograph Canvas */}
          <motion.div
            key={activeClient.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="mx-auto max-w-[1280px] px-6 pb-20 pt-4 sm:px-10 sm:pt-8 md:px-12"
          >
            {activeWork ? (
              <div className="space-y-10 sm:space-y-14">
                {/* Quiet Editorial Title Lockup */}
                <header className="grid grid-cols-1 items-end gap-4 border-b border-[#1C1C1B]/10 pb-8 md:grid-cols-12 md:gap-8">
                  <div className="space-y-2 md:col-span-7">
                    <p className="text-[12px] text-[#666661]">{activeWork.categoryLabel}</p>
                    <h2
                      dir={activeWork.titleIsRtl ? 'rtl' : 'ltr'}
                      className={`font-normal text-[#1C1C1B] [text-wrap:balance] ${
                        isRtl
                          ? 'text-[clamp(1.85rem,3.6vw,3.1rem)] leading-[1.28]'
                          : 'text-[clamp(1.95rem,3.8vw,3.25rem)] leading-[1.08] tracking-[-0.028em]'
                      }`}
                    >
                      {activeWork.title}
                    </h2>
                  </div>

                  <p className="text-[14.5px] leading-[1.65] text-[#666661] md:col-span-5">
                    {activeWork.oneLiner}
                  </p>
                </header>

                {/* Art-Directed Exhibition Plates */}
                {activeWork.presentationMode === 'calimera-coffee' ? (
                  <CalimeraExhibition
                    showcase={activeWork}
                    onOpenLightbox={setLightboxItem}
                  />
                ) : activeWork.presentationMode === 'editorial-gallery' ? (
                  <MyPajamasExhibition
                    showcase={activeWork}
                    onOpenLightbox={setLightboxItem}
                  />
                ) : (
                  <SpatialIdentityExhibition
                    showcase={activeWork}
                    onOpenLightbox={setLightboxItem}
                  />
                )}

                {/* Subtle Next Client Step */}
                {nextClient && (
                  <div className="flex items-center justify-between border-t border-[#1C1C1B]/10 pt-8">
                    <span className="text-[12px] text-[#666661]">{copy.nextClientLabel}</span>
                    <button
                      type="button"
                      onClick={() => stepClient(1)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-[15px] font-normal text-[#1C1C1B] transition-opacity hover:opacity-60 cursor-pointer"
                    >
                      <span>{nextClient.name}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Minimal In-Progress State */
              <div className="mx-auto max-w-lg py-16 text-center sm:py-24">
                <div
                  style={{ backgroundColor: activeClient.bgColor }}
                  className="mx-auto mb-8 flex h-32 w-32 items-center justify-center overflow-hidden rounded-[10px] p-5"
                >
                  {activeClient.logoSrc ? (
                    <img
                      src={activeClient.logoSrc}
                      alt={activeClient.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span
                      className="text-base font-medium"
                      style={{ color: activeClient.fgColor }}
                    >
                      {activeClient.name}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-normal text-[#1C1C1B]">{activeClient.name}</h2>
                <p className="mt-2 text-sm text-[#666661]">{copy.inProgressTitle}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#666661]/85">
                  {copy.inProgressBody}
                </p>
              </div>
            )}
          </motion.div>

          {/* Distraction-Free Lightbox */}
          {lightboxItem && activeWork && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title}
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-[#141413]/94 p-4 sm:p-10"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex w-full max-w-6xl items-center justify-center"
              >
                <button
                  type="button"
                  aria-label={activeWork.galleryShowcase.closeLabel}
                  onClick={() => setLightboxItem(null)}
                  className="fixed end-5 top-5 z-10 flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full bg-[#F1F1EE]/12 text-[#F1F1EE] transition-colors hover:bg-[#F1F1EE]/25 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                {galleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={copy.prevClientLabel}
                      onClick={() => stepLightbox(-1)}
                      className="fixed start-4 top-1/2 z-10 flex min-h-[42px] min-w-[42px] -translate-y-1/2 items-center justify-center rounded-full bg-[#F1F1EE]/12 text-[#F1F1EE] transition-colors hover:bg-[#F1F1EE]/25 cursor-pointer sm:start-6"
                    >
                      <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={copy.nextClientLabel}
                      onClick={() => stepLightbox(1)}
                      className="fixed end-4 top-1/2 z-10 flex min-h-[42px] min-w-[42px] -translate-y-1/2 items-center justify-center rounded-full bg-[#F1F1EE]/12 text-[#F1F1EE] transition-colors hover:bg-[#F1F1EE]/25 cursor-pointer sm:end-6"
                    >
                      <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </>
                )}

                <img
                  src={lightboxItem.imageSrc}
                  alt={lightboxItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-[86vh] w-auto max-w-full rounded-[6px] object-contain"
                />
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
