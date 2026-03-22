import { Activity, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#000000] pt-20 pb-10 border-t border-white/5 relative z-10 rounded-t-6xl">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:pr-8">
            <a href="#" className="flex items-center gap-2 text-2xl font-heading font-bold text-white mb-6">
              <Activity className="text-accent" />
              Fitness<span className="text-accent">Hub</span>
            </a>
            <p className="text-muted text-sm font-light leading-relaxed mb-8">
              Precision-engineered space for maximum biological output and physical excellence. We build athletes.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { href: '#home', label: 'Home' },
                { href: '#about', label: 'About Us' },
                { href: '#pricing', label: 'Membership' },
                { href: '#', label: 'Blog' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-muted text-sm hover:text-accent transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6 text-lg">Programs</h4>
            <ul className="space-y-4">
              {['Strength Training', 'HIIT', 'Yoga & Mobility', 'Personal Training'].map((p) => (
                <li key={p}>
                  <a href="#programs" className="text-muted text-sm hover:text-accent transition-colors">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6 text-lg">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted text-sm">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>123 Elite Athlete Ave,<br />Iron City, IC 90210</span>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>join@fitnesshub.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">&copy; 2026 FitnessHub. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs text-muted uppercase tracking-wider font-mono">System Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
