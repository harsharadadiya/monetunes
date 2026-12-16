import { MotionConfig } from 'framer-motion';
import DemoDialogProvider from './components/DemoDialog';
import Hero from './components/Hero';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <DemoDialogProvider>
        <a
          href="#main"
          className="sr-only rounded-sm bg-fg-primary px-4 py-2 text-sm font-semibold text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
        </main>
      </DemoDialogProvider>
    </MotionConfig>
  );
}
