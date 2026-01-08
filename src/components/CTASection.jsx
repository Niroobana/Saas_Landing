import React from 'react';
import { motion } from 'motion/react';

export function CTASection() {
  const columns = [
    { label: 'Growchat', value: '' },
    { label: 'Company', value: 'About\nCareers\nBlog' },
    { label: 'Resources', value: 'Help Center\nAPI Docs\nGuides' },
    { label: 'Teams', value: 'Sales\nMarketing\nSupport' }
  ];

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-6">
        <motion.div className="max-w-4xl mx-auto" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {columns.map((col, i) => (
              <motion.div key={i} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <h4 className="font-semibold mb-3">{col.label}</h4>
                {col.value && (
                  <div className="text-sm text-gray-600 space-y-2">
                    {col.value.split('\n').map((line, j) => (<div key={j}>{line}</div>))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Footer Bottom */}
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <div>© 2026 Growchat. All rights reserved.</div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-900">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900">Terms of Service</a>
              <a href="#" className="hover:text-gray-900">Cookie Policy</a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
