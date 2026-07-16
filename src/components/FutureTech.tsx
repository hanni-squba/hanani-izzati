import React, { useState } from 'react';
import { 
  Cpu, HeartPulse, Activity, Eye, Zap, Lock, Compass, Sparkles, HelpCircle 
} from 'lucide-react';

export default function FutureTech() {
  const [activeConcept, setActiveConcept] = useState<number>(0);

  const concepts = [
    {
      id: 0,
      title: 'AI Health Prediction System',
      tagline: 'Predictive Medical Diagnostics',
      desc: 'Advanced bio-algorithmic engine that monitors cardiovascular gait cycles over years, predicting potential health developments or fatigue states months before they occur.',
      icon: HeartPulse,
      details: 'Integrates with health clouds to deliver secure, encrypted monthly reports directly to family physicians.',
    },
    {
      id: 1,
      title: 'Self-Balancing Gyroscopic Support',
      tagline: 'Zero-Gravity Balance Mechanics',
      desc: 'Active internal micro-gyroscopes and high-torque motors balance the cane completely upright on its own. It will never fall over, even if let go on sloped paths.',
      icon: Compass,
      details: 'Includes an automated "Stand Up" command via companion voice controls if dropped.',
    },
    {
      id: 2,
      title: 'Emotion & Stress Detection AI',
      tagline: 'Empathetic Haptic Feedback',
      desc: 'Senses sweat pH level and rapid pulse spikes in the palm grip, detecting panic or confusion, then triggers a soothing lavender handle warmth and deep rhythmic breathing pulse.',
      icon: Activity,
      details: 'Instantly updates private family accounts to let them know when senior members are experiencing high stress.',
    },
    {
      id: 3,
      title: 'Kinetic Energy Harvesting',
      tagline: 'Self-Charging Strides',
      desc: 'Convert every single walking step into power. High-efficiency kinetic inductors in the base recharge the onboard lithium backup batterys seamlessly as you stroll.',
      icon: Zap,
      details: 'Eliminates the need to plug in. Walking 3,000 steps daily generates up to 100% of backup energy.',
    },
    {
      id: 4,
      title: 'Smart Home IoT Integration',
      tagline: 'Connected Smart Living Spaces',
      desc: 'Built-in wireless smart home protocol triggers hallway lights, unlocks front doors, disarms alarms, and turns down climate settings the exact millisecond you walk near.',
      icon: Cpu,
      details: 'Works seamlessly with Apple HomeKit, Google Nest, and Samsung SmartThings.',
    },
    {
      id: 5,
      title: 'Digital Health Passport NFC',
      tagline: 'Contactless Medical Handshake',
      desc: 'Stores encrypted medication logs, blood type, drug allergies, and emergency directives directly inside a secure hardware chip, readable by nursing or paramedic scanners.',
      icon: Lock,
      details: 'Protected by dual biometric security: only unlocks when the owner’s hand is on the biometric grip.',
    },
    {
      id: 6,
      title: 'AI Holographic Companion',
      tagline: 'Voice & Light Assistant',
      desc: 'Built-in smart companion designed to hold rich, comforting conversational dialogues with users, providing cognitive exercise, daily trivia, friendly greetings, and comforting assistance.',
      icon: Sparkles,
      details: 'Uses advanced Gemini client-model rendering to foster mental stimulation and counter isolated feelings.',
    },
  ];

  return (
    <section id="tech" className="py-24 bg-zinc-950 text-white overflow-hidden relative">
      {/* Background neon visual flares */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-rose-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center space-x-1 px-3 py-1 bg-rose-500/15 border border-rose-500/30 text-rose-400 text-[10px] font-bold tracking-widest uppercase rounded-full">
            <span>Concept Laboratories</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight">
            SafeStep AI <span className="text-rose-600">2031 Vision</span>
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto">
            Our research and development team is actively engineering the next decade of safety. Discover the active prototypes powering SafeStep’s future roadmap.
          </p>
        </div>

        {/* 2-Column interactive concept panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive prototype selector */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold mb-1">
              Select Futuristic Prototype
            </span>
            <div className="space-y-2">
              {concepts.map((concept) => {
                const Icon = concept.icon;
                return (
                  <button
                    key={concept.id}
                    onClick={() => setActiveConcept(concept.id)}
                    className={`w-full p-4 rounded-2xl text-left border flex items-center space-x-4 cursor-pointer transition-all ${
                      activeConcept === concept.id
                        ? 'bg-zinc-900 border-rose-500 shadow-lg shadow-rose-500/5'
                        : 'bg-zinc-950/40 border-zinc-800/60 hover:bg-zinc-900/40 hover:border-zinc-700'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${
                      activeConcept === concept.id
                        ? 'bg-rose-500 text-white'
                        : 'bg-zinc-900 text-zinc-400'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block font-display font-bold text-sm tracking-wide">
                        {concept.title}
                      </span>
                      <span className="block text-[10px] text-zinc-500 font-medium tracking-wider uppercase mt-0.5">
                        {concept.tagline}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: High-tech concept blueprint presentation */}
          <div className="lg:col-span-7 h-full">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-8 h-full flex flex-col justify-between relative overflow-hidden backdrop-blur-md">
              
              {/* Engineering Blueprint Grid lines in bg */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
              
              <div className="space-y-6 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-rose-400 font-bold tracking-widest uppercase bg-rose-500/10 px-3 py-1 rounded border border-rose-500/20">
                    LAB PROTOTYPE: STATUS ACTIVE
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    PROJECT_VISION_2031
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-white">
                    {concepts[activeConcept].title}
                  </h3>
                  <p className="text-rose-400 font-mono text-xs uppercase tracking-widest font-semibold">
                    {concepts[activeConcept].tagline}
                  </p>
                </div>

                <p className="text-zinc-300 text-sm leading-relaxed">
                  {concepts[activeConcept].desc}
                </p>

                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-start gap-3">
                  <span className="p-1.5 bg-rose-500/10 text-rose-400 rounded-lg shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <h5 className="text-xs font-bold text-zinc-200">How it works</h5>
                    <p className="text-xs text-zinc-400 mt-1 leading-normal">
                      {concepts[activeConcept].details}
                    </p>
                  </div>
                </div>
              </div>

              {/* Technical schematic box at bottom */}
              <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 relative z-10 font-mono">
                <span>R&D SENSOR MATRIX v31.1</span>
                <span>SECURE PATENTS REGISTERED</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
