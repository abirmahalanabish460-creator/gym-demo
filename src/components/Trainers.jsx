const trainers = [
  {
    name: 'Marcus Vance',
    role: 'Head of Strength',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop',
    tags: ['Strength', 'Powerlifting'],
  },
  {
    name: 'Elena Rostova',
    role: 'Conditioning Specialist',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2070&auto=format&fit=crop',
    tags: ['Cardio', 'HIIT'],
    objectPosition: 'top',
  },
  {
    name: 'David Chen',
    role: 'Flexibility Coach',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
    tags: ['Mobility', 'Yoga'],
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 relative z-10 bg-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 anim-fade-up">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-gradient">
            Meet Our Expert Trainers
          </h2>
          <p className="text-muted text-lg font-light">
            Industry-leading professionals dedicated to pushing your limits and perfecting your form.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((t, i) => (
            <div
              key={t.name}
              className="glass-card rounded-4xl overflow-hidden group anim-fade-up"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1 ${
                    t.objectPosition ? `object-${t.objectPosition}` : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" />
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {t.tags.map((tag, idx) => (
                    <span
                      key={tag}
                      className={`text-xs px-3 py-1 rounded-full backdrop-blur-md font-medium ${
                        idx === 0
                          ? 'bg-accent/20 text-accent border border-accent/20'
                          : 'bg-white/10 text-white border border-white/10'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold font-heading mb-1 text-white">{t.name}</h3>
                <p className="text-muted text-sm uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
