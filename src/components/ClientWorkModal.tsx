import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ClientLogoEntry, HomepageCopy, Language } from '../content/homepageContent';
import type { ClientWorkShowcase, ProjectGalleryItem } from '../content/sitePagesContent';
import { withBasePath } from '../utils/assetPath';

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
        src={withBasePath(item.imageSrc)}
        alt={item.imageAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015] ${imgClassName}`}
      />
    </button>
  );
}

function CalimeraWordmarkMask({ colorClass }: { colorClass: string }) {
  const maskUrl = `url("${withBasePath('/assets/calimera/wordmark-alpha.png')}")`;

  return (
    <span
      aria-hidden="true"
      style={{
        maskImage: maskUrl,
        WebkitMaskImage: maskUrl,
      }}
      className={`block aspect-[3348/626] w-[54%] max-w-[180px] [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center] [-webkit-mask-size:contain] [-webkit-mask-repeat:no-repeat] [-webkit-mask-position:center] transition-transform duration-300 ease-out group-hover:scale-[1.03] ${colorClass}`}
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

const MATT_STUDIO_PREVIEW_COPY = {
  en: {
    city: 'JEDDAH',
    heading: 'Every tattoo has a story. Let’s start with yours.',
    intro:
      'Every piece begins with a personal conversation—built on trust, comfort, and safety, especially for your first tattoo.',
    q1: 'What would you like to get?',
    sampleIdea: 'Fine-line floral stem along the inner forearm with subtle shading.',
    q2: 'Size',
    sizes: ['Small', 'Medium', 'Large'] as const,
    q3: 'Style / Color',
    styles: ['Black & Grey', 'Colored'] as const,
    q4: 'Reference Image',
    optional: 'Optional',
    attachLabel: 'Attach reference image',
    q5: 'Placement',
    samplePlacement: 'Inner left forearm',
    submitLabel: 'Send Inquiry',
    readyNote: 'Your message is ready in WhatsApp. Tap send there.',
    openWa: 'Open WhatsApp',
    waGreeting: "Hello Matt, I'd like to share a tattoo inquiry:",
    waIdeaLabel: 'Idea',
    waSizeLabel: 'Size',
    waStyleLabel: 'Style / Color',
    waPlacementLabel: 'Placement',
  },
  fil: {
    city: 'JEDDAH',
    heading: 'Bawat tattoo ay may kwento. Simulan natin sa iyo.',
    intro:
      'Bawat tattoo ay nagsisimula sa maayos at personal na usapan—nakatuon sa tiwala, ginhawa, at kaligtasan, lalo na kung una mo ito.',
    q1: 'Ano ang gusto mong ipatattoo?',
    sampleIdea: 'Fine-line floral stem sa loob ng braso na may banayad na shading.',
    q2: 'Laki',
    sizes: ['Maliit', 'Katamtaman', 'Malaki'] as const,
    q3: 'Estilo / Kulay',
    styles: ['Black & Grey', 'May Kulay'] as const,
    q4: 'Reference Image',
    optional: 'Opsyonal',
    attachLabel: 'Magdagdag ng reference image',
    q5: 'Placement',
    samplePlacement: 'Inner left forearm',
    submitLabel: 'Ipadala ang Inquiry',
    readyNote: 'Handa na ang mensahe mo sa WhatsApp. Pindutin ang send doon.',
    openWa: 'Buksan ang WhatsApp',
    waGreeting: 'Hello Matt, nais kong magpadala ng tattoo inquiry:',
    waIdeaLabel: 'Ideya',
    waSizeLabel: 'Laki',
    waStyleLabel: 'Estilo / Kulay',
    waPlacementLabel: 'Placement',
  },
} as const;

function MattStudioExhibition({
  showcase,
  onOpenLightbox,
}: {
  showcase: ClientWorkShowcase;
  onOpenLightbox: (item: ProjectGalleryItem) => void;
}) {
  const [previewLang, setPreviewLang] = useState<'en' | 'fil'>('en');
  const [sizeIdx, setSizeIdx] = useState<number>(1);
  const [styleIdx, setStyleIdx] = useState<number>(0);

  const emblemItem = showcase.galleryShowcase.items[0];
  const activeCopy = MATT_STUDIO_PREVIEW_COPY[previewLang];
  const selectedSize = activeCopy.sizes[sizeIdx];
  const selectedStyle = activeCopy.styles[styleIdx];

  const paletteColumns = [
    { id: 'slate', bgClass: 'bg-[#283E40]' },
    { id: 'ink', bgClass: 'bg-[#1A1A18]' },
    { id: 'crimson', bgClass: 'bg-[#B53D2C]' },
    { id: 'stone', bgClass: 'bg-[#E5E4DF]' },
    { id: 'canvas', bgClass: 'bg-[#F1F1EE]' },
  ];

  return (
    <div dir="ltr" className="space-y-6 sm:space-y-8 lg:space-y-10">
      {/* Primary Interactive Live Web Product Stage */}
      <div className="overflow-hidden rounded-[8px] bg-[#E5E4DF] p-4 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-[920px] overflow-hidden rounded-[10px] bg-[#F1F1EE] text-[#1A1A18] shadow-[0_24px_60px_-24px_rgba(26,26,24,0.22)] ring-1 ring-[#1A1A18]/8">
          {/* Minimal Browser Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1A18]/10 bg-[#EAEAE5] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A18]/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A18]/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A18]/15" />
              </div>
              <span className="text-[12px] tracking-[0.02em] text-[#555753]">
                MATT STUDIO · Inquiry Portal
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Working EN / FIL Switcher matching the real client portal */}
              <div
                role="group"
                aria-label="MATT STUDIO preview language"
                className="flex items-center gap-1 text-[11px] tracking-[0.06em] text-[#6E706A]"
              >
                <button
                  type="button"
                  onClick={() => setPreviewLang('en')}
                  className={`cursor-pointer px-1.5 py-0.5 transition-colors ${
                    previewLang === 'en'
                      ? 'font-semibold text-[#1A1A18] underline underline-offset-4'
                      : 'hover:text-[#1A1A18]'
                  }`}
                >
                  EN
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setPreviewLang('fil')}
                  className={`cursor-pointer px-1.5 py-0.5 transition-colors ${
                    previewLang === 'fil'
                      ? 'font-semibold text-[#1A1A18] underline underline-offset-4'
                      : 'hover:text-[#1A1A18]'
                  }`}
                >
                  FIL
                </button>
              </div>
            </div>
          </div>

          {/* Live Portal Content Recreation */}
          <div className="px-6 py-8 sm:px-12 sm:py-11">
            {/* Centered Studio Emblem & Headline */}
            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 overflow-hidden rounded-full bg-[#283E40] ring-1 ring-[#1A1A18]/12 shadow-[0_14px_30px_-14px_rgba(26,26,24,0.28)] sm:h-24 sm:w-24">
                <img
                  src={withBasePath('/assets/matt-studio/matt-studio-logo.png')}
                  alt="MATT STUDIO emblem"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="mt-4 text-[10.5px] uppercase tracking-[0.22em] text-[#6E706A]">
                MATT STUDIO · {activeCopy.city}
              </p>
              <h3 className="mt-3 max-w-md text-[clamp(1.35rem,2.6vw,1.85rem)] font-normal leading-[1.24] tracking-[-0.025em] text-[#1A1A18] [text-wrap:balance]">
                {activeCopy.heading}
              </h3>
              <p className="mt-2.5 max-w-md text-[13.5px] leading-[1.6] text-[#555753]">
                {activeCopy.intro}
              </p>
            </div>

            {/* Direct Instagram & WhatsApp Strip (Illustrative Showcase) */}
            <div className="mx-auto mt-7 flex max-w-lg items-center justify-center gap-8 border-y border-[#1A1A18]/12 py-3 select-none">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1A1A18]">
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6E706A]" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="h-4 w-px bg-[#1A1A18]/15" />
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1A1A18]">
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6E706A]" aria-hidden="true" />
              </span>
            </div>

            {/* Structured Interactive Inquiry Grid Preview */}
            <div className="mx-auto mt-7 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <p className="text-[12px] font-medium text-[#1A1A18]">{activeCopy.q1}</p>
                <div className="rounded-[6px] border border-[#1A1A18]/15 bg-[#EAEAE5]/55 px-3.5 py-2.5 text-[13px] text-[#555753]">
                  {activeCopy.sampleIdea}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[12px] font-medium text-[#1A1A18]">{activeCopy.q2}</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {activeCopy.sizes.map((size, idx) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSizeIdx(idx)}
                      className={`cursor-pointer rounded-[6px] border px-2 py-2 text-[12px] font-medium transition-colors ${
                        sizeIdx === idx
                          ? 'border-[#283E40] bg-[#283E40] text-[#F1F1EE]'
                          : 'border-[#1A1A18]/15 bg-transparent text-[#555753] hover:border-[#1A1A18]/35'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[12px] font-medium text-[#1A1A18]">{activeCopy.q3}</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {activeCopy.styles.map((styleName, idx) => (
                    <button
                      key={styleName}
                      type="button"
                      onClick={() => setStyleIdx(idx)}
                      className={`cursor-pointer rounded-[6px] border px-2.5 py-2 text-[12px] font-medium transition-colors ${
                        styleIdx === idx
                          ? 'border-[#283E40] bg-[#283E40] text-[#F1F1EE]'
                          : 'border-[#1A1A18]/15 bg-transparent text-[#555753] hover:border-[#1A1A18]/35'
                      }`}
                    >
                      {styleName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium text-[#1A1A18]">{activeCopy.q4}</span>
                  <span className="text-[11px] text-[#6E706A]">{activeCopy.optional}</span>
                </div>
                <div className="rounded-[6px] border border-dashed border-[#1A1A18]/20 px-3.5 py-2 text-[12.5px] text-[#6E706A]">
                  {activeCopy.attachLabel}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[12px] font-medium text-[#1A1A18]">{activeCopy.q5}</p>
                <div className="rounded-[6px] border border-[#1A1A18]/15 bg-[#EAEAE5]/55 px-3.5 py-2 text-[13px] text-[#555753]">
                  {activeCopy.samplePlacement}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Spread: Mobile WhatsApp Handoff View + Emblem & Palette Architecture */}
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
        {/* Left (5 cols): Mobile WhatsApp Message Handoff Preview */}
        <div className="flex items-center justify-center rounded-[8px] bg-[#E8E7E1] p-6 sm:p-8 md:col-span-5">
          <div className="w-full max-w-[270px] overflow-hidden rounded-[24px] bg-[#F1F1EE] p-5 text-[#1A1A18] shadow-[0_22px_50px_-18px_rgba(26,26,24,0.28)] ring-1 ring-[#1A1A18]/10">
            <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-[#1A1A18]/15" aria-hidden="true" />

            <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E706A]">
              WhatsApp · Handoff
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.45] text-[#1A1A18]">
              {activeCopy.readyNote}
            </p>

            {/* Live Pre-Formatted Message Payload */}
            <div className="mt-4 space-y-1.5 rounded-[8px] bg-[#E5E4DF]/75 p-3.5 text-[11.5px] leading-[1.55] text-[#323430]">
              <p className="font-medium text-[#1A1A18]">{activeCopy.waGreeting}</p>
              <p>
                <span className="text-[#6E706A]">{activeCopy.waIdeaLabel}:</span>{' '}
                {activeCopy.sampleIdea}
              </p>
              <p>
                <span className="text-[#6E706A]">{activeCopy.waSizeLabel}:</span> {selectedSize}
              </p>
              <p>
                <span className="text-[#6E706A]">{activeCopy.waStyleLabel}:</span> {selectedStyle}
              </p>
              <p>
                <span className="text-[#6E706A]">{activeCopy.waPlacementLabel}:</span>{' '}
                {activeCopy.samplePlacement}
              </p>
            </div>

            <div className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-[8px] bg-[#283E40] py-2.5 text-[12px] font-medium text-[#F1F1EE] select-none">
              <span>{activeCopy.openWa}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Right (7 cols): Studio Emblem & Unlabelled Brand Color Monoliths */}
        <div className="flex flex-col overflow-hidden rounded-[8px] bg-[#283E40] md:col-span-7">
          <div className="flex flex-1 flex-col items-center justify-center px-8 py-12">
            {emblemItem ? (
              <button
                type="button"
                data-cursor="inspect"
                onClick={() => onOpenLightbox(emblemItem)}
                aria-label={emblemItem.imageAlt}
                className="group cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1F1EE]"
              >
                <img
                  src={withBasePath(emblemItem.imageSrc)}
                  alt={emblemItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-44 w-44 rounded-full object-contain shadow-[0_24px_56px_-18px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:h-52 sm:w-52"
                />
              </button>
            ) : (
              <img
                src={withBasePath('/assets/matt-studio/matt-studio-logo.png')}
                alt="MATT STUDIO circular tattoo studio emblem"
                referrerPolicy="no-referrer"
                className="h-44 w-44 rounded-full object-contain sm:h-52 sm:w-52"
              />
            )}
          </div>

          <div className="flex h-24 w-full sm:h-28">
            {paletteColumns.map((col) => (
              <div
                key={col.id}
                className={`h-full flex-1 transition-[flex-grow] duration-300 ease-out hover:flex-[1.55] ${col.bgClass}`}
              />
            ))}
          </div>
        </div>
      </div>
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
                {activeWork.presentationMode === 'matt-studio' ? (
                  <MattStudioExhibition
                    showcase={activeWork}
                    onOpenLightbox={setLightboxItem}
                  />
                ) : activeWork.presentationMode === 'calimera-coffee' ? (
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
                      src={withBasePath(activeClient.logoSrc)}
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
                  src={withBasePath(lightboxItem.imageSrc)}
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
