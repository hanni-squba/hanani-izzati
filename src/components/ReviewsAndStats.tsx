import React, { useState } from 'react';
import { Star, MessageSquarePlus, Quote, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';

export default function ReviewsAndStats() {
  const [reviews, setReviews] = useState<Testimonial[]>([
    {
      id: '1',
      name: 'Amira Rosli',
      relation: 'Daughter of user (Kuala Lumpur)',
      rating: 5,
      comment: 'The GPS and emergency alert give our family peace of mind every day. My father loves taking it out to the park, and I can check on his location live from my office.',
      date: 'June 18, 2026',
    },
    {
      id: '2',
      name: 'Dato’ Robert Tang',
      relation: 'Retiree, 72 (Penang)',
      rating: 5,
      comment: 'It looks incredibly stylish and modern. It doesn’t feel like a traditional, clinical walking cane at all. It feels like a high-end luxury gadget like a Tesla or an iPhone.',
      date: 'June 10, 2026',
    },
    {
      id: '3',
      name: 'Siti Nurhaliza',
      relation: 'Primary Caregiver (Johor Bahru)',
      rating: 5,
      comment: 'The medication reminders help my father stay on schedule. The handle vibrates gently and flashes a subtle amber light. Truly a genius medical safety product.',
      date: 'May 28, 2026',
    },
  ]);

  // Review submission state
  const [submitting, setSubmitting] = useState(false);
  const [formName, setFormName] = useState('');
  const [formRelation, setFormRelation] = useState('Son of User');
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formComment) return;

    const newReview: Testimonial = {
      id: Date.now().toString(),
      name: formName,
      relation: formRelation,
      rating: formRating,
      comment: formComment,
      date: 'Just now',
    };

    setReviews([newReview, ...reviews]);
    setSuccessMsg(true);
    setFormName('');
    setFormComment('');
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  const stats = [
    { value: '98%', label: 'Fall Detection Accuracy', desc: 'Military-grade 9-axis motion algorithms' },
    { value: '24/7', label: 'Emergency Monitoring', desc: 'Bypasses phone silences for loved ones' },
    { value: '7 Days', label: 'Battery Runtime Life', desc: 'Kinetic charging harvests more power' },
    { value: '50k+', label: 'Steps Tracked Weekly', desc: 'Active, healthy seniors staying independent' },
  ];

  return (
    <section className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Statistics Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-20 border-b border-zinc-200/60 dark:border-zinc-800/60 mb-20">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-2">
              <span className="block font-display text-4xl sm:text-5xl font-extrabold text-rose-600 dark:text-rose-500 tracking-tight animate-pulse-short">
                {stat.value}
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                  {stat.label}
                </h4>
                <p className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials and Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Testimonial Feed */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-widest block">
                User Testimonials
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Family Peace of Mind
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                Hear from daughters, sons, doctors, and active seniors who walk confidently every single day with the SafeStep AI Cane.
              </p>
            </div>

            <div className="space-y-6">
              {reviews.map((rev) => (
                <div 
                  key={rev.id} 
                  className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 relative overflow-hidden"
                >
                  <Quote className="w-10 h-10 text-rose-600/10 absolute top-4 right-4" />
                  
                  {/* Stars */}
                  <div className="flex items-center space-x-1 text-amber-500 mb-3">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-zinc-700 dark:text-zinc-200 text-xs sm:text-sm leading-relaxed mb-4 font-medium italic">
                    "{rev.comment}"
                  </p>

                  <div className="flex justify-between items-center text-[11px]">
                    <div>
                      <span className="block font-bold text-zinc-900 dark:text-white">{rev.name}</span>
                      <span className="text-zinc-500">{rev.relation}</span>
                    </div>
                    <span className="text-zinc-400 font-mono">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Submit a Review Card */}
          <div className="lg:col-span-5 bg-zinc-50 dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50">
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400">
                <MessageSquarePlus className="w-5 h-5" />
                <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-white">
                  Share Your Story
                </h3>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Are you a caregiver or user of SafeStep AI Cane? Your feedback helps thousands of families choose independence and safety.
              </p>
            </div>

            {successMsg ? (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <h4 className="font-bold text-xs">Review Submitted Successfully!</h4>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                  Thank you for sharing your experience. Your story has been added to our live community feed below.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Sarah Lee"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                {/* Relation */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Relation to User</label>
                  <select
                    value={formRelation}
                    onChange={(e) => setFormRelation(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                  >
                    <option value="Daughter of User">Daughter of User</option>
                    <option value="Son of User">Son of User</option>
                    <option value="Active Senior User">Active Senior User</option>
                    <option value="Healthcare Provider">Healthcare Provider</option>
                    <option value="Rehabilitation Doctor">Rehabilitation Doctor</option>
                  </select>
                </div>

                {/* Rating */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Your Star Rating</label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormRating(star)}
                        className="text-amber-500 focus:outline-none cursor-pointer hover:scale-110 transition-transform"
                      >
                        <Star className={`w-6 h-6 ${star <= formRating ? 'fill-current' : 'text-zinc-300 dark:text-zinc-700'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Your Review Comment</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us how SafeStep AI Cane has helped you or your parents maintain safety and confidence..."
                    value={formComment}
                    onChange={(e) => setFormComment(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-zinc-950 hover:bg-rose-600 dark:bg-white dark:hover:bg-rose-500 text-white dark:text-zinc-950 hover:text-white font-bold text-xs rounded-xl cursor-pointer transition-all active:scale-95 shadow-md"
                >
                  Post Public Review
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
