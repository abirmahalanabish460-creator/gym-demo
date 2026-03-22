import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #000000 0%, #000000e6 35%, #0a0a0aaa 60%, transparent 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0a0a0a 0%, #0a0a0acc 20%, transparent 60%)' }} />
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="max-w-3xl flex flex-col gap-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-darkSecondary/60 border border-white/10 rounded-full px-4 py-1.5 w-fit backdrop-blur-md hero-el">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">Premium Fitness Studio</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-heading font-bold leading-[1.05] text-white hero-el mt-2">
            Unleash Your <br />
            <span className="text-accent italic font-light tracking-tight pr-4">Best Self</span> <br />
            At Our Hub.
          </h1>

          {/* Subtext */}
          <p className="text-lg text-muted max-w-xl leading-relaxed font-light mt-4 hero-el">
            Elevate your potential with elite equipment, tailored programs, and world-class trainers. Redefine your limits in a space built exclusively for greatness.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-8 hero-el">
            <a href="#pricing" className="btn-solid px-8 py-4 rounded-full text-lg flex items-center gap-2">
              Join Now <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#programs" className="btn-outline px-8 py-4 rounded-full text-lg inline-block">
              Explore Programs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
