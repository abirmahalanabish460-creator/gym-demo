import { CheckCircle } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '$49',
    features: ['Access to all gym equipment', 'Locker room access', '1 Group class per week', 'Personal trainer'],
    disabledFrom: 3,
    highlighted: false,
  },
  {
    name: 'Standard',
    price: '$89',
    features: ['Access to all gym equipment', 'Locker room & Sauna access', 'Unlimited group classes', '1 PT Session per month'],
    disabledFrom: -1,
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '$149',
    features: ['All Standard features', 'Unlimited PT Sessions', 'Monthly Body Analysis', 'Custom Nutrition Plan'],
    disabledFrom: -1,
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative bg-darker z-10">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 anim-fade-up">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-gradient">
            Flexible Membership Plans
          </h2>
          <p className="text-muted text-lg font-light">Select the tier that aligns with your ultimate goals.</p>
        </div>

        {/* Cards */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          {plans.map((plan, idx) => {
            if (plan.highlighted) {
              return (
                <div
                  key={plan.name}
                  className="relative w-full lg:w-1/3 rounded-5xl p-[1px] bg-gradient-to-b from-accent to-dark anim-fade-up lg:-translate-y-4"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="absolute -top-4 inset-x-0 flex justify-center z-10">
                    <span className="bg-accent text-dark font-bold text-xs uppercase px-4 py-1.5 rounded-full tracking-wider">
                      Most Popular
                    </span>
                  </div>
                  <div className="bg-darkSecondary w-full h-full rounded-5xl p-8 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-accent opacity-20 blur-3xl rounded-full pointer-events-none" />
                    <h3 className="text-xl font-heading font-bold text-accent mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-5xl font-bold font-heading text-white">{plan.price}</span>
                      <span className="text-muted">/ month</span>
                    </div>
                    <ul className="space-y-4 mb-8 relative z-10">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 text-white">
                          <CheckCircle className="w-5 h-5 text-accent" /> {f}
                        </li>
                      ))}
                    </ul>
                    <a href="#" className="btn-solid w-full block text-center py-3 rounded-full shadow-lg shadow-accent/20">
                      Get Started
                    </a>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={plan.name}
                className="glass-card w-full lg:w-1/3 rounded-5xl p-8 anim-fade-up"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <h3 className="text-xl font-heading font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold font-heading text-white">{plan.price}</span>
                  <span className="text-muted">/ month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((f, fi) => (
                    <li key={f} className={`flex items-center gap-3 ${fi >= plan.disabledFrom && plan.disabledFrom !== -1 ? 'text-muted/30' : 'text-muted'}`}>
                      <CheckCircle className={`w-5 h-5 ${fi >= plan.disabledFrom && plan.disabledFrom !== -1 ? '' : 'text-accent'}`} /> {f}
                    </li>
                  ))}
                </ul>
                <a href="#" className="btn-outline w-full block text-center py-3 rounded-full">
                  Get Started
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
