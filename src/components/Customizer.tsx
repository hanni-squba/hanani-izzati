import React, { useState } from 'react';
import { Sparkles, Check, HeartHandshake, HelpCircle } from 'lucide-react';
import { CustomCaneConfig, CartItem } from '../types';

interface CustomizerProps {
  onAddToCart: (item: Omit<CartItem, 'id' | 'quantity'>) => void;
  blackUserImg: string;
  goldUserImg: string;
  woodUserImg: string;
}

export default function Customizer({
  onAddToCart,
  blackUserImg,
  goldUserImg,
  woodUserImg,
}: CustomizerProps) {
  // Config state
  const [edition, setEdition] = useState<'black' | 'gold' | 'wood'>('black');
  const [accentColor, setAccentColor] = useState<string>('#9E7E66'); // Rose gold tone or others
  const [ledColor, setLedColor] = useState<string>('#f43f5e'); // rose color
  const [ledMode, setLedMode] = useState<'solid' | 'pulse' | 'rainbow' | 'off'>('solid');
  const [handleMaterial, setHandleMaterial] = useState<'leather' | 'wood' | 'ergonomic'>('ergonomic');
  const [engraving, setEngraving] = useState<string>('');

  // Accent options
  const accentOptions = [
    { name: 'Rose Gold', color: '#B78C74' },
    { name: 'Chrome Silver', color: '#D4D4D8' },
    { name: 'Matte Charcoal', color: '#27272A' },
    { name: 'Brushed Brass', color: '#CA8A04' },
    { name: 'Cobalt Blue', color: '#2563EB' },
    { name: 'Ruby Red', color: '#DC2626' },
  ];

  // LED colors
  const ledOptions = [
    { name: 'Aurora Rose', color: '#f43f5e' },
    { name: 'Cyber Blue', color: '#3b82f6' },
    { name: 'Emerald Safety', color: '#10b981' },
    { name: 'Warm Amber', color: '#f59e0b' },
    { name: 'Amethyst Purple', color: '#a855f7' },
    { name: 'Rainbow Glow', color: 'rainbow' },
  ];

  const handleOptions = [
    { id: 'ergonomic', name: 'Ergonomic Matte Grip', price: 0, desc: 'Eco-safe soft medical-grade non-slip polymer.' },
    { id: 'leather', name: 'Full-Grain Leather Wrapped', price: 80, desc: 'Stitched breathable brown Tuscan leather (+RM80).' },
    { id: 'wood', name: 'Hand-carved English Walnut', price: 120, desc: 'Classic real premium hardwood styling (+RM120).' },
  ];

  // Base prices
  const basePrices = {
    black: 799, // Matte Black Premium
    gold: 799,  // Rose Gold Edition
    wood: 849,  // Premium Wood Edition has premium base
  };

  const currentBasePrice = basePrices[edition];
  const handleExtra = handleOptions.find(o => o.id === handleMaterial)?.price || 0;
  const engravingExtra = engraving.trim() !== '' ? 30 : 0;
  const totalPrice = currentBasePrice + handleExtra + engravingExtra;

  const handleAddToCart = () => {
    const config: CustomCaneConfig = {
      edition,
      accentColor,
      ledColor,
      ledMode,
      handleMaterial,
      engraving,
    };

    let editionName = 'SafeStep Premium Edition';
    if (edition === 'black') editionName = 'SafeStep Matte Black Edition';
    if (edition === 'gold') editionName = 'SafeStep Rose Gold Luxury Edition';
    if (edition === 'wood') editionName = 'SafeStep Classic Premium Wood Edition';

    onAddToCart({
      edition,
      name: editionName,
      price: totalPrice,
      config,
    });
  };

  // Get matching lifestyle image
  const getLifestyleImage = () => {
    if (edition === 'black') return blackUserImg;
    if (edition === 'gold') return goldUserImg;
    return woodUserImg;
  };

  const getLifestyleName = () => {
    if (edition === 'black') return 'Edward, 72 (Matte Black Edition)';
    if (edition === 'gold') return 'Eleanor, 68 (Rose Gold Edition)';
    return 'Dr. Robert, 75 (Premium Wood Edition)';
  };

  return (
    <section id="customize" className="py-24 bg-zinc-50 dark:bg-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-widest block">
            Customization Studio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            One Cane. <span className="text-rose-600">Your Style.</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Hand-tailor your SafeStep AI Cane to perfectly match your aesthetic and comfort preferences. Experience luxury technology crafted around you.
          </p>
        </div>

        {/* Studio Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Cane Visualizer & Outfit Preview */}
          <div className="lg:col-span-6 space-y-8 lg:sticky lg:top-24">
            
            {/* Interactive Canvas/SVG Cane representation */}
            <div className="relative h-[480px] bg-white dark:bg-zinc-950 border border-zinc-200/60 dark:border-zinc-800/60 rounded-3xl overflow-hidden shadow-xl flex items-center justify-center">
              
              {/* Background HUD elements */}
              <div className="absolute top-6 left-6 text-left">
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest block font-bold">Studio Preview</span>
                <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">SafeStep AI Mk. III</span>
              </div>

              {/* Dynamic Price Tag */}
              <div className="absolute top-6 right-6 px-4 py-1.5 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 rounded-full shadow-lg text-sm font-bold">
                RM {totalPrice}
              </div>

              {/* Dynamic Engraving Preview Label */}
              {engraving.trim() !== '' && (
                <div className="absolute bottom-16 px-4 py-1.5 bg-zinc-100 dark:bg-zinc-900 rounded-lg text-[11px] font-mono border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 max-w-xs text-center truncate">
                  Engraved: <span className="text-rose-600 font-bold font-sans italic">"{engraving}"</span>
                </div>
              )}

              {/* Vector Cane Drawing with Dynamic Color Bindings */}
              <div className="relative w-72 h-full flex items-center justify-center pt-8">
                <svg className="w-full h-[360px]" viewBox="0 0 200 400" fill="none">
                  
                  {/* Dynamic LED Glow light around handle neck */}
                  {ledMode !== 'off' && (
                    <circle 
                      cx="93" 
                      cy="120" 
                      r="16" 
                      fill={ledColor === 'rainbow' ? '#ca8a04' : ledColor} 
                      opacity="0.35" 
                      className={`${ledMode === 'pulse' ? 'animate-pulse' : ''} ${ledColor === 'rainbow' ? 'animate-pulse-ring' : ''}`}
                    />
                  )}

                  {/* Handle base shape */}
                  {/* Ergonomic / Leather / Wood visual changes */}
                  <path 
                    d="M 50,105 C 50,85 150,85 150,105 L 145,115 C 135,110 80,110 55,115 Z" 
                    fill={handleMaterial === 'wood' ? '#854d0e' : handleMaterial === 'leather' ? '#7c2d12' : '#27272a'} 
                    stroke="#18181b" 
                    strokeWidth="1.5"
                  />
                  
                  {/* Metallic accent ring below grip */}
                  <rect 
                    x="90" 
                    y="114" 
                    width="10" 
                    height="8" 
                    fill={accentColor} 
                    stroke="#18181b" 
                    strokeWidth="1"
                    rx="1"
                  />

                  {/* Smart OLED screen panel on handle neck */}
                  <rect x="88" y="125" width="14" height="24" rx="2" fill="#09090b" stroke="#3f3f46" strokeWidth="1" />
                  
                  {/* Glow dot representing night light */}
                  <circle cx="95" cy="133" r="3" fill={ledColor === 'rainbow' ? '#a855f7' : ledColor} />

                  {/* Main Cane Shaft */}
                  {/* Black Carbon, Rose Gold, Premium Wood styling */}
                  <rect 
                    x="92" 
                    y="138" 
                    width="6" 
                    height="195" 
                    fill={edition === 'black' ? '#18181b' : edition === 'gold' ? '#c89d7c' : '#78350f'} 
                    rx="1" 
                  />

                  {/* Custom Engraving written vertically on the shaft */}
                  {engraving.trim() !== '' && (
                    <g transform="translate(93, 240) rotate(-90)">
                      <text 
                        x="0" 
                        y="-4" 
                        fill={edition === 'black' ? '#ffffff' : '#18181b'} 
                        fontSize="6" 
                        fontFamily="monospace"
                        fontWeight="bold"
                        letterSpacing="1"
                        textAnchor="middle"
                        opacity="0.85"
                      >
                        {engraving.slice(0, 15).toUpperCase()}
                      </text>
                    </g>
                  )}

                  {/* LED glow line strip on shaft */}
                  {ledMode !== 'off' && (
                    <rect 
                      x="94.5" 
                      y="160" 
                      width="1" 
                      height="50" 
                      fill={ledColor === 'rainbow' ? '#f43f5e' : ledColor} 
                      className={`${ledMode === 'pulse' ? 'animate-pulse' : ''}`}
                    />
                  )}

                  {/* Lower collar metallic ring */}
                  <rect 
                    x="91.5" 
                    y="333" 
                    width="7" 
                    height="8" 
                    fill={accentColor} 
                    stroke="#18181b" 
                    strokeWidth="1"
                  />

                  {/* Smart Footing base */}
                  <path 
                    d="M 80,341 L 110,341 L 115,355 L 75,355 Z" 
                    fill="#27272a" 
                    stroke="#18181b" 
                    strokeWidth="1.5" 
                  />
                  <rect x="74" y="355" width="42" height="6" rx="2" fill="#18181b" />

                </svg>
              </div>

              {/* Interactive Info Tag */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] text-zinc-500">
                <span>⚡ Real-Time Render</span>
                <span>Active LED: <strong className="uppercase" style={{ color: ledColor !== 'rainbow' ? ledColor : '#a855f7' }}>{ledColor === 'rainbow' ? 'Rainbow' : ledColor}</strong></span>
              </div>
            </div>

            {/* Lifestyle "Match with Outfits" Showcase (Elderly Users confident in daily life) */}
            <div className="bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50">
              <h4 className="font-display font-bold text-sm text-zinc-900 dark:text-white mb-4 flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-rose-500" />
                <span>Confidently Styled in Daily Life</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 h-44 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-850">
                  <img
                    src={getLifestyleImage()}
                    alt={getLifestyleName()}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <span className="text-[10px] bg-rose-500/10 text-rose-600 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    Our SafeStep Family
                  </span>
                  <p className="font-display font-bold text-zinc-900 dark:text-white text-sm">
                    {getLifestyleName()}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 italic">
                    {edition === 'black' && '"My SafeStep is incredibly stylish. Wearing a charcoal suit, it blends right in as a premium luxury accessory."'}
                    {edition === 'gold' && '"It looks gorgeous and elegant. Everywhere I walk, I feel highly confident. It is a work of beautiful design."'}
                    {edition === 'wood' && '"The wooden grip feels wonderfully warm and natural, combined with advanced smart alerts. Our family finally has complete peace of mind."'}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Configuration Panel */}
          <div className="lg:col-span-6 space-y-8 bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-sm">
            
            {/* 1. Base Editions */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">
                Step 1: Choose Base Edition
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Matte Black */}
                <button
                  onClick={() => {
                    setEdition('black');
                    setAccentColor('#27272A');
                  }}
                  className={`p-4 rounded-xl text-left border cursor-pointer transition-all ${
                    edition === 'black'
                      ? 'border-zinc-900 dark:border-white bg-zinc-50 dark:bg-zinc-900 ring-2 ring-zinc-900/10'
                      : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50'
                  }`}
                >
                  <span className="block font-bold text-xs text-zinc-900 dark:text-white mb-1">Matte Black</span>
                  <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight mb-2">Elegant and modern.</span>
                  <span className="block font-bold text-xs text-zinc-900 dark:text-white">RM 799</span>
                </button>

                {/* Rose Gold */}
                <button
                  onClick={() => {
                    setEdition('gold');
                    setAccentColor('#B78C74');
                  }}
                  className={`p-4 rounded-xl text-left border cursor-pointer transition-all ${
                    edition === 'gold'
                      ? 'border-rose-500 dark:border-rose-400 bg-rose-50/20 dark:bg-rose-950/20 ring-2 ring-rose-500/10'
                      : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50'
                  }`}
                >
                  <span className="block font-bold text-xs text-zinc-900 dark:text-white mb-1">Rose Gold</span>
                  <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight mb-2">Luxury & premium looks.</span>
                  <span className="block font-bold text-xs text-zinc-900 dark:text-white">RM 799</span>
                </button>

                {/* Wood */}
                <button
                  onClick={() => {
                    setEdition('wood');
                    setAccentColor('#CA8A04');
                  }}
                  className={`p-4 rounded-xl text-left border cursor-pointer transition-all ${
                    edition === 'wood'
                      ? 'border-amber-600 dark:border-amber-500 bg-amber-50/20 dark:bg-amber-950/20 ring-2 ring-amber-600/10'
                      : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50'
                  }`}
                >
                  <span className="block font-bold text-xs text-zinc-900 dark:text-white mb-1">Premium Wood</span>
                  <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight mb-2">Classic handcraft styling.</span>
                  <span className="block font-bold text-xs text-zinc-900 dark:text-white">RM 849</span>
                </button>
              </div>
            </div>

            {/* 2. Accent Metal Rings */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">
                Step 2: Custom Metallic Collar accents
              </label>
              <div className="flex flex-wrap gap-2.5">
                {accentOptions.map((opt) => (
                  <button
                    key={opt.name}
                    onClick={() => setAccentColor(opt.color)}
                    className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center space-x-1.5 cursor-pointer transition-all ${
                      accentColor === opt.color
                        ? 'border-rose-500 bg-rose-50/10 text-rose-600 dark:text-rose-400 font-bold'
                        : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-zinc-300" style={{ backgroundColor: opt.color }} />
                    <span>{opt.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. LED Lighting Customization */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-2">
                  Step 3: Handle LED Halo & Light strip color
                </label>
                <div className="flex flex-wrap gap-2">
                  {ledOptions.map((opt) => (
                    <button
                      key={opt.name}
                      onClick={() => setLedColor(opt.color)}
                      className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center space-x-1.5 cursor-pointer transition-all ${
                        ledColor === opt.color
                          ? 'border-indigo-500 bg-indigo-50/10 text-indigo-600 dark:text-indigo-400 font-bold'
                          : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {opt.color === 'rainbow' ? (
                        <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 border border-zinc-300" />
                      ) : (
                        <span className="w-3.5 h-3.5 rounded-full border border-zinc-300" style={{ backgroundColor: opt.color }} />
                      )}
                      <span>{opt.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* LED Mode Selector */}
              <div>
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block mb-1.5">LED Lighting Mode</span>
                <div className="grid grid-cols-4 gap-2">
                  {([
                    { id: 'solid', label: 'Steady' },
                    { id: 'pulse', label: 'Breathing' },
                    { id: 'rainbow', label: 'Rainbow' },
                    { id: 'off', label: 'Dark Mode' }
                  ] as const).map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setLedMode(mode.id)}
                      className={`py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        ledMode === mode.id
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 hover:bg-zinc-200'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Handle Grip Materials */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">
                Step 4: Premium Handle Material Selection
              </label>
              <div className="space-y-2">
                {handleOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setHandleMaterial(opt.id as any)}
                    className={`w-full p-3 rounded-xl border text-left flex justify-between items-center cursor-pointer transition-all ${
                      handleMaterial === opt.id
                        ? 'border-rose-500 dark:border-rose-400 bg-rose-50/10'
                        : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className="block font-bold text-xs text-zinc-900 dark:text-white flex items-center gap-1.5">
                        {opt.name}
                        {handleMaterial === opt.id && <Check className="w-3.5 h-3.5 text-rose-500" />}
                      </span>
                      <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 leading-snug">{opt.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Personal Engravings */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">
                  Step 5: Personalize Laser Engraving (+RM30)
                </label>
                <span className="text-[10px] text-zinc-400">Optional</span>
              </div>
              <input
                type="text"
                placeholder="E.g., walk with grace / grandpa"
                maxLength={20}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder-zinc-400 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
              <p className="text-[10px] text-zinc-400 italic">
                Cuts deep laser branding directly onto the lightweight carbon-fiber shaft (max 20 characters).
              </p>
            </div>

            {/* Add to Cart button */}
            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Finalized Cane Total</span>
                <span className="text-2xl font-bold font-display text-zinc-900 dark:text-white">RM {totalPrice}</span>
              </div>
              <button
                onClick={handleAddToCart}
                className="w-full sm:w-auto px-8 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg shadow-rose-600/15 cursor-pointer active:scale-95 transition-all text-sm flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Add Custom Cane to Cart</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
