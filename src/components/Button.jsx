import { m } from 'framer-motion';
import { cn } from '../lib/cn';
import { tapScale } from '../lib/motion';

const base =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-sm font-semibold ' +
  'transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-60';

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-press active:bg-brand-press',
  outline:
    'border border-fg-primary/22 bg-transparent text-fg-primary hover:border-fg-primary/32 hover:bg-surface-3',
  subtle: 'border border-fg-primary/20 bg-transparent text-fg-primary hover:border-fg-primary/40',
  ghost: 'font-normal text-fg-muted hover:bg-fg-primary/6 hover:text-fg-secondary',
};

const sizes = {
  sm: 'h-9 px-3.5 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-[14px]',
};

export default function Button({
  ref,
  variant = 'primary',
  size = 'sm',
  href,
  className,
  children,
  type = 'button',
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <m.a ref={ref} href={href} className={classes} whileTap={tapScale} {...props}>
        {children}
      </m.a>
    );
  }

  return (
    <m.button ref={ref} type={type} className={classes} whileTap={tapScale} {...props}>
      {children}
    </m.button>
  );
}
