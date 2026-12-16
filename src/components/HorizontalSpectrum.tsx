import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { ClientLogoEntry, HomepageCopy, Language } from '../content/homepageContent';
import type { ClientWorkShowcase } from '../content/sitePagesContent';
import { withBasePath } from '../utils/assetPath';
import { HandwrittenClientsMark } from './HandwrittenStudioMark';
import { ClientWorkModal } from './ClientWorkModal';

interface HorizontalSpectrumProps {
  copy: HomepageCopy;
  clientWorks: ClientWorkShowcase[];
  lang: Language;
  isRtl: boolean;
}

const MOUNT_DIMENSIONS: Record<ClientLogoEntry['shape'], string> = {
  portrait: 'w-[174px] h-[212px] sm:w-[190px] sm:h-[232px]',
  landscape: 'w-[208px] h-[168px] sm:w-[226px] sm:h-[182px]',
  square: 'w-[184px] h-[184px] sm:w-[200px] sm:h-[200px]',
  tall: 'w-[168px] h-[220px] sm:w-[182px] sm:h-[238px]',
};

function ClientEmblem({ client }: { client: ClientLogoEntry }) {
  if (client.logoSrc) {
    if (client.logoTreatment === 'isolated-circle') {
      return (
        <div className="h-24 w-24 overflow-hidden rounded-full sm:h-[104px] sm:w-[104px]">
          <img
            src={withBasePath(client.logoSrc)}
            alt={client.name}
            referrerPolicy="no-referrer"
            draggable={false}
            className="h-full w-full scale-[1.54] object-cover object-center brightness-[1.12] contrast-[1.22] mix-blend-multiply"
          />
        </div>
      );
    }

    return (
      <img
        src={withBasePath(client.logoSrc)}
        alt={client.name}
        referrerPolicy="no-referrer"
        draggable={false}
        className="max-h-[68%] max-w-[76%] object-contain"
      />
    );
  }

  return (
    <div className="flex flex-col items-center justify-center px-4 text-center">
      <span
        className="font-display text-base tracking-[-0.02em] sm:text-lg"
        style={{ color: client.fgColor }}
      >
        {client.name}
      </span>
    </div>
  );
}

