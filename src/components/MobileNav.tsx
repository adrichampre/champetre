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
      <SheetTrigger render={<Button variant="ghost" className="size-11" aria-label={labels.open} />}>
        <MenuIcon className="size-6" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent showCloseButton={false} className="bg-background p-6 text-xl">
        <div className="flex items-center justify-between">
          <SheetTitle className="font-heading text-2xl">{labels.title}</SheetTitle>
          <SheetClose render={<Button variant="ghost" className="size-11" aria-label={labels.close} />}>
            <XIcon className="size-6" aria-hidden="true" />
          </SheetClose>
        </div>
        <nav className="flex flex-col gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={l.current ? 'page' : undefined} className="aria-[current=page]:underline">{l.label}</a>
          ))}
          <a href={language.href} hrefLang={language.lang} lang={language.lang} className="text-muted-foreground">{language.label}</a>
          <a href={booking.href} className="cta">{booking.label}</a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
