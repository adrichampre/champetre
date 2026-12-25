import { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, Maximize2Icon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';

export type GalleryPhoto = { full: string; thumb: string; small: string; srcSet: string; caption: string };

const control = 'size-12 shrink-0 rounded-full text-white hover:bg-white/15 hover:text-white';

export default function Gallery({ photos, labels }: {
  photos: GalleryPhoto[];
  labels: { title: string; close: string; previous: string; next: string; open: string; thumbnails: string };
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const [api, setApi] = useState<CarouselApi>();
  const [strip, setStrip] = useState<HTMLOListElement | null>(null);

  const show = (index: number) => {
    setCurrent(index);
    setOpen(index);
  };
  const track = (carousel: CarouselApi) => {
    setApi(carousel);
    carousel?.on('select', () => setCurrent(carousel.selectedScrollSnap()));
  };

  useEffect(() => {
    const thumb = strip?.children[current] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({ left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2, behavior: 'smooth' });
  }, [current, strip]);

  // Une grande photo puis deux empilées, en alternant les côtés ; les dernières photos complètent la rangée.
  const span = (i: number) => {
    const rest = photos.length % 6;
    if (i >= photos.length - rest) return rest === 1 ? 'col-span-2 md:col-span-6' : rest === 2 ? 'md:col-span-3' : 'md:col-span-2';
    const slot = i % 6;
    if (slot === 0) return 'col-span-2 md:col-span-4 md:row-span-2';
    if (slot === 4) return 'md:col-span-4 md:col-start-3 md:row-span-2';
    if (slot === 5) return 'col-span-2 md:col-span-2';
    return 'md:col-span-2';
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-flow-row-dense md:grid-cols-6 md:gap-x-4 md:gap-y-6">
        {photos.map((photo, i) => (
          <li key={photo.full} className={`${span(i)} flex`}>
            <a
              href={photo.full}
              className="group flex w-full flex-col"
              onClick={(e) => {
                e.preventDefault();
                show(i);
              }}
            >
              <span className="relative block flex-1 overflow-hidden rounded-xl">
                <img
                  src={photo.thumb}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 768px) 66vw, 100vw"
                  alt=""
                  loading="lazy"
                  className="aspect-3/2 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <span aria-hidden="true" className="bg-gentian text-basalt absolute right-3 bottom-3 hidden size-10 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:flex">
                  <Maximize2Icon className="size-5" />
                </span>
              </span>
              <span className="mt-2 block text-base text-white/80">
                <span className="sr-only">{labels.open} : </span>
                {photo.caption}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(value) => !value && setOpen(null)}>
        <DialogContent showCloseButton={false} className="on-dark bg-basalt top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-3 rounded-none p-3 text-base text-white ring-0 sm:max-w-none md:p-5">
          <div className="flex items-center justify-between gap-4">
            <DialogTitle className="text-lg font-bold">{labels.title}</DialogTitle>
            <DialogClose render={<Button variant="ghost" className={control} aria-label={labels.close} />}>
              <XIcon className="size-7" aria-hidden="true" />
            </DialogClose>
          </div>
          <Carousel opts={{ startIndex: open ?? 0, loop: true }} setApi={track} className="flex min-h-0 flex-1 flex-col justify-center">
            <CarouselContent>
              {photos.map((photo) => (
                <CarouselItem key={photo.full} className="flex h-[calc(100dvh-16rem)] items-center justify-center">
                  <img src={photo.full} alt={photo.caption} loading="lazy" className="max-h-full max-w-full rounded-lg object-contain" />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="flex items-center justify-between gap-3">
            <Button variant="ghost" className={control} aria-label={labels.previous} onClick={() => api?.scrollPrev()}>
              <ChevronLeftIcon className="size-7" aria-hidden="true" />
            </Button>
            <p aria-live="polite" className="text-center tabular-nums">
              {photos[current]?.caption} · {current + 1}/{photos.length}
            </p>
            <Button variant="ghost" className={control} aria-label={labels.next} onClick={() => api?.scrollNext()}>
              <ChevronRightIcon className="size-7" aria-hidden="true" />
            </Button>
          </div>
          <ol ref={setStrip} aria-label={labels.thumbnails} className="relative flex shrink-0 gap-2 overflow-x-auto pb-1">
            {photos.map((photo, i) => (
              <li key={photo.full} className="shrink-0">
                <button
                  type="button"
                  onClick={() => api?.scrollTo(i)}
                  aria-label={photo.caption}
                  aria-current={i === current}
                  className="aria-[current=true]:outline-gentian block rounded-md opacity-55 outline-offset-[-3px] transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:outline-3 aria-[current=true]:outline-solid"
                >
                  <img src={photo.small} alt="" loading="lazy" className="h-14 w-20 rounded-md object-cover" />
                </button>
              </li>
            ))}
          </ol>
        </DialogContent>
      </Dialog>
    </>
  );
}