function ClientSwatchMount({
  client,
  isRtl,
  openAriaPrefix,
  onSelect,
}: {
  client: ClientLogoEntry;
  isRtl: boolean;
  openAriaPrefix: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      data-cursor="inspect"
      aria-label={`${openAriaPrefix} ${client.name}`}
      onClick={onSelect}
      style={{ backgroundColor: client.bgColor, color: client.fgColor }}
      className={`group relative flex shrink-0 snap-center cursor-pointer flex-col justify-between overflow-hidden rounded-[6px] p-3.5 text-start transition-transform duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B2B1E] sm:p-4 ${MOUNT_DIMENSIONS[client.shape]}`}
    >
      {client.stripeAccent && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-2"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #BD3A41 0 9px, #F6F3E8 9px 18px)',
          }}
        />
      )}

      {/* Minimal Corner Accent Chip */}
      <div
        dir="ltr"
        className={`flex w-full items-center justify-end ${
          client.stripeAccent ? 'pt-1.5' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="h-2 w-4 rounded-[1px]"
          style={{ backgroundColor: client.accentColor }}
        />
      </div>

      {/* Central Logo Stage */}
      <div className="flex w-full flex-1 items-center justify-center py-2.5">
        <ClientEmblem client={client} />
      </div>

      {/* Subtle Bottom Label & Swatch Accent */}
      <div className="w-full space-y-2 pt-1.5">
        <div
          aria-hidden="true"
          className="h-[1px] w-full opacity-20"
          style={{ backgroundColor: client.fgColor }}
        />
        <div className="flex items-center justify-between text-[10.5px] opacity-80">
          <span className={isRtl ? 'font-body' : 'font-display'}>{client.name}</span>
          <span
            aria-hidden="true"
            className="h-[1px] w-5 opacity-50 transition-all duration-200 group-hover:w-7 group-hover:opacity-90"
            style={{ backgroundColor: client.fgColor }}
          />
        </div>
      </div>
    </button>
  );
}

function SelectedProjectsPrompt({ label }: { label: string }) {
  return (
    <div className="font-editorial-intro flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.06em] text-[#454542]">
      <span aria-hidden="true" className="inline-block leading-none rtl:-scale-x-100">
        ↳
      </span>
      <span>{label}</span>
    </div>
  );
}

export function HorizontalSpectrum({
  copy,
  clientWorks,
  lang,
  isRtl,
}: HorizontalSpectrumProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [maxTravelPx, setMaxTravelPx] = useState(120);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  const clients = copy.clientsShowcase;
  const activeClient = selectedClientId
    ? clients.items.find((c) => c.id === selectedClientId) ?? null
    : null;

  useEffect(() => {
    const updateBounds = () => {
      const viewportEl = viewportRef.current;
      const contentEl = contentRef.current;
      if (!viewportEl || !contentEl) return;

      const overflow = Math.max(0, contentEl.scrollWidth - viewportEl.clientWidth);
      setMaxTravelPx(overflow);
    };

    updateBounds();

    const observer = new ResizeObserver(updateBounds);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (contentRef.current) observer.observe(contentRef.current);

    window.addEventListener('resize', updateBounds);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateBounds);
    };
  }, [clients.items.length, isRtl]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const horizontalX = useTransform(
    scrollYProgress,
    [0.06, 0.88],
    isRtl ? [0, maxTravelPx] : [0, -maxTravelPx],
  );

  const hasOverflow = maxTravelPx > 24;

  return (
    <section
      id="clients-stage"
      aria-label={clients.headline}
      className="relative overflow-x-clip bg-[#F6F3E8] text-[#4B2B1E]"
    >
      {/* Bistro Cream & Crimson Architectural Edge Accent */}
      <div
        aria-hidden="true"
        className="h-2.5 w-full"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #BD3A41 0 12px, #F6F3E8 12px 24px)',
        }}
      />

      {!prefersReduced ? (
        <div
          ref={trackRef}
          className={`hidden md:block ${hasOverflow ? 'md:h-[160vh]' : 'md:py-20'}`}
        >
          <div
            className={`${
              hasOverflow
                ? 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-12'
                : 'flex flex-col justify-center py-6'
            }`}
          >
            <div className="mx-auto mb-6 w-full max-w-[1440px] space-y-5 px-10 md:px-14">
              <h2 className="text-[#4B2B1E]">
                <span className="sr-only">{clients.headline}</span>
                <HandwrittenClientsMark
                  lang={isRtl ? 'ar' : 'en'}
                  className="h-16 w-auto sm:h-20 md:h-[88px]"
                />
              </h2>
              <SelectedProjectsPrompt label={clients.selectedLabel} />
            </div>

            <div ref={viewportRef} className="w-full overflow-hidden py-4">
              <motion.div
                ref={contentRef}
                style={{ x: hasOverflow ? horizontalX : 0 }}
                className={`flex w-max items-end gap-5 px-10 md:gap-6 md:px-14 lg:gap-7 lg:px-20 ${
                  !hasOverflow ? 'mx-auto' : ''
                }`}
              >
                {clients.items.map((client) => (
                  <ClientSwatchMount
                    key={client.id}
                    client={client}
                    isRtl={isRtl}
                    openAriaPrefix={clients.openClientAria}
                    onSelect={() => setSelectedClientId(client.id)}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:block mx-auto max-w-[1440px] px-10 py-20">
          <div className="mb-8 space-y-5">
            <h2 className="text-[#4B2B1E]">
              <span className="sr-only">{clients.headline}</span>
              <HandwrittenClientsMark
                lang={isRtl ? 'ar' : 'en'}
                className="h-16 w-auto sm:h-20 md:h-[88px]"
              />
            </h2>
            <SelectedProjectsPrompt label={clients.selectedLabel} />
          </div>
          <div className="flex flex-wrap items-end gap-6 py-4">
            {clients.items.map((client) => (
              <ClientSwatchMount
                key={client.id}
                client={client}
                isRtl={isRtl}
                openAriaPrefix={clients.openClientAria}
                onSelect={() => setSelectedClientId(client.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Mobile Touch-Swipe Gallery */}
      <div className="block py-16 md:hidden">
        <div className="mb-6 space-y-4 px-5">
          <h2 className="text-[#4B2B1E]">
            <span className="sr-only">{clients.headline}</span>
            <HandwrittenClientsMark lang={isRtl ? 'ar' : 'en'} className="h-14 w-auto" />
          </h2>
          <SelectedProjectsPrompt label={clients.selectedLabel} />
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory items-end gap-5 overflow-x-auto px-5 py-4">
          {clients.items.map((client) => (
            <ClientSwatchMount
              key={client.id}
              client={client}
              isRtl={isRtl}
              openAriaPrefix={clients.openClientAria}
              onSelect={() => setSelectedClientId(client.id)}
            />
          ))}
        </div>
      </div>

      {/* Calm Client Work Showcase Modal */}
      <ClientWorkModal
        clients={clients.items}
        activeClient={activeClient}
        clientWorks={clientWorks}
        copy={clients}
        lang={lang}
        onSelectClient={setSelectedClientId}
        onClose={() => setSelectedClientId(null)}
      />
    </section>
  );
}
