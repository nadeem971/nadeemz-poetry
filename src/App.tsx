import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { AtmosphereBackdrop } from './components/AtmosphereBackdrop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { PoetryArchivePage } from './pages/PoetryArchivePage';
import { PoemReaderPage } from './pages/PoemReaderPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="relative flex min-h-screen flex-col">
            <AtmosphereBackdrop />
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/poetry" element={<PoetryArchivePage />} />
                <Route path="/poems/:slug" element={<PoemReaderPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
