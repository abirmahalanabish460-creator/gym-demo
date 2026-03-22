import { Dumbbell, Award, Target, Users } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    desc: 'State-of-the-art machines and free weights calibrated for professional athletic use.',
  },
  {
    icon: Award,
    title: 'Certified Trainers',
    desc: 'Elite coaches with proven track records in competitive sports and body transformation.',
  },
  {
    icon: Target,
    title: 'Personalized Plans',
    desc: 'Custom macronutrient algorithms and periodized programming based on your biology.',
  },
  {
    icon: Users,
    title: 'Friendly Environment',
    desc: 'An ego-free ecosystem where focus, respect, and mutual growth are the only currencies.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent opacity-5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 anim-fade-up">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-white">
            Why Choose <span className="text-accent italic">Us?</span>
          </h2>
          <p className="text-muted text-lg font-light">
            The foundational pillars that separate us from typical commercial gyms.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="glass-card p-8 rounded-4xl hover:-translate-y-2 transition-all cursor-default anim-fade-up"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-dark/80 border border-white/10 flex items-center justify-center mb-6 shadow-inner text-accent">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-3 text-white">{f.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
