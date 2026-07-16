import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does AI fall detection work?',
      a: 'The SafeStep AI Cane is equipped with a high-fidelity 9-axis gyroscopic sensor matrix. It analyzes body tilt, momentum speeds, and ground impact vectors 100 times per second. If a fall movement is recognized, the cane starts a local warning sound. If the user does not dismiss the warning within 10 seconds, the device securely transmits live GPS coordinates to pre-selected family accounts via the cloud companion network.',
    },
    {
      q: 'How long does the battery last?',
      a: 'SafeStep offers massive, optimized battery performance. The Essential Edition operates up to 4 days on standard charge. The Premium Edition lasts up to 7 days. Our flagship SafeStep AI Pro lasts up to 14 days and integrates kinetic stride energy harvesters, transforming your steps directly into electric backup power.',
    },
    {
      q: 'Is GPS tracking secure?',
      a: 'Absolutely. Security and user privacy are our absolute highest priorities. All tracking telemetry logs are encrypted using end-to-end military-grade AES-256 protocols. Your parents’ live coordinate updates can only be unlocked and viewed by verified family caregiver accounts.',
    },
    {
      q: 'Can family members monitor users remotely?',
      a: 'Yes! The free companion Mobile App acts as a real-time wellness hub. It displays active GPS coordinates, daily footing balances, heart rate diagnostics, medication alarm receipts, and remaining battery levels.',
    },
    {
      q: 'Is the cane waterproof?',
      a: 'Yes, all editions of SafeStep AI Cane are certified IP67 water-resistant. It easily withstands heavy rain, accidental spills, splashes, and humid environments. Simply wipe the handle and shaft with a soft dry cloth after rainy outdoor use.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-widest block">
            Got Questions?
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Frequently Asked <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Everything you need to know about the SafeStep AI smart cane technology, caregiver pairing, security, and purchasing.
          </p>
        </div>

        {/* Expandable Accordion list */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-zinc-50 dark:bg-zinc-900/60 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex justify-between items-center cursor-pointer hover:bg-zinc-100/50 dark:hover:bg-zinc-900 transition-colors"
              >
                <span className="font-display font-bold text-sm sm:text-base text-zinc-900 dark:text-white">
                  {faq.q}
                </span>
                {openIdx === idx ? (
                  <ChevronUp className="w-5 h-5 text-rose-600 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-zinc-400 shrink-0" />
                )}
              </button>

              {openIdx === idx && (
                <div className="px-6 pb-5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 border-t border-zinc-150 dark:border-zinc-850 pt-4 leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
