import React, { useState } from 'react';
import { Sparkles, Send, Facebook, Twitter, Instagram, Linkedin, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900 pt-16 pb-12 relative overflow-hidden font-sans">
      
      {/* Background flare */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div 
              onClick={() => onNavigate('hero')} 
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <div className="p-2 bg-rose-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-wider text-white">
                  SAFESTEP <span className="text-rose-500">AI</span>
                </span>
                <span className="block text-[10px] font-medium tracking-widest text-zinc-600 uppercase -mt-1">
                  Premium Mobility
                </span>
              </div>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              "Walk with Confidence. Live with Safety." <br />
              Dedicated to helping elderly individuals maintain independence, safety, and dignity through advanced AI technology.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="p-2 bg-zinc-900 hover:bg-rose-600 text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
              Explore SafeStep
            </h4>
            <ul className="space-y-2.5 text-xs">
              {([
                { name: 'Core Features', id: 'features' },
                { name: 'Customization Studio', id: 'customize' },
                { name: 'Futuristic Vision 2031', id: 'tech' },
                { name: 'Mobile App Companion', id: 'app' },
                { name: 'Product Pricing Tiers', id: 'pricing' },
                { name: 'Help & FAQ Panel', id: 'faq' },
              ] as const).map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-rose-500 transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Legal details */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
              Support & Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-500">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-rose-500 shrink-0" />
                <span>support@safestepai.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-rose-500 shrink-0" />
                <span>1-800-88-SAFE (7233)</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Kuala Lumpur Center, Malaysia</span>
              </li>
              <li className="pt-2">
                <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-rose-500 block">Privacy Policy</a>
              </li>
              <li>
                <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-rose-500 block">Terms & Conditions</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
              Newsletter Subscription
            </h4>
            <p className="text-xs text-zinc-500 leading-normal">
              Subscribe to stay updated with monthly health articles, product developments, and exclusive discounts.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/40 border border-emerald-900/40 text-emerald-400 rounded-xl text-center text-xs">
                <span>✓ Successfully Subscribed!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-zinc-900 border border-zinc-850 px-3 py-2 rounded-xl text-xs placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-rose-500 text-white flex-1"
                />
                <button
                  type="submit"
                  className="p-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="flex items-center space-x-1.5 text-[10px] text-zinc-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>We never spam or sell your personal address.</span>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright details */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-600 space-y-4 sm:space-y-0">
          <span>&copy; 2026 SafeStep AI. All Rights Reserved.</span>
          <div className="flex space-x-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-rose-500">About Us</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-rose-500">Contact Us</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-rose-500">Privacy Portal</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
