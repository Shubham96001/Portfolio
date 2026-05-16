import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setToastMessage('Thank you, Shubham will get back to you shortly!');
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12 bg-charcoal relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-indigo/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-indigo mx-auto rounded-full mb-6" />
          <p className="text-silver text-lg">
            Have a question or want to work together? Leave a message.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6 bg-navy/40 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-silver/10 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-snow">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-charcoal border border-silver/20 rounded-xl px-4 py-3 text-snow focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-snow">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-charcoal border border-silver/20 rounded-xl px-4 py-3 text-snow focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-snow">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full bg-charcoal border border-silver/20 rounded-xl px-4 py-3 text-snow focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo transition-colors resize-none"
                placeholder="Hello Shubham, I would like to discuss..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-indigo hover:bg-indigo/90 text-white font-medium py-4 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg shadow-indigo/20"
            >
              {status === 'submitting' ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Send Message <Send size={18} /></>
              )}
            </button>
          </form>
        </motion.div>

        {/* Toast Notification */}
        <AnimatePresence>
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="fixed bottom-8 right-8 bg-navy border border-green-500/30 shadow-2xl rounded-xl p-4 flex items-start gap-3 z-50 max-w-md"
            >
              <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="text-white font-medium text-sm mb-1">Message Sent!</h4>
                <p className="text-silver text-sm">{toastMessage}</p>
              </div>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="fixed bottom-8 right-8 bg-navy border border-red-500/30 shadow-2xl rounded-xl p-4 flex items-start gap-3 z-50 max-w-md"
            >
              <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="text-white font-medium text-sm mb-1">Error!</h4>
                <p className="text-silver text-sm">Failed to send message. Please try again later.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Contact;