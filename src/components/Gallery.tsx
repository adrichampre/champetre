import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';

export type GalleryPhoto = { full: string; thumb: string; srcSet: string; caption: string };

export default function Gallery({ photos, labels }: {
  photos: GalleryPhoto[];
  labels: { title: string; close: string; previous: string; next: string };
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  const show = (index: number) => {
    setCurrent(index);
    setOpen(index);
  };
  const track = (carousel: CarouselApi) => {
    setApi(carousel);
    carousel?.on('select', () => setCurrent(carousel.selectedScrollSnap()));
  };

  // 2 photos larges puis 3 petites ; une dernière photo isolée prend toute la largeur.
  const span = (i: number) => {
    if (i === photos.length - 1 && photos.length % 5 === 1) return 'col-span-2 md:col-span-6 md:[&_img]:aspect-[21/9]';
    const wide = i % 5 < 2;
    return `${i === 0 ? 'col-span-2' : ''} ${wide ? 'md:col-span-3' : 'md:col-span-2'}`;
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-6 md:gap-x-5">
        {photos.map((photo, i) => (
          <li key={photo.full} className={span(i)}>
            <a
              href={photo.full}
              className="group block"
              onClick={(e) => {
                e.preventDefault();
                show(i);
              }}
            >
              <span className="block overflow-hidden rounded-sm">
                <img
                  src={photo.thumb}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  alt=""
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </span>
              <span className="text-muted-foreground mt-1 block text-base">{photo.caption}</span>
            </a>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(value) => !value && setOpen(null)}>
        <DialogContent showCloseButton={false} className="bg-basalt w-[calc(100vw-1rem)] max-w-5xl gap-3 p-3 text-white sm:max-w-5xl">
          <div className="flex items-center justify-between gap-4">
            <DialogTitle className="font-heading text-lg">{labels.title}</DialogTitle>
            <DialogClose render={<Button variant="ghost" className="size-11" aria-label={labels.close} />}>
              <XIcon className="size-6" aria-hidden="true" />
            </DialogClose>
          </div>
          <Carousel
            opts={{ startIndex: open ?? 0, loop: true }}
            setApi={track}
            className="min-w-0"
          >
            <CarouselContent>
              {photos.map((photo) => (
                <CarouselItem key={photo.full} className="flex items-center justify-center">
                  <img src={photo.full} alt={photo.caption} loading="lazy" className="max-h-[70dvh] w-auto object-contain" />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="flex items-center justify-between gap-3">
            <Button variant="ghost" className="size-11" aria-label={labels.previous} onClick={() => api?.scrollPrev()}>
              <ChevronLeftIcon className="size-6" aria-hidden="true" />
            </Button>
            <p aria-live="polite" className="text-center tabular-nums">
              {photos[current]?.caption} · {current + 1}/{photos.length}
            </p>
            <Button variant="ghost" className="size-11" aria-label={labels.next} onClick={() => api?.scrollNext()}>
              <ChevronRightIcon className="size-6" aria-hidden="true" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
