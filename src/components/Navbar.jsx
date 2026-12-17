import { useCallback, useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import UseCasesMenu from "./UseCasesMenu";
import { authLinks, calculatorLink, primaryLinks, secondaryLinks } from "../data/navigation";
import { useDemoDialog } from "../hooks/useDemoDialog";
import { useScrolled } from "../hooks/useScrolled";
import { cn } from "../lib/cn";
import { easeOut } from "../lib/motion";

const navLinkClass =
  "flex items-center gap-1 whitespace-nowrap rounded-sm px-3 py-2 text-sm font-medium text-fg-secondary cursor-pointer " +
  "transition-colors duration-150 hover:text-fg-primary focus-visible:text-fg-primary " +
  "focus-visible:outline-2 focus-visible:outline-brand";

const MOBILE_MENU_ID = "mobile-menu";

export default function Navbar() {
  const scrolled = useScrolled();
  const openDemo = useDemoDialog();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const root = document.documentElement;
    root.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onBreakpoint = (event) => event.matches && setMenuOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  const bookDemoFromMenu = () => {
    setMenuOpen(false);
    openDemo();
  };

  const solid = scrolled || menuOpen;

  return (
    <>
      <m.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut }}
        className={cn(
          "fixed top-0 z-50 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          solid
            ? "border-fg-primary/8 bg-canvas/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl flex-nowrap items-center gap-4 px-6 md:gap-6">
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden flex-nowrap items-center gap-1 whitespace-nowrap xl:flex"
          >
            {primaryLinks.map((link) => (
              <a key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
              </a>
            ))}
            <UseCasesMenu linkClassName={navLinkClass} />
            {secondaryLinks.map((link) => (
              <a key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
              </a>
            ))}
            <a
              href={calculatorLink.href}
              className="ml-1 whitespace-nowrap rounded-sm border border-brand/18 bg-brand/6 px-2.5 py-1 text-sm font-semibold text-brand-text transition-colors duration-150 hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {calculatorLink.label}
            </a>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-3 xl:flex">
              <Button
              // onClick={openDemo}
              >
                Book a demo
              </Button>
              <div className="flex items-center border-l border-line pl-2.5">
                <Button variant="ghost" href={authLinks.signIn}>
                  Sign in
                </Button>
                <Button variant="ghost" href={authLinks.signUp}>
                  Sign up
                </Button>
              </div>
            </div>

            <div className="hidden lg:block xl:hidden">
              <Button onClick={openDemo}>Book a demo</Button>
            </div>
            <Button variant="subtle" href={authLinks.signUp} className="px-3 text-sm xl:hidden">
              Sign up
            </Button>

            <button
              ref={toggleRef}
              type="button"
              className="-mr-1.5 flex size-11 items-center justify-center rounded-sm text-fg-secondary transition-colors hover:text-fg-primary focus-visible:outline-2 focus-visible:outline-brand xl:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={MOBILE_MENU_ID}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-7" strokeWidth={1.75} />
              ) : (
                <Menu aria-hidden="true" className="size-7" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </m.header>

      <MobileMenu
        id={MOBILE_MENU_ID}
        open={menuOpen}
        onNavigate={closeMenu}
        onBookDemo={bookDemoFromMenu}
      />
    </>
  );
}
