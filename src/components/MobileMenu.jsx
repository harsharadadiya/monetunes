import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Button from './Button';
import {
  authLinks,
  calculatorLink,
  primaryLinks,
  secondaryLinks,
  useCaseLinks,
} from '../data/navigation';
import { cn } from '../lib/cn';
import { easeOut } from '../lib/motion';

const rowClass =
  'flex min-h-12 w-full items-center justify-between rounded-sm px-3 text-base font-medium ' +
  'text-fg-secondary transition-colors hover:bg-fg-primary/6 hover:text-fg-primary ' +
  'focus-visible:outline-2 focus-visible:outline-brand';

export default function MobileMenu({ id, open, onNavigate, onBookDemo }) {
  const [useCasesOpen, setUseCasesOpen] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id={id}
          key="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-fg-primary/8 bg-canvas/97 backdrop-blur-md xl:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-6 pb-10 pt-4">
            <ul className="flex flex-col gap-1">
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={rowClass} onClick={onNavigate}>
                    {link.label}
                  </a>
                </li>
              ))}

              <li>
                <button
                  type="button"
                  className={rowClass}
                  aria-expanded={useCasesOpen}
                  aria-controls={`${id}-use-cases`}
                  onClick={() => setUseCasesOpen((value) => !value)}
                >
                  Use Cases
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      'size-4 transition-transform duration-200',
                      useCasesOpen && 'rotate-180',
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {useCasesOpen && (
                    <m.ul
                      id={`${id}-use-cases`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: easeOut }}
                      className="overflow-hidden pl-3"
                    >
                      {useCaseLinks.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            onClick={onNavigate}
                            className="flex min-h-11 items-center rounded-sm px-3 text-[15px] font-semibold text-fg-primary transition-colors hover:bg-fg-primary/6 focus-visible:outline-2 focus-visible:outline-brand"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </m.ul>
                  )}
                </AnimatePresence>
              </li>

              {secondaryLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={rowClass} onClick={onNavigate}>
                    {link.label}
                  </a>
                </li>
              ))}

              <li className="mt-2 px-3">
                <a
                  href={calculatorLink.href}
                  onClick={onNavigate}
                  className="inline-flex min-h-11 items-center rounded-sm border border-brand/18 bg-brand/6 px-3 text-[15px] font-semibold text-brand-text transition-colors hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {calculatorLink.label}
                </a>
              </li>
            </ul>

            <div className="mt-8 grid gap-3 border-t border-fg-primary/8 pt-6 min-[420px]:grid-cols-2">
              <Button size="md" onClick={onBookDemo}>
                Book a demo
              </Button>
              <Button size="md" variant="outline" href={authLinks.signIn}>
                Sign in
              </Button>
            </div>
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  );
}
