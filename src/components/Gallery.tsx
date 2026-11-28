import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';
import galleryImages from 'virtual:gallery-images';
import type { GalleryItem } from './CircularGallery/CircularGallery';

const CircularGallery = lazy(() => import('./CircularGallery/CircularGallery'));

export type GalleryEvent = {
  id: string;
  title: string;
  description: string;
  photos: GalleryItem[];
};

const eventMetadata: Record<string, { title: string; description: string }> = {
  Astra2026: {
    title: 'Astra 2026',
    description: 'Highlights and moments from Astra 2026.',
  },
  BrainHack26: {
    title: 'BrainHack 26',
    description: 'Hackathon sprints, problem solving, and team collaboration at BrainHack 26.',
  },
  Hackbells: {
    title: 'Hackbells',
    description: '24-hour build energy, teamwork, and demos at Hackbells.',
  },
  Mulearn: {
    title: 'MuLearn',
    description: 'Community leadership, creative direction, and campus initiatives with MuLearn.',
  },
  Prism: {
    title: 'Prism',
    description: 'Moments from Prism tech and community events.',
  },
  Random: {
    title: 'Snapshots',
    description: 'Candid moments from campus, builds, and everyday tech life.',
  },
};

const preferredOrder = ['Astra2026', 'BrainHack26', 'Hackbells', 'Mulearn', 'Prism', 'Random'];

