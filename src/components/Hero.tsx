import React, { useState } from 'react';
import { ArrowRight, Shield, Heart, Sparkles } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  heroImage: string;
}

export default function Hero({ onNavigate, heroImage }: HeroProps) {
  const [activePin, setActivePin] = useState<string | null>(null);

  const pins = [
    {
      id: 'grip',
      x: '45%',
      y: '18%',
      title: 'Smart Health Grip',
      desc: 'Senses heart rate, body temp, and oxygen levels seamlessly.',
    },
    {
      id: 'led',
      x: '38%',
      y: '22%',
      title: 'Adaptive LED Halo',
      desc: 'Illuminates paths automatically under low light conditions.',
    },
    {
      id: 'shaft',
      x: '52%',
      y: '50%',
      title: 'Aerospace Carbon Fiber',
      desc: 'Extremely lightweight (320g) yet ultra durable.',
    },
    {
      id: 'base',
      x: '58%',
      y: '85%',
      title: 'Quad-Grip Terrain Base',
      desc: 'Slip-resistant active sensor base tracks footing metrics.',
    },
  ];

  return (
    <section id="hero" className="relative min-h-screen pt-16 flex flex-col items-center justify-center overflow-hidden bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-12 left-1/4 w-[400px] h-[400px] bg-rose-500/10 dark:bg-rose-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-12 right-1/4 w-[500px] h-[500px] bg-amber-500/10 dark:bg-amber-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text info */}
        <div className="lg:col-span-5 text-center lg:text-left space-y-6 md:space-y-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 border border-rose-600 rounded-full text-[10px] uppercase tracking-widest text-rose-600 font-bold mb-2">
            <span>Future of Independent Living</span>
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-zinc-900 dark:text-white leading-tight">
              Walk with <br className="hidden sm:inline" />
              <span className="font-bold">Confidence.</span>
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              A revolutionary AI-powered mobility companion designed to provide seamless protection, health monitoring, and personalized assistance.
            </p>
          </div>

          {/* Quick Stats Summary */}
          <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-zinc-200/60 dark:border-zinc-800/60 max-w-md mx-auto lg:mx-0">
            <div>
              <span className="block font-display text-2xl font-bold text-zinc-900 dark:text-white">98%</span>
              <span className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400">Fall Accuracy</span>
            </div>
            <div>
              <span className="block font-display text-2xl font-bold text-zinc-900 dark:text-white">7 Days</span>
              <span className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400">Battery Life</span>
            </div>
            <div>
              <span className="block font-display text-2xl font-bold text-zinc-900 dark:text-white">320g</span>
              <span className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400">Ultra-Light Weight</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => onNavigate('customize')}
              className="w-full sm:w-auto px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-rose-600/10 cursor-pointer transition-all duration-300"
            >
              <span>Shop & Customize Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('features')}
              className="w-full sm:w-auto px-8 py-4 bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white font-medium rounded-xl cursor-pointer transition-all duration-300"
            >
              Explore Features
            </button>
          </div>

          <div className="flex items-center justify-center lg:justify-start space-x-6 text-xs text-zinc-500 dark:text-zinc-400 pt-2">
            <span className="flex items-center space-x-1">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span>Certified FDA Safety Device</span>
            </span>
            <span className="flex items-center space-x-1">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Highly Recommended by Clinicians</span>
            </span>
          </div>
        </div>

        {/* Right column: Interactive Cane Showcase */}
        <div className="lg:col-span-7 flex justify-center relative w-full h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] select-none">
          {/* Main Visual Frame */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl dark:shadow-zinc-950">
            <img
              src={heroImage}
              alt="SafeStep AI Cane Master Edition"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />

            {/* Glowing HUD Ring effect in background of cane */}
            <div className="absolute top-1/4 left-1/3 w-[150px] sm:w-[220px] h-[150px] sm:h-[220px] border border-rose-500/20 rounded-full animate-ping pointer-events-none" />
            <div className="absolute top-1/4 left-1/3 w-[150px] sm:w-[220px] h-[150px] sm:h-[220px] border border-rose-500/30 rounded-full animate-pulse-ring pointer-events-none" />

            {/* Dynamic LED Indicator Line on image */}
            <div className="absolute top-[21%] left-[38.2%] w-4 h-4 rounded-full bg-rose-500 glow-led-red animate-pulse pointer-events-none" />

            {/* Hover pins over the image */}
            {pins.map((pin) => (
              <div
                key={pin.id}
                className="absolute z-20 transition-all duration-300"
                style={{ left: pin.x, top: pin.y }}
              >
                <button
                  onMouseEnter={() => setActivePin(pin.id)}
                  onMouseLeave={() => setActivePin(null)}
                  onClick={() => setActivePin(activePin === pin.id ? null : pin.id)}
                  className="w-8 h-8 rounded-full bg-zinc-900/90 dark:bg-white/90 text-white dark:text-zinc-900 flex items-center justify-center shadow-lg cursor-pointer border border-white/50 dark:border-zinc-950/20 hover:scale-110 active:scale-95 transition-all"
                  aria-label={pin.title}
                >
                  <span className="w-2.5 h-2.5 bg-rose-600 rounded-full animate-ping absolute" />
                  <span className="w-2.5 h-2.5 bg-rose-600 rounded-full" />
                </button>

                {/* Popover */}
                {(activePin === pin.id) && (
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-10 w-48 sm:w-56 p-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 text-left pointer-events-none">
                    <h4 className="font-display font-bold text-xs text-zinc-900 dark:text-white uppercase tracking-wider mb-1">
                      {pin.title}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-zinc-600 dark:text-zinc-400 leading-snug">
                      {pin.desc}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Interactive instruction tag */}
          <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/80 backdrop-blur-md text-white text-[11px] sm:text-xs py-2 px-4 rounded-xl flex items-center justify-between border border-zinc-800">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Interactive Product Showcase
            </span>
            <span className="text-zinc-400">Hover or tap on points to explore</span>
          </div>
        </div>
      </div>
    </section>
  );
}
