import { useCallback, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { DEMO_BOOKING_URL } from '../data/navigation';
import { DemoDialogContext } from '../hooks/useDemoDialog';

export default function DemoDialogProvider({ children }) {
  const dialogRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  const open = useCallback(() => {
    setLoaded(true);
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  const onBackdropClick = (event) => {
    if (event.target === dialogRef.current) close();
  };

  return (
    <DemoDialogContext.Provider value={open}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="demo-dialog-title"
        onClick={onBackdropClick}
        className="m-auto h-[80vh] w-[95vw] max-w-4xl overflow-hidden rounded-lg border border-fg-primary/12 bg-surface-2 p-0 text-fg-primary shadow-2xl"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-fg-primary/8 px-5 py-3">
            <h2 id="demo-dialog-title" className="text-base font-semibold">
              Book a demo
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex size-10 items-center justify-center rounded-sm text-fg-secondary transition-colors hover:bg-fg-primary/6 hover:text-fg-primary focus-visible:outline-2 focus-visible:outline-brand"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          {loaded && (
            <iframe
              src={DEMO_BOOKING_URL}
              title="Book a demo with Monetunes"
              className="w-full flex-1 bg-surface-2"
              loading="lazy"
            />
          )}
        </div>
      </dialog>
    </DemoDialogContext.Provider>
  );
}
