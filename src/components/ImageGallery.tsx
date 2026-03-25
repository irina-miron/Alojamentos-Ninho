import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })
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
      <div className="bg-card rounded-lg aspect-[16/9] flex items-center justify-center mb-8">
        <span className="text-muted-foreground">Property Images Coming Soon</span>
      </div>
    );
  }

  return (
    <div className="relative w-full mb-8">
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
              className="flex-[0_0_85%] sm:flex-[0_0_70%] md:flex-[0_0_60%] min-w-0 pl-4 relative"
            >
              <div
                className="aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-md hover:opacity-95 transition-opacity"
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

      {/* Carousel Controls */}
      <Button
        variant="secondary"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg opacity-80 hover:opacity-100 hidden md:flex"
        onClick={scrollPrev}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg opacity-80 hover:opacity-100 hidden md:flex"
        onClick={scrollNext}
      >
        <ChevronRight className="h-5 w-5" />
      </Button>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full z-50"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>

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
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full"
            onClick={scrollLightboxPrev}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full"
            onClick={scrollLightboxNext}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm font-medium">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
};