const galleryEvents: GalleryEvent[] = [
  ...preferredOrder,
  ...Object.keys(galleryImages).filter((folder) => !preferredOrder.includes(folder)),
]
  .filter((folder) => (galleryImages[folder]?.length ?? 0) > 0)
  .map((folder) => {
    const meta = eventMetadata[folder] ?? {
      title: folder.replace(/([a-z])([A-Z0-9])/g, '$1 $2'),
      description: `Moments from ${folder}.`,
    };
    return {
      id: folder.toLowerCase(),
      title: meta.title,
      description: meta.description,
      photos: galleryImages[folder].map((image, idx) => ({
        image,
        alt: `${meta.title} photo ${idx + 1}`,
      })),
    };
  });

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function DeckImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<GalleryEvent | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = galleryEvents.length;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedEvent]);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
  }, [total]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -280) {
      next();
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
      prev();
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-28 scroll-mt-20 overflow-hidden"
      style={{ zIndex: 2 }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="w-7 h-px bg-white/40" />
          <span className="section-label">Gallery</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <h2
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] text-white reveal delay-100"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Memories <span className="text-neutral-400 font-light">&amp;</span> Moments
          </h2>
        </div>
      </div>

      {/* Circular Arc Carousel of Stacked Event Decks */}
      <div className="relative w-full">
        <motion.div
          className="relative h-[370px] sm:h-[430px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none overflow-hidden"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          onDragEnd={handleDragEnd}
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          {galleryEvents.map((event, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            const xPx = offset * (isMobile ? 225 : 335);
            const yPx = Math.pow(absOffset, 1.5) * (isMobile ? 24 : 36);
            const rotateDeg = offset * (isMobile ? 5.5 : 7.5);
            const scale = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.74;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.58 : absOffset === 2 ? 0.2 : 0;
            const zIndex = 30 - absOffset * 10;

            const cover = event.photos[0];
            const backCard2 = event.photos[1] || cover;
            const backCard3 = event.photos[2] || backCard2;

            return (
              <motion.div
                key={event.id}
                initial={false}
                animate={{
                  x: xPx,
                  y: yPx,
                  rotate: shouldReduceMotion ? 0 : rotateDeg,
                  scale,
                  opacity,
                  zIndex,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.1 }
                    : { type: 'spring', stiffness: 230, damping: 26, mass: 0.9 }
                }
                style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
                className="absolute w-[240px] sm:w-[290px] h-[300px] sm:h-[345px]"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isCenter) setSelectedEvent(event);
                    else if (isVisible) setActiveIndex(idx);
                  }}
                  aria-label={
                    isCenter
                      ? `Open ${event.title} photo deck`
                      : `Focus ${event.title} deck`
                  }
                  className="group relative w-full h-full text-left focus:outline-none cursor-pointer"
                >
                  {/* Back Card 3 (Left Fan) */}
                  <div
                    className="absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#111111] transition-transform duration-300 ease-out -rotate-3 -translate-x-2 translate-y-1 opacity-45 group-hover:-rotate-6 group-hover:-translate-x-3.5"
                    aria-hidden="true"
                  >
                    <DeckImage
                      src={backCard3.image}
                      alt=""
                      className="w-full h-full object-cover grayscale brightness-50"
                    />
                  </div>

                  {/* Back Card 2 (Right Fan) */}
                  <div
                    className="absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.1] bg-[#141414] transition-transform duration-300 ease-out rotate-3 translate-x-2 translate-y-0.5 opacity-70 group-hover:rotate-6 group-hover:translate-x-3.5"
                    aria-hidden="true"
                  >
                    <DeckImage
                      src={backCard2.image}
                      alt=""
                      className="w-full h-full object-cover grayscale brightness-75"
                    />
                  </div>

                  {/* Top Cover Card */}
                  <div
                    className={`relative z-10 h-full w-full rounded-2xl overflow-hidden glass bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] transition-all duration-300 group-hover:-translate-y-1.5 ${
                      isCenter
                        ? 'border-white/[0.22] shadow-[0_24px_60px_rgba(0,0,0,0.75)]'
                        : 'border-white/[0.1]'
                    }`}
                  >
                    <DeckImage
                      src={cover.image}
                      alt={event.title}
                      className="w-full h-full object-cover grayscale contrast-[1.06] brightness-[0.86] transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />

                    {/* Bottom Info (clean, no small tags) */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <h3
                          className="text-base sm:text-lg font-semibold text-white truncate"
                          style={{ fontFamily: 'var(--font-alt)' }}
                        >
                          {event.title}
                        </h3>
                        <p className="text-xs text-neutral-300 line-clamp-1 mt-0.5">
                          {event.description}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-[#050505] transition-colors">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Carousel Navigation */}
        <div className="flex items-center justify-center gap-5 mt-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous event deck"
            className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.12] flex items-center justify-center text-neutral-300 hover:bg-white hover:text-[#050505] hover:border-white transition-all duration-200"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex items-center gap-2">
            {galleryEvents.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${ev.title}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next event deck"
            className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.12] flex items-center justify-center text-neutral-300 hover:bg-white hover:text-[#050505] hover:border-white transition-all duration-200"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Selected Event Deck Modal — Click anywhere outside cards or Close button to exit */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#050505]/92 backdrop-blur-2xl animate-[fadeIn_0.25s_ease]"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedEvent.title} gallery`}
          onClick={() => setSelectedEvent(null)}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-5 sm:px-10 py-4 border-b border-white/[0.08]">
            <div className="min-w-0" onClick={(e) => e.stopPropagation()}>
              <h3
                className="text-lg sm:text-xl font-semibold text-white truncate"
                style={{ fontFamily: 'var(--font-alt)' }}
              >
                {selectedEvent.title}
              </h3>
              <p className="text-xs text-neutral-400 truncate">{selectedEvent.description}</p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedEvent(null);
              }}
              aria-label="Close event gallery"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.18] text-xs font-medium text-white hover:bg-white hover:text-[#050505] transition-colors shrink-0"
            >
              <X size={15} />
              <span>Close</span>
            </button>
          </div>

          {/* Interactive CircularGallery for the Selected Event's Photos */}
          <div
            className="relative flex-1 min-h-0 w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400 tracking-widest uppercase">
                  Loading Photos...
                </div>
              }
            >
              <CircularGallery
                items={selectedEvent.photos}
                bend={isMobile ? 1.8 : 3}
                textColor="#ffffff"
                borderRadius={0.05}
                scrollEase={0.05}
                font="600 26px Manrope"
                fontUrl="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&display=swap"
                itemSize={isMobile ? 0.88 : 1}
                itemAspect={0.78}
                gap={0.26}
                wave={isMobile ? 0.5 : 1}
                fadeEdges={0.12}
                shadow={0.25}
                scrollSpeed={2}
                autoScroll={0}
                snap
                grayscale={false}
                showTitles={false}
                openOnClick
                intro
                dpr={isMobile ? 1.5 : undefined}
                onEmptyClick={() => setSelectedEvent(null)}
              />
            </Suspense>
          </div>
        </div>
      )}
    </section>
  );
}
