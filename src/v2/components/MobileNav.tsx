import { MenuIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

type Link = { href: string; label: string; current?: boolean };

export default function MobileNav({ links, booking, language, labels }: {
  links: Link[];
  booking: Link;
  language: Link & { lang: string };
  labels: { open: string; close: string; title: string };
}) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" className="size-11 rounded-full hover:bg-white/15 hover:text-white aria-expanded:bg-white/15 aria-expanded:text-white" aria-label={labels.open} />}>
        <MenuIcon className="size-7" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent showCloseButton={false} className="on-dark bg-sky-deep gap-0 overflow-y-auto border-0! p-5 text-white data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <div className="flex items-center justify-between">
          <SheetTitle className="text-lg font-semibold text-white">{labels.title}</SheetTitle>
          <SheetClose render={<Button variant="ghost" className="size-11 rounded-full hover:bg-white/15 hover:text-white" aria-label={labels.close} />}>
            <XIcon className="size-7" aria-hidden="true" />
          </SheetClose>
        </div>
        <nav className="mt-10 flex flex-col gap-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={l.current ? 'page' : undefined} className="big aria-[current=page]:text-gentian border-b border-white/20 py-3 text-4xl">{l.label}</a>
          ))}
          <a href={language.href} hrefLang={language.lang} lang={language.lang} className="py-3 text-xl">{language.label}</a>
          <a href={booking.href} className="cta mt-4">{booking.label}</a>
        </nav>
        <svg className="text-gentian mt-auto -mx-5 -mb-5 h-24 w-[calc(100%+2.5rem)] shrink-0 fill-current pt-6" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 100L0 18L60 14L120 10L180 5L240 3L340 0L440 1L520 9L620 20L680 33L800 60L920 89L1000 99V100Z" />
        </svg>
      </SheetContent>
    </Sheet>
  );
}
