import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Michael R.',
    role: 'Member for 1 Year',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=250&auto=format&fit=crop',
    text: '"The environment here is unlike any other gym. The trainers actually care about your form, and the equipment is top tier. Down 20lbs and stronger than ever."',
  },
  {
    name: 'Sarah L.',
    role: 'Premium Member',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=250&auto=format&fit=crop',
    text: '"I thought I knew how to train until I joined FitnessHub. The personalized plans completely reshaped my approach to conditioning."',
  },
  {
    name: 'James D.',
    role: 'Powerlifter',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=250&auto=format&fit=crop',
    text: '"Zero egos, perfect lighting, and machines that are always maintained. This is the ultimate sanctuary for true athletes."',
  },
];

export default function Testimonials() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 350, behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-darker relative border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-16 anim-fade-up">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            What Our Members Say
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div ref={scrollRef} className="flex overflow-x-auto gap-6 pb-8 hide-scroll snap-x snap-mandatory pt-2">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="min-w-[320px] md:min-w-[400px] glass-card p-8 rounded-5xl snap-start anim-fade-up"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-8 italic text-lg line-clamp-4">{r.text}</p>
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10">
                  <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white font-heading">{r.name}</h4>
                  <p className="text-xs text-muted uppercase tracking-wider">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
