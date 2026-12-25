import { useEffect, useState, type ReactNode, type SubmitEvent } from 'react';
import { CalendarIcon } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import { enGB, fr } from 'react-day-picker/locale';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { rentals, translator, WEB3FORMS_KEY, type Lang } from '@/content';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

function Field({ id, label, error, children, wide }: {
  id: string; label: string; error?: string; children: ReactNode; wide?: boolean;
}) {
  return (
    <div className={`grid content-start gap-2 ${wide ? 'sm:col-span-2' : ''}`}>
      <Label id={`${id}-label`} htmlFor={id} className="text-base font-bold">{label}</Label>
      {children}
      {error && <p id={`${id}-error`} className="text-destructive text-base">{error}</p>}
    </div>
  );
}

const control = 'h-12 w-full text-lg md:text-lg';

export default function BookingForm({ lang, email, privacyHref, submitClass = 'text-foreground h-12 px-6 text-lg font-bold' }: {
  lang: Lang; email: string; privacyHref: string; submitClass?: string;
}) {
  const t = translator(lang);
  const locale = lang === 'fr' ? fr : enGB;
  const [rental, setRental] = useState<keyof typeof rentals>('gite');
  const [range, setRange] = useState<DateRange>();
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');
  const [errors, setErrors] = useState<{ dates?: string; guests?: string }>({});
  const [status, setStatus] = useState<Status>('idle');
  const [months, setMonths] = useState(1);
  const [mailto, setMailto] = useState('');

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('logement');
    if (wanted === 'gite' || wanted === 'ferme') setRental(wanted);
    if (window.matchMedia('(min-width: 640px)').matches) setMonths(2);
  }, []);

  const day = (date: Date) => date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const complete = range?.from && range.to && range.to > range.from;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const capacity = rentals[rental].capacity;
    const found = {
      dates: complete ? undefined : t("Choisissez une date d'arrivée puis une date de départ.", 'Choose a check-in date, then a check-out date.'),
      guests: Number(adults) + Number(children) > capacity
        ? t(`Ce logement accueille au maximum ${capacity} personnes.`, `This rental sleeps ${capacity} people at most.`)
        : undefined,
    };
    setErrors(found);
    if (found.dates || found.guests) {
      document.getElementById(found.dates ? 'dates' : 'adultes')?.focus();
      return;
    }

    setStatus('sending');
    const data = new FormData(form);
    // Solution de secours : la même demande, prête à envoyer depuis la messagerie du visiteur.
    const technical = ['access_key', 'subject', 'from_name', 'botcheck'];
    const lines = [...data].filter(([key, value]) => !technical.includes(key) && value).map(([key, value]) => `${key} : ${value}`);
    setMailto(`mailto:${email}?subject=${encodeURIComponent('Demande de réservation')}&body=${encodeURIComponent(lines.join('\n'))}`);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(30_000),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      setStatus('sent');
      form.reset();
      setRange(undefined);
      setAdults('2');
      setChildren('0');
    } catch {
      setStatus('failed');
    }
  };

  const message = {
    idle: '',
    sending: t('Envoi en cours, merci de patienter…', 'Sending, please wait…'),
    sent: t('Merci, votre demande est envoyée. La réservation sera confirmée après notre accord.', 'Thank you, your request has been sent. The booking is confirmed only once we accept it.'),
    failed: t("L'envoi a échoué. Envoyez la demande par e-mail, ou appelez-nous.", 'Sending failed. Send your request by email, or call us.'),
  }[status];

  return (
    <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
      <input type="hidden" name="subject" value="Demande de réservation (site)" />
      <input type="hidden" name="from_name" value="Site Champ'hêtre" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="arrivee" value={range?.from ? range.from.toLocaleDateString('fr-FR') : ''} />
      <input type="hidden" name="depart" value={range?.to ? range.to.toLocaleDateString('fr-FR') : ''} />

      <Field id="logement" label={t('Logement', 'Rental')} wide>
        <NativeSelect id="logement" name="logement" value={rental} onChange={(e) => setRental(e.target.value as keyof typeof rentals)} className="w-full [&_select]:h-12 [&_select]:text-lg">
          {Object.values(rentals).map((r) => (
            <NativeSelectOption key={r.slug} value={r.slug}>
              {t(...r.name)} ({r.capacity} {t('pers. max.', 'guests max.')})
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>

      <Field id="dates" label={t('Dates du séjour', 'Dates of your stay')} error={errors.dates} wide>
        <Popover>
          <PopoverTrigger
            render={
              <Button type="button" id="dates" variant="outline" aria-labelledby="dates-label dates" aria-invalid={!!errors.dates} aria-describedby={errors.dates ? 'dates-error' : undefined} className="border-input h-12 w-full justify-start gap-3 text-lg font-normal" />
            }
          >
            <CalendarIcon className="size-5" aria-hidden="true" />
            {range?.from
              ? `${day(range.from)} → ${complete ? day(range.to!) : t('départ ?', 'check-out?')}`
              : t('Choisir arrivée et départ', 'Choose check-in and check-out')}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2">
            <Calendar
              mode="range"
              locale={locale}
              numberOfMonths={months}
              selected={range}
              onSelect={(value) => {
                setRange(value);
                setErrors((e) => ({ ...e, dates: undefined }));
              }}
              defaultMonth={range?.from}
              disabled={{ before: today }}
              min={1}
            />
          </PopoverContent>
        </Popover>
      </Field>

      <Field id="adultes" label={t('Adultes', 'Adults')} error={errors.guests}>
        <Input id="adultes" name="adultes" type="number" min={1} max={10} required value={adults} onChange={(e) => setAdults(e.target.value)} aria-invalid={!!errors.guests} aria-describedby={errors.guests ? 'adultes-error' : undefined} className={control} />
      </Field>
      <Field id="enfants" label={t('Enfants', 'Children')}>
        <Input id="enfants" name="enfants" type="number" min={0} max={9} value={children} onChange={(e) => setChildren(e.target.value)} className={control} />
      </Field>
      <Field id="nom" label={t('Nom et prénom', 'Full name')} wide>
        <Input id="nom" name="nom" autoComplete="name" required className={control} />
      </Field>
      <Field id="email" label={t('Adresse e-mail', 'Email address')}>
        <Input id="email" name="email" type="email" autoComplete="email" required className={control} />
      </Field>
      <Field id="telephone" label={t('Téléphone (facultatif)', 'Phone (optional)')}>
        <Input id="telephone" name="telephone" type="tel" autoComplete="tel" className={control} />
      </Field>
      <Field id="message" label={t('Message (facultatif)', 'Message (optional)')} wide>
        <Textarea id="message" name="message" rows={4} placeholder={t("Animaux, heure d'arrivée, questions…", 'Pets, arrival time, questions…')} className="text-lg md:text-lg" />
      </Field>

      <p className="text-muted-foreground text-base sm:col-span-2">
        {t('Vos informations servent uniquement à répondre à votre demande.', 'Your details are only used to answer your request.')}{' '}
        <a href={privacyHref} className="link">{t('Confidentialité', 'Privacy')}</a>
      </p>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={status === 'sending'} className={submitClass}>
          {t('Envoyer la demande', 'Send request')}
        </Button>
        <p role="status" className={message ? 'bg-secondary mt-4 rounded-sm px-4 py-3' : ''}>
          {message}
          {status === 'failed' && (
            <a href={mailto} className="link mt-2 block">{t('Envoyer ma demande par e-mail', 'Send my request by email')}</a>
          )}
        </p>
      </div>
    </form>
  );
}
