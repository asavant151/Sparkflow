import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import ScrollToTop from './components/ScrollToTop';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Blogs = lazy(() => import('./pages/Blogs'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));

// Lenis Scroll Setup
const ScrollWrapper = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Scroll to top on route change
    window.scrollTo(0, 0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, [location.pathname]);

  return <>{children}</>;
};

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <Router>
      {loading && <Loader setLoading={setLoading} />}
      
      <Cursor />
      <div className="noise-overlay" />
      
      {!loading && (
        <>
          <Navbar />
          <ScrollToTop />
          <ScrollWrapper>
            <main>
              <Suspense fallback={<div className="h-screen w-full bg-primary flex items-center justify-center text-white font-bold text-4xl">SPARKFLOWS.</div>}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/service/:id" element={<ServiceDetail />} />
                  <Route path="/blogs" element={<Blogs />} />
                  <Route path="/blog/:id" element={<BlogDetail />} />
                </Routes>
              </Suspense>
            </main>
          </ScrollWrapper>
          <Footer />
        </>
      )}
    </Router>
  );
}

export default App;
