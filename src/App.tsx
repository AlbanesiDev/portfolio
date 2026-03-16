import { AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter, useLocation, Routes, Route } from 'react-router-dom';

import { ScrollReset, Cursor, Navigation, ToggleLanguage, ToggleTheme } from './components';
import { useTheme, useLanguage, useCursor } from './contexts';
import { Home, Works, WorkDetail, NotFound } from './pages';
import { MouseEffectScene } from './shaders/mouse-effect-scene';

export const App = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <div className="relative w-full min-h-screen select-none transition-colors duration-700 text-base">
      {/* mouse effect background */}
      <div className="hidden pointer-fine:block fixed inset-0 -z-50 bg-black w-screen h-screen">
        <MouseEffectScene />
      </div>

      {/* overlay */}
      <div
        className={`fixed inset-0 -z-10 transition-colors duration-700 
        ${theme === 'dark' ? 'bg-overlay-dark' : 'bg-overlay-blend mix-blend-difference'}`}
      />
      <div className={theme === 'light' ? 'fixed inset-0 -z-10 bg-overlay duration-700' : 'hidden'} />

      <BrowserRouter>
        <ScrollReset />
        <div className="hidden pointer-fine:block">
          <Cursor />
        </div>

        <header>
          {/* navigation */}
          <div className="fixed top-0 left-0 lg:top-[12vh] lg:left-[3vw] z-50">
            <Navigation />
          </div>

          <div className="fixed top-[clamp(3.5rem,7vh,10rem)] left-1/2 -translate-x-1/2 landscape:top-[clamp(0.8rem,4vh,1rem)] lg:top-[5vh] lg:right-[3vw] lg:left-auto lg:translate-x-0 z-50 flex flex-row items-center gap-4">
            <ToggleLanguage />
            <ToggleTheme />
          </div>
        </header>

        <div style={{ display: 'grid' }}>
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={language}
              style={{ gridColumn: 1, gridRow: 1 }}
              initial={{ opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(4px)', pointerEvents: 'none' }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <AnimatedRoutes />
            </motion.div>
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const { setCursorType } = useCursor();

  return (
    <AnimatePresence mode="wait" onExitComplete={() => setCursorType('default')}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/Works" element={<Works />} />
        <Route path="/Works/:id" element={<WorkDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};
