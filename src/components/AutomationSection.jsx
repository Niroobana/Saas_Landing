import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function AutomationSection() {
  const items = [
    { title: 'Accurate reply generation with ChatGPT and more', description: 'AI-powered responses that match your brand voice' },
    { title: 'Respond with text to messages', description: 'Intelligent text-based auto-replies tailored to each conversation' },
    { title: 'Support multiple brands', description: 'Manage multiple brands and accounts from one dashboard' },
  ];

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Phone Mockup */}
          <motion.div className="relative" initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
            <div className="w-80 mx-auto bg-gray-900 rounded-[3rem] p-4 shadow-2xl">
              <div className="bg-white rounded-[2.5rem] overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 flex items-center gap-3 border-b">
                  <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                  <div>
                    <div className="text-sm font-semibold">Sarah</div>
                    <div className="text-xs text-gray-500">Active now</div>
                  </div>
                </div>
                <div className="p-4 space-y-3 h-96 bg-gray-50">
                  <div className="bg-gray-200 p-3 rounded-2xl rounded-tl-sm max-w-[80%] text-sm">Hi Sarah, how can I help you today?</div>
                  <div className="bg-[#1a4d2e] text-white p-3 rounded-2xl rounded-tr-sm max-w-[80%] ml-auto text-sm">I need help with my recent order</div>
                  <div className="bg-gray-200 p-3 rounded-2xl rounded-tl-sm max-w-[80%] text-sm">Of course! Let me pull up your order details. What's your order number?</div>
                  <div className="bg-[#1a4d2e] text-white p-3 rounded-2xl rounded-tr-sm max-w-[80%] ml-auto text-sm">#ORD-12345</div>
                  <div className="bg-gray-200 p-3 rounded-2xl rounded-tl-sm max-w-[80%] text-sm">Thank you! I can see your order. How can I assist you with it?</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Automate Replies to<br />Keep Followers Engaged</h2>
            <p className="text-gray-600 mb-8">Keep your followers engaged with auto-generated replies and comments, messages, and posts.</p>
            <div className="space-y-4 mb-8">
              {items.map((item, i) => (
                <motion.div key={i} className="flex items-start gap-3" initial={{ x: 20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: i * 0.15 }}>
                  <div className="w-6 h-6 rounded-full bg-[#1a4d2e] flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <button className="bg-[#1a4d2e] text-white px-8 py-4 rounded-full font-medium hover:bg-[#153d24] transition">Get Started Free</button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
