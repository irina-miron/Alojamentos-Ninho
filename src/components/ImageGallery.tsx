import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface ImageGalleryProps {
  images: string[];
  altPrefix: string;
}

export const ImageGallery = ({ images: rawImages, altPrefix }: ImageGalleryProps) => {
  const images = useMemo(() => shuffle(rawImages), [rawImages]);
  
  const autoplayPlugin = useRef(
    Autoplay({ delay: 7000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "center",
      loop: true,
      skipSnaps: false,
      dragFree: false,
    },
    [autoplayPlugin.current]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onInit = useCallback(() => {
    if (emblaApi) setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (emblaApi) setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onInit();
    onSelect();
    emblaApi.on("reInit", onInit).on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [lightboxRef, lightboxApi] = useEmblaCarousel({
    align: "center",
    loop: true,
    startIndex: selectedIndex,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollLightboxPrev = useCallback(() => {
    if (lightboxApi) lightboxApi.scrollPrev();
  }, [lightboxApi]);

  const scrollLightboxNext = useCallback(() => {
    if (lightboxApi) lightboxApi.scrollNext();
  }, [lightboxApi]);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  useEffect(() => {
    if (lightboxOpen && lightboxApi) {
      lightboxApi.scrollTo(selectedIndex, true);
    }
  }, [lightboxOpen, lightboxApi, selectedIndex]);

  useEffect(() => {
    if (!lightboxApi) return;
    const onLightboxSelect = () => setSelectedIndex(lightboxApi.selectedScrollSnap());
    lightboxApi.on("select", onLightboxSelect);
    return () => { lightboxApi.off("select", onLightboxSelect); };
  }, [lightboxApi]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") scrollLightboxPrev();
      if (e.key === "ArrowRight") scrollLightboxNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, scrollLightboxPrev, scrollLightboxNext]);

  if (!images || images.length === 0) {
    return (
      <div className="bg-yellow3 rounded-lg aspect-[16/9] flex items-center justify-center mb-8">
        <span className="text-green2">Property Images Coming Soon</span>
      </div>
    );
  }

  return (
    <div className="relative w-full mb-8">
      {/* Side overlays for focus effect */}
      <div className="hidden md:block absolute top-0 bottom-8 left-0 w-[15%] bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none rounded-l-xl" />
      <div className="hidden md:block absolute top-0 bottom-8 right-0 w-[15%] bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none rounded-r-xl" />

      {/* Main Carousel */}
      <div className="overflow-hidden rounded-xl" ref={emblaRef}>
        {/*
          By setting flex, each slide takes 80% width.
          Because align is "center", you see the center slide and bits of the prev/next ones.
        */}
        <div className="flex -ml-4">
          {images.map((src, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] sm:flex-[0_0_70%] md:flex-[0_0_60%] min-w-0 pl-4 relative"
            >
              <div
                className="aspect-[4.5/3] rounded-xl overflow-hidden cursor-pointer shadow-md hover:opacity-95 transition-opacity"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={src}
                  alt={`${altPrefix} - ${index + 1}`}
                  className="w-full h-full object-cover select-none"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators */}
      {(() => {
        const total = scrollSnaps.length;
        const MAX = 7;
        let start = 0;
        if (total > MAX) {
          const half = Math.floor(MAX / 2);
          start = Math.min(Math.max(activeIndex - half, 0), total - MAX);
        }
        const visible = scrollSnaps.slice(start, start + Math.min(total, MAX));
        return (
          <div className="flex justify-center items-center gap-1.5 mt-4 h-4">
            {visible.map((_, i) => {
              const index = start + i;
              const isEdge = total > MAX && (i === 0 || i === visible.length - 1);
              return (
                <button
                  key={index}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`rounded-full transition-all ${
                    index === activeIndex
                      ? "w-1.5 h-1.5 bg-green1"
                      : isEdge
                        ? "w-0.5 h-0.5 bg-green2/30"
                        : "w-1 h-1 bg-green2/30"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              );
            })}
          </div>
        );
      })()}

      {/* Carousel Controls */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 opacity-100 hover:opacity-80 hidden md:flex z-20 p-0 bg-transparent border-none cursor-pointer drop-shadow-lg"
        onClick={scrollPrev}
        aria-label="Previous image"
      >
        <ChevronLeft className="h-20 w-20 text-yellow2" />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-100 hover:opacity-80 hidden md:flex z-20 p-0 bg-transparent border-none cursor-pointer drop-shadow-lg"
        onClick={scrollNext}
        aria-label="Next image"
      >
        <ChevronRight className="h-20 w-20 text-yellow2" />
      </button>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in">
          <button
            className="absolute top-4 right-4 z-50 opacity-100 hover:opacity-80 p-0 bg-transparent border-none cursor-pointer drop-shadow-lg"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close"
          >
            <X className="h-8 w-8 text-white" />
          </button>

          <div className="w-full h-full max-w-7xl mx-auto flex items-center p-4 md:p-8" ref={lightboxRef}>
            <div className="flex w-full h-full">
              {images.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 flex items-center justify-center p-4">
                  <img
                    src={src}
                    alt={`${altPrefix} - enlarged ${index + 1}`}
                    className="max-w-full max-h-[85vh] object-contain rounded-md select-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Lightbox Controls */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
            <button
              className="opacity-100 hover:opacity-80 p-0 bg-transparent border-none cursor-pointer drop-shadow-lg"
              onClick={scrollLightboxPrev}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8 text-white" />
            </button>
            <span className="text-white/70 text-sm font-medium">
              {selectedIndex + 1} / {images.length}
            </span>
            <button
              className="opacity-100 hover:opacity-80 p-0 bg-transparent border-none cursor-pointer drop-shadow-lg"
              onClick={scrollLightboxNext}
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
