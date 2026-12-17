import { useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { CircleCheck, LoaderCircle, Search } from 'lucide-react';
import Button from './Button';
import { useDemoDialog } from '../hooks/useDemoDialog';
import { isValidEmail, parseArtistInput, requestEstimate } from '../lib/estimate';
import { cn } from '../lib/cn';
import { easeOut } from '../lib/motion';

const inputClass =
  'h-12 w-full rounded-sm border border-fg-primary/14 bg-surface-1 text-base text-fg-primary ' +
  'placeholder:text-fg-secondary transition-colors focus:border-brand focus:outline-none sm:text-[15px] ' +
  'aria-[invalid=true]:border-brand-text';

const rowClass = 'flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row';

const stepMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.28, ease: easeOut },
};

function ErrorText({ message }) {
  if (!message) return null;
  return (
    <p id="royalty-form-error" role="alert" className="mt-3 text-sm text-brand-text">
      {message}
    </p>
  );
}

function initials(name) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]);
  return letters.join('').toUpperCase() || '?';
}

export default function RoyaltyForm() {
  const openDemo = useDemoDialog();
  const [step, setStep] = useState('artist');
  const [artistQuery, setArtistQuery] = useState('');
  const [artist, setArtist] = useState(null);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const artistRef = useRef(null);
  const emailRef = useRef(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const submitArtist = (event) => {
    event.preventDefault();
    setHasInteracted(true);
    if (!artistQuery.trim()) {
      setError('Enter an artist name or paste a Spotify artist link.');
      artistRef.current?.focus();
      return;
    }
    setError('');
    setArtist(parseArtistInput(artistQuery));
    setStep('email');
  };

  const submitEmail = async (event) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError('Enter a valid email address, like you@example.com.');
      emailRef.current?.focus();
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await requestEstimate({ artist: artist.name, email: email.trim() });
      setStep('done');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const changeArtist = () => {
    setError('');
    setStep('artist');
  };

  const startOver = () => {
    setArtistQuery('');
    setEmail('');
    setArtist(null);
    setStep('artist');
  };

  return (
    <div className="mt-8 max-w-xl">
      <AnimatePresence mode="wait" initial={false}>
        {step === 'artist' && (
          <m.div key="artist" {...stepMotion}>
            <form onSubmit={submitArtist} noValidate className={rowClass}>
              <div className="relative flex-1">
                <label htmlFor="artist-query" className="sr-only">
                  Artist name or Spotify link
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-secondary"
                />
                <input
                  ref={artistRef}
                  autoFocus={hasInteracted}
                  id="artist-query"
                  name="artist"
                  type="text"
                  autoComplete="off"
                  spellCheck="false"
                  placeholder="Artist name or Spotify link"
                  value={artistQuery}
                  onChange={(event) => setArtistQuery(event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'royalty-form-error' : undefined}
                  className={cn(inputClass, 'pl-11 pr-4')}
                />
              </div>
              <Button type="submit" size="lg">
                Find my royalties
              </Button>
            </form>
            <ErrorText message={error} />

            <div className="mt-6 flex cursor-pointer flex-wrap items-center gap-x-2 gap-y-2 sm:gap-x-3">
              <span className="text-sm text-fg-secondary">Label, publisher or manager?</span>
              <Button variant="outline" className="px-3 sm:px-3.5 cursor-pointer"
              //  onClick={openDemo}
               >
                Book a demo
              </Button>
            </div>
          </m.div>
        )}

        {step === 'email' && artist && (
          <m.div key="email" {...stepMotion}>
            <div className="flex items-center gap-3 rounded-sm border border-fg-primary/14 bg-surface-1 px-4 py-3.5">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-fg-primary/12 bg-surface-3 text-sm font-semibold text-fg-primary"
              >
                {artist.isSpotify ? '♪' : initials(artist.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold text-fg-primary">{artist.name}</p>
                <p className="truncate text-xs text-fg-secondary">{artist.detail}</p>
              </div>
              <button
                type="button"
                onClick={changeArtist}
                className="shrink-0 rounded-sm px-2 py-2 text-sm text-fg-secondary transition-colors hover:text-fg-primary focus-visible:outline-2 focus-visible:outline-brand"
              >
                Change<span className="sr-only"> artist</span>
              </button>
            </div>

            <form onSubmit={submitEmail} noValidate className="mt-5">
              <label
                htmlFor="estimate-email"
                className="block text-base font-semibold text-fg-primary"
              >
                Enter your email to see the estimate
              </label>
              <div className={cn(rowClass, 'mt-3')}>
                <div className="flex-1">
                  <input
                    ref={emailRef}
                    autoFocus
                    id="estimate-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'royalty-form-error' : 'estimate-email-hint'}
                    className={cn(inputClass, 'px-4')}
                  />
                </div>
                <Button type="submit" size="lg" disabled={submitting} aria-busy={submitting}>
                  {submitting && (
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                  )}
                  {submitting ? 'Preparing…' : 'Show my estimate'}
                </Button>
              </div>
              <ErrorText message={error} />
              <p id="estimate-email-hint" className="mt-3 text-sm text-fg-secondary">
                You’ll see it here, and we’ll email you a copy.
              </p>
            </form>
          </m.div>
        )}

        {step === 'done' && artist && (
          <m.div
            key="done"
            role="status"
            {...stepMotion}
            className="flex items-start gap-3 rounded-sm border border-fg-primary/14 bg-surface-1 p-4"
          >
            <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-text" />
            <div>
              <p className="font-semibold text-fg-primary">Your estimate is on its way</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-secondary">
                We’re pulling royalty data for{' '}
                <span className="text-fg-primary">{artist.name}</span> and will email the estimate
                to <span className="text-fg-primary">{email.trim()}</span>.
              </p>
              <button
                type="button"
                autoFocus
                onClick={startOver}
                className="mt-3 rounded-sm text-sm font-semibold text-fg-primary underline decoration-fg-primary/30 underline-offset-4 transition-colors hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-brand"
              >
                Check another artist
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
