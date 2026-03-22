import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="relative rounded-6xl overflow-hidden bg-darkSecondary border border-white/10 p-12 md:p-20 text-center anim-fade-up">
          {/* Inner glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent opacity-50" />

          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-6 relative z-10">
            Get Started With Your <br />
            <span className="text-accent italic">Fitness Journey Today</span>
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto mb-10 relative z-10 font-light">
            Join an elite community and experience the highest standard of physical conditioning. No excuses.
          </p>
          <div className="relative z-10">
            <a href="#pricing" className="btn-solid px-10 py-5 rounded-full text-xl inline-flex items-center gap-2">
              Join Now <ArrowRight className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
