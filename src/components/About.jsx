import { Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative anim-fade-up">
            <div className="relative w-full aspect-[4/5] rounded-5xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop"
                alt="Transformation"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-dark/40 group-hover:bg-dark/20 transition-colors duration-500" />
              <div className="absolute bottom-8 left-8 right-8 bg-dark/60 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-heading font-bold text-white italic">
                  "Transform Yourself"
                </h3>
                <p className="text-sm border-l-2 border-accent pl-4 mt-3 text-gray-300">
                  The human body is an instrument, not an ornament. Forge it with purpose.
                </p>
              </div>
            </div>
            {/* Decorative ring */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-accent/30 rounded-full border-dashed animate-[spin_10s_linear_infinite] z-[-1]" />
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2 space-y-6 anim-fade-up" style={{ transitionDelay: '150ms' }}>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
              A Sanctuary For <span className="text-accent italic">Discipline</span>
            </h2>
            <p className="text-lg text-muted font-light leading-relaxed">
              At FitnessHub, we believe that fitness is a daily commitment to excellence. We don't just supply equipment; we supply an ecosystem designed to completely disrupt average results.
            </p>
            <p className="text-lg text-muted font-light leading-relaxed pb-4">
              Our philosophy involves treating the human physical structure like software—always updating, always optimizing. Join us to experience high-intensity discipline merged with recovery science.
            </p>
            <a href="#pricing" className="btn-solid px-8 py-4 rounded-full text-lg inline-flex items-center gap-2">
              Transform Yourself <Zap className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
