import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export function ImageGallery({ images, label }: { images: GalleryImage[]; label: string }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!open || images.length < 2) return;
    const handleArrowKeys = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % images.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", handleArrowKeys);
    return () => window.removeEventListener("keydown", handleArrowKeys);
  }, [images.length, open]);

  if (images.length === 0) return null;

  const activeImage = images[activeIndex];
  if (!activeImage) return null;

  const move = (offset: number) => {
    setActiveIndex((index) => (index + offset + images.length) % images.length);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((image, index) => (
          <Button
            key={`${image.src}-${index}`}
            type="button"
            variant="outline"
            aria-label={`Open ${label} image ${index + 1}: ${image.caption}`}
            className="group h-auto min-w-0 flex-col overflow-hidden rounded-sm border-brand-line bg-card p-0 text-left shadow-none"
            onClick={() => {
              setActiveIndex(index);
              setOpen(true);
            }}
          >
            <span className="image-frame relative block aspect-[1.25] w-full">
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
              <span className="absolute bottom-3 right-3 grid size-9 place-items-center bg-brand-paper/95 text-brand-navy">
                <Expand aria-hidden="true" size={16} />
              </span>
            </span>
            <span className="block w-full px-3 py-3 text-left text-xs leading-5 text-muted-foreground">{image.caption}</span>
          </Button>
        ))}
      </div>

      <DialogContent className="max-w-6xl border-brand-line bg-brand-navy p-4 text-brand-paper sm:p-6">
        <DialogTitle className="sr-only">{label} image gallery</DialogTitle>
        <DialogDescription className="sr-only">{activeImage.caption}</DialogDescription>
        <div className="relative flex min-h-64 items-center justify-center sm:min-h-96">
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            width={activeImage.width}
            height={activeImage.height}
            className="max-h-[76svh] w-full object-contain"
          />
          {images.length > 1 ? (
            <>
              <Button
                type="button"
                variant="heroOutline"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-brand-navy/70"
                aria-label="Previous image"
                onClick={() => move(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="heroOutline"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-navy/70"
                aria-label="Next image"
                onClick={() => move(1)}
              >
                <ChevronRight aria-hidden="true" />
              </Button>
            </>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-brand-paper/75">{activeImage.caption}</p>
          <p className="shrink-0 text-xs text-brand-paper/65">{activeIndex + 1} / {images.length}</p>
        </div>
        <DialogClose asChild>
          <Button type="button" variant="heroOutline" className="w-full sm:w-auto">Close gallery</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}