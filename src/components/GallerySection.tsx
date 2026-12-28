import {useCallback, useEffect, useState} from 'react';
import {ArrowLeft, ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GALLERY_IMAGES, GalleryItem} from '../data/catalog';
import {SafeImage} from './SafeImage';
import {Reveal} from './Reveal';

interface GalleryPageProps {
  onBackHome: () => void;
  onViewProducts: () => void;
}

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Cotton Waste',
  'Yarn Waste',
  'Rags',
  'Fabrics',
  'Warehouse',
];

export function GalleryPage({onBackHome, onViewProducts}: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | GalleryItem['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleImages =
    activeFilter === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((item) => item.category === activeFilter);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  useEffect(() => {
    setActiveIndex(null);
  }, [activeFilter]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activeImage = activeIndex !== null ? visibleImages[activeIndex] : null;

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-12">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#525252] hover:text-[#111111] ag-press ag-fade-in mb-5 sm:mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
            Gallery
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#525252]">
            {visibleImages.length} {visibleImages.length === 1 ? 'photo' : 'photos'} · Tap any image to view full screen.
          </p>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="flex items-center gap-1 p-1 bg-[#f5f5f7] border border-[#e5e5e5] rounded-[12px] overflow-x-auto max-w-full"
        >
          {GALLERY_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[8px] ag-press cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#111111] shadow-sm'
                    : 'text-[#525252] hover:text-[#111111]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Image-only compact grid */}
      <div
        key={activeFilter}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4"
      >
        {visibleImages.map((item, index) => (
          <Reveal
            key={item.id}
            variant="scale"
            delay={Math.min(index * 45, 320)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open image ${index + 1}: ${item.alt}`}
              className="group relative block w-full overflow-hidden rounded-[12px] border border-[#e5e5e5] bg-[#f5f5f7] shadow-[0_2px_12px_rgba(0,0,0,0.04)] ag-card-hover cursor-zoom-in focus-visible:ring-2 focus-visible:ring-[#15803d]"
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
            </button>
          </Reveal>
        ))}
      </div>

      {/* Bottom quick link back to products */}
      <div className="mt-10 sm:mt-12 pt-6 border-t border-[#e5e5e5] flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#525252]">
          Looking for rates and MOQ details?
        </p>
        <button
          type="button"
          onClick={onViewProducts}
          className="px-4 py-2 text-xs sm:text-sm font-medium text-[#111111] bg-white border border-[#e5e5e5] hover:border-[#111111] rounded-[12px] transition-colors cursor-pointer whitespace-nowrap"
        >
          View Products
        </button>
      </div>

      {/* Fullscreen Lightbox */}
      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8 ag-fade-in"
          onClick={handleClose}
        >
          <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-white">
            <span className="text-sm font-medium tabular-nums">
              {activeIndex + 1} / {visibleImages.length}
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close fullscreen preview"
              className="w-10 h-10 inline-flex items-center justify-center rounded-[12px] bg-white/10 hover:bg-white/20 text-white ag-press cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-[12px] bg-white/10 hover:bg-white/20 text-white ag-press cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <img
            key={activeImage.id}
            src={activeImage.src}
            alt={activeImage.alt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[84vh] max-w-[90vw] w-auto h-auto rounded-[12px] object-contain ag-scale-in"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-[12px] bg-white/10 hover:bg-white/20 text-white ag-press cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
