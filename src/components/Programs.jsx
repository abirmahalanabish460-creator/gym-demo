import { ChevronRight, ArrowRight } from 'lucide-react';

const programs = [
  {
    title: 'Beginner Bootcamp',
    desc: 'Master the fundamentals of lifting, conditioning, and nutrition.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
    level: 'Beginner',
  },
  {
    title: 'Strength & Conditioning',
    desc: 'A periodized program to maximize core strength and athletic power.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
    level: 'Advanced',
  },
  {
    title: 'Fat Burning HIIT',
    desc: 'High-intensity interval training designed to burn calories and increase VO2 Max.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop',
    level: 'All Levels',
    objectPosition: 'top',
  },
  {
    title: 'Yoga & Flexibility',
    desc: 'Enhance mobility, joint health, and deep fascia recovery.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop',
    level: 'Recovery',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-darker relative z-10">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 anim-fade-up">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-gradient">
              Tailored Programs for Every Level
            </h2>
            <p className="text-muted text-lg font-light">
              Engineered workflows strictly targeted for maximum biological output.
            </p>
          </div>
          <a href="#" className="text-accent hover:text-white flex items-center gap-2 font-semibold transition-colors">
            See All Programs <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p, i) => (
            <div
              key={p.title}
              className="glass-card rounded-4xl overflow-hidden group cursor-pointer flex flex-col anim-fade-up"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={p.image}
                  alt={p.title}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    p.objectPosition ? `object-${p.objectPosition}` : ''
                  }`}
                />
                <div className="absolute inset-0 bg-dark/30 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-4 right-4 bg-dark/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {p.level}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-heading mb-2 text-white">{p.title}</h3>
                <p className="text-sm text-muted mb-6 flex-grow">{p.desc}</p>
                <a href="#" className="text-accent font-semibold inline-flex items-center gap-2 text-sm group-hover:underline">
                  Learn More <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
