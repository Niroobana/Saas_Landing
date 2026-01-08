import React from 'react';
import { motion } from 'motion/react';

export function FeaturesSection() {
  const features = [
    { icon: '💬', title: 'WhatsApp', description: 'Automate customer service and marketing with WhatsApp Business API' },
    { icon: '📘', title: 'Facebook', description: 'Respond to comments and DMs across Facebook Pages automatically' },
    { icon: '💬', title: 'Instagram', description: 'Manage DMs and comments with AI-powered automation' },
    { icon: '📱', title: 'ApplD', description: 'Seamless integration with Apple Business Chat' },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="container mx-auto px-6">
        <motion.div className="text-center mb-16" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Reach Your Audience Anytime,<br />Anywhere
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
