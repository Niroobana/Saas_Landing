import React from 'react';
import { motion } from 'motion/react';

export function CreatorsSection() {
  const testimonials = [
    { name: 'Emily Chen', role: 'Content Creator', testimonial: 'Growchat has transformed how I engage with my audience. The automation saves me hours every day!' },
    { name: 'Marcus Johnson', role: 'Brand Manager', testimonial: 'The multi-platform integration is seamless. Managing all our social channels has never been easier.' },
    { name: 'Sofia Rodriguez', role: 'Influencer', testimonial: 'The AI responses are incredibly natural. My followers can\'t even tell it\'s automated!' },
  ];

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-6">
        <motion.div className="flex items-center justify-between mb-12" initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl font-bold">Creators & Brands</h2>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">←</button>
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">→</button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div key={i} className="bg-gradient-to-br from-[#1a4d2e] to-[#2d7a4a] p-8 rounded-2xl text-white" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: i * 0.15 }}>
              <div className="w-12 h-12 rounded-full bg-white/20 mb-4"></div>
              <p className="text-sm mb-6 leading-relaxed">{t.testimonial}</p>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-gray-300">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
