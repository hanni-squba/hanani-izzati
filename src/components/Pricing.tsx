import React from 'react';
import { Check, Star, ShieldAlert, Sparkles, ShoppingCart } from 'lucide-react';
import { CartItem } from '../types';

interface PricingProps {
  onAddDefaultToCart: (editionId: 'black' | 'gold' | 'wood' | 'pro', name: string, price: number) => void;
  onScrollToCustomize: () => void;
}

export default function Pricing({ onAddDefaultToCart, onScrollToCustomize }: PricingProps) {
  const tiers = [
    {
      id: 'essential',
      name: 'Essential Edition',
      price: 499,
      tagline: 'Reliable Everyday Support',
      desc: 'High-strength silver aluminum cane focusing on essential protection and support.',
      features: [
        '9-Axis AI Fall Detection (Basic)',
        'Built-in 105dB local Emergency Alarm',
        'Built-in bright LED Night Light',
        'Standard non-slip rubber footing base',
        'Ergonomic soft polymer grip',
        '4 Days active battery life',
      ],
      notIncluded: [
        'Live Caregiver GPS Location Tracking',
        'Handle heart rate & health monitors',
        'Kinetic energy self-charging strides',
        'Active gyroscopic self-balancing assist',
      ],
      cta: 'Buy Essential Edition',
      popular: false,
    },
    {
      id: 'premium',
      name: 'Premium Edition',
      price: 799,
      tagline: 'Comprehensive AI Protection',
      desc: 'Our most popular setup. Crafted in beautiful Rose Gold or Matte Black carbon fiber.',
      features: [
        'Advanced Predictive AI Fall Detection',
        'Live Caregiver GPS Location Tracking',
        'Handle Bio-Sensor Health Monitoring',
        'LED Light + Voice Commands Support',
        'Customizable LED Halo Glow sequence',
        'Choice of premium collar colors',
        '7 Days robust battery life',
      ],
      notIncluded: [
        'Kinetic energy self-charging strides',
        'Active gyroscopic self-balancing assist',
      ],
      cta: 'Configure & Personalize',
      popular: true,
    },
    {
      id: 'pro',
      name: 'SafeStep AI Pro',
      price: 1199,
      tagline: 'Ultimate Future Tech',
      desc: 'The peak of assistive technology. Aerospace-grade titanium with autonomous balance controls.',
      features: [
        'Autonomous Gyroscopic Self-Balancing Assist',
        'Kinetic stride self-charging inductors',
        'All Premium Edition safety features',
        'Premium full-grain Tuscan leather handgrip',
        'Complimentary laser-engraved shaft',
        'Emergency satellite-ground GPS redundancy',
        '14 Days massive battery runtime',
      ],
      notIncluded: [],
      cta: 'Buy AI Pro Edition',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-zinc-50 dark:bg-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-widest block">
            Transparent Investment
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Choose Your <span className="text-rose-600">SafeStep</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Invest in safety, confidence, and peace of mind for yourself or your parents. Select the perfect tier for your mobility requirements.
          </p>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between border relative transition-all duration-300 ${
                tier.popular
                  ? 'bg-white dark:bg-zinc-950 border-rose-500 shadow-xl shadow-rose-500/5 md:-translate-y-4 ring-2 ring-rose-500/10'
                  : 'bg-white dark:bg-zinc-950 border-zinc-200/60 dark:border-zinc-800/60 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              {/* Popular Ribbon badge */}
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-rose-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                  <Star className="w-3 h-3 fill-current" />
                  <span>Highly Recommended</span>
                </div>
              )}

              <div className="space-y-6">
                {/* Header info */}
                <div>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider block">
                    {tier.tagline}
                  </span>
                  <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mt-1">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed h-10">
                    {tier.desc}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-baseline">
                  <span className="font-display text-4xl font-extrabold text-zinc-900 dark:text-white">
                    RM {tier.price}
                  </span>
                  <span className="text-zinc-400 text-xs font-semibold ml-2">one-time payment</span>
                </div>

                {/* Feature List */}
                <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">
                    What's Included:
                  </span>
                  <ul className="space-y-2.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start space-x-2.5 text-xs text-zinc-600 dark:text-zinc-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                    
                    {/* Exclusions */}
                    {tier.notIncluded.map((feat) => (
                      <li key={feat} className="flex items-start space-x-2.5 text-xs text-zinc-400 line-through decoration-zinc-300 dark:decoration-zinc-800">
                        <span className="w-4 h-4 text-zinc-300 dark:text-zinc-800 shrink-0 mt-0.5 font-bold">×</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                {tier.id === 'premium' ? (
                  <button
                    onClick={onScrollToCustomize}
                    className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg shadow-rose-600/15 cursor-pointer transition-all flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{tier.cta}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (tier.id === 'essential') {
                        onAddDefaultToCart('black', 'SafeStep Essential Cane', 499);
                      } else {
                        onAddDefaultToCart('wood', 'SafeStep Pro Titanium Cane', 1199);
                      }
                    }}
                    className="w-full py-3.5 bg-zinc-950 dark:bg-zinc-900 text-white hover:bg-rose-600 dark:hover:bg-rose-600 font-bold rounded-xl cursor-pointer transition-all flex items-center justify-center space-x-2 border border-zinc-800"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>{tier.cta}</span>
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
