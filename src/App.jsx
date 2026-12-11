import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Layout from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Features = lazy(() => import('./pages/Features'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetails = lazy(() => import('./pages/BlogDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const Help = lazy(() => import('./pages/Help'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));

const PAGE_META = {
  '/': { title: 'AI-POWERED REAL STATE METASEARCH ENGINE' },
  '/about': {
    title: 'About Us | SpeddyProp — AI-Powered Real Estate Metasearch',
    page: 'about',
  },
  '/features': {
    title: 'Features | SpeddyProp — Smart Mobile Property Search',
    page: 'features',
  },
  '/how-it-works': {
    title: 'How It Works | SpeddyProp — Find, Match & Move',
    page: 'how-it-works',
  },
  '/blog': {
    title: 'Blog | SpeddyProp — Real Estate Guides & Moving Tips',
    page: 'blog',
  },
  '/blog-details': {
    title: 'How to Compare Properties | SpeddyProp Blog',
    page: 'blog-details',
  },
  '/contact': {
    title: 'Contact Us | SpeddyProp — Get in Touch',
    page: 'contact',
  },
  '/help': {
    title: 'Help Centre | SpeddyProp — Frequently Asked Questions',
    page: 'help',
  },
  '/privacy': {
    title: 'Privacy Policy | SpeddyProp',
    page: 'privacy',
  },
  '/terms': {
    title: 'Terms of Service | SpeddyProp',
    page: 'terms',
  },
};

console.log("10/12/2026","5:55pm");


function PageEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = PAGE_META[pathname] || PAGE_META['/'];
    document.title = meta.title;
    if (meta.page) {
      document.body.dataset.page = meta.page;
    } else {
      delete document.body.dataset.page;
    }

    window.scrollTo(0, 0);
    window.gsap = gsap;
    window.ScrollTrigger = ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (typeof window.initSpeddyProp === 'function') {
      window.initSpeddyProp();
      return;
    }

    const existing = document.querySelector('script[data-speddyprop-script="1"]');
    if (existing) return;

    const script = document.createElement('script');
    script.src = '/assets/js/script.js';
    script.async = true;
    script.dataset.speddypropScript = '1';
    script.onload = () => {
      if (typeof window.initSpeddyProp === 'function') {
        window.initSpeddyProp();
      }
    };
    document.body.appendChild(script);
  }, [pathname]);

  return null;
}

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setIsVisible(scrollTop > 300);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      className={`back-to-top${isVisible ? ' is-visible' : ''}`}
      id="backToTop"
      aria-label="Back to top"
      onClick={handleClick}
    >
      <i className="fa-solid fa-arrow-up" aria-hidden="true" />
    </button>
  );
}

function App() {
  return (
    <BrowserRouter basename="/">
      <PageEffects />
      {/* Logo mark (temporary SVG recreation of the SpeddyProp logo; swap for the real logo file when ready) */}
      <svg className="hidden-svg" aria-hidden="true" focusable="false">
        <symbol id="sp-mark" viewBox="0 0 100 100">
          <path
            d="M46 20H30Q18 20 18 31Q18 42 30 42H42Q54 42 54 53Q54 64 42 64H18"
            fill="none"
            stroke="#ffb400"
            strokeWidth={13}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M56 20H72Q86 20 86 33Q86 46 72 46H64V72"
            fill="none"
            stroke="#0c2c7a"
            strokeWidth={13}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M34 80L52 63L70 80"
            fill="none"
            stroke="#153a96"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x={47} y={82} width={10} height={10} rx="1.5" fill="#ffb400" />
        </symbol>
      </svg>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog-details" element={<BlogDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/help" element={<Help />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Route>
        </Routes>
      </Suspense>
      <BackToTop />
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="toast-note" id="toastNote" role="status" aria-live="polite" />
    </BrowserRouter>
  );
}

export default App;