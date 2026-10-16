import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate sending / preparing mailto fallback
    setTimeout(() => {
      setStatus('success');
      setToastMessage('Thank you! Your message has been recorded. Shubham will get back to you promptly.');
      
      // Also open user's default email client as a reliable fallback
      const mailtoLink = `mailto:shubhamverma9298@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry from ' + formData.name)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
      window.open(mailtoLink, '_blank');

      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-charcoal relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-indigo/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-indigo text-sm font-semibold uppercase tracking-wider">Reach Out</span>
          <h2 className="text-3xl md:text-5xl font-bold text-snow mt-2 mb-4">Let's Connect & Collaborate</h2>
          <div className="w-20 h-1.5 bg-indigo mx-auto rounded-full mb-6" />
          <p className="text-silver text-base max-w-xl mx-auto">
            Open for software engineering roles, AI research collaborations, hackathons, and innovative project discussions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="bg-navy/60 border border-silver/10 rounded-2xl p-7 space-y-6">
              <h3 className="text-xl font-bold text-snow">Direct Contact Details</h3>
              
              <div className="space-y-4">
                <a
                  href="mailto:shubhamverma9298@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-charcoal/80 border border-silver/10 hover:border-indigo/40 hover:text-indigo transition-all group"
                >
                  <div className="p-3 bg-indigo/15 text-indigo rounded-xl group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-xs text-silver/70 block">Email</span>
                    <span className="text-sm font-semibold text-snow group-hover:text-indigo transition-colors">
                      shubhamverma9298@gmail.com
                    </span>
                  </div>
                </a>

                <a
                  href="tel:+917038649298"
                  className="flex items-center gap-4 p-4 rounded-xl bg-charcoal/80 border border-silver/10 hover:border-indigo/40 hover:text-indigo transition-all group"
                >
                  <div className="p-3 bg-indigo/15 text-indigo rounded-xl group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-xs text-silver/70 block">Phone</span>
                    <span className="text-sm font-semibold text-snow group-hover:text-indigo transition-colors">
                      +91 7038649298
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-charcoal/80 border border-silver/10">
                  <div className="p-3 bg-indigo/15 text-indigo rounded-xl">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-xs text-silver/70 block">Location</span>
                    <span className="text-sm font-semibold text-snow">Nagpur, Maharashtra, India</span>
                  </div>
                </div>
              </div>

              {/* Profiles */}
              <div className="pt-4 border-t border-silver/10">
                <span className="text-xs text-silver uppercase font-mono tracking-wider block mb-3">
                  Online Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/Shubham96001"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-charcoal border border-silver/10 text-silver hover:text-snow hover:border-indigo/50 transition-all font-medium text-xs"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/shubham-verma-cse-aspirant/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-charcoal border border-silver/10 text-silver hover:text-indigo hover:border-indigo/50 transition-all font-medium text-xs"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5 bg-navy/60 backdrop-blur-md p-8 md:p-9 rounded-2xl border border-silver/10 shadow-2xl">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-snow uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-charcoal border border-silver/20 rounded-xl px-4 py-3 text-snow text-sm focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo transition-colors"
                    placeholder="e.g. Alex Johnson"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-snow uppercase tracking-wider">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-charcoal border border-silver/20 rounded-xl px-4 py-3 text-snow text-sm focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo transition-colors"
                    placeholder="alex@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-snow uppercase tracking-wider">Subject / Context</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-charcoal border border-silver/20 rounded-xl px-4 py-3 text-snow text-sm focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo transition-colors"
                  placeholder="Opportunity / Collaboration / Project Discussion"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-snow uppercase tracking-wider">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-charcoal border border-silver/20 rounded-xl px-4 py-3 text-snow text-sm focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo transition-colors resize-none"
                  placeholder="Hi Shubham, I saw your work on Multi-Agent AI and Healthcare GNNs..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-indigo hover:bg-indigo/90 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.01] transition-all disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg shadow-indigo/25"
              >
                {status === 'submitting' ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Toast Notification */}
        <AnimatePresence>
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="fixed bottom-8 right-8 bg-navy border border-emerald-500/40 shadow-2xl rounded-2xl p-4 flex items-start gap-3 z-50 max-w-md"
            >
              <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="text-white font-bold text-sm mb-0.5">Message Ready!</h4>
                <p className="text-silver text-xs leading-relaxed">{toastMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Contact;