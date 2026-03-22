import { useState, useEffect } from 'react';
import { Activity, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#programs', label: 'Programs' },
    { href: '#trainers', label: 'Coaches' },
    { href: '#about', label: 'About' },
  ];

  return (
    <nav className="fixed top-0 w-full z-40 transition-all duration-300 py-4">
      <div
        className={`container mx-auto px-6 max-w-7xl flex justify-between items-center rounded-2xl p-2 transition-all duration-300 ${
          scrolled ? 'glass-nav px-8' : ''
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-2xl font-heading font-bold text-white group">
          <Activity className="text-accent group-hover:rotate-[15deg] transition-transform duration-300" />
          Fitness<span className="text-accent">Hub</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-white hover:text-accent transition-colors duration-200">
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a href="#pricing" className="btn-solid px-6 py-2.5 rounded-full text-sm inline-block">
            Contact
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-nav mt-2 mx-6 rounded-2xl p-6 flex flex-col gap-4 animate-[fadeIn_0.2s_ease]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white hover:text-accent transition-colors text-lg"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#pricing" className="btn-solid px-6 py-3 rounded-full text-sm text-center mt-2" onClick={() => setMobileOpen(false)}>
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
