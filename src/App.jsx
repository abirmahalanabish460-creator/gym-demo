import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import About from './components/About';
import Programs from './components/Programs';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [preloaderFinished, setPreloaderFinished] = useState(false);

  useEffect(() => {
    // We only want the initial Hero entrance to trigger AFTER the preloader
    // is completely finished sliding out.
    if (!preloaderFinished) return;

    const ctx = gsap.context(() => {
      // Hero stagger animation — fromTo for StrictMode safety
      const heroEls = document.querySelectorAll('.hero-el');
      gsap.fromTo(
        heroEls,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.3, // Slight delay after preloader unmounts
        }
      );

      // Scroll-triggered fade-up
      const fadeUps = document.querySelectorAll('.anim-fade-up');
      fadeUps.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
          }
        );
      });
    });

    return () => ctx.revert();
  }, [preloaderFinished]);

  return (
    <>
      <div className="noise-bg" />

      {/* Render Preloader on top of everything until it finishes */}
      {!preloaderFinished && (
        <Preloader onComplete={() => setPreloaderFinished(true)} />
      )}

      {/* Main app content stays in the DOM so the preloader can reveal it as it slides up */}
      <Navbar />
      <Hero />
      <Trainers />
      <Pricing />
      <About />
      <Programs />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
