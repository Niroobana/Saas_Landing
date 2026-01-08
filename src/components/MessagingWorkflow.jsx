import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function MessagingWorkflow() {
  const features = [
    { icon: '📊', title: 'Analytics', description: 'Access Analytics and Insights in Real-Time' },
    { icon: '💬', title: 'Smart Response', description: 'Intelligent AI-Powered Response System' },
    { icon: '🔔', title: 'Notifications', description: 'Real-Time Alerts For Every Interaction' },
    { icon: '🔄', title: 'Automation', description: 'Schedule and Automate Your Messages' },
  ];

  return (
    <div className="bg-[#0f1c14] py-20">
      <div className="container mx-auto px-6">
        <motion.div className="text-center mb-12" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Revolutionize Your<br />Messaging Workflow</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div className="rounded-2xl overflow-hidden" initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
            <ImageWithFallback src="https://images.unsplash.com/photo-1743865318581-2e0e59e7292e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Professional working" className="w-full h-full object-cover" />
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div key={i} className="bg-[#1a4d2e] p-6 rounded-2xl" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-300 text-sm">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
