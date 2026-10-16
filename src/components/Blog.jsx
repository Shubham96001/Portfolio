import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, BookOpenCheck } from 'lucide-react';

const blogs = [
  {
    id: 1,
    title: 'Architecting Multi-Agent Reasoning Systems with LangGraph & LangChain',
    excerpt: 'How we constructed dynamic, state-directed agent nodes (routing, accommodation, planning) that communicate asynchronously to handle complex trip itineraries in Bharat Yatra AI.',
    date: 'Aug 2026',
    category: 'Generative AI',
    link: 'https://mybharatyatra.streamlit.app/'
  },
  {
    id: 2,
    title: 'Graph Neural Networks for EHR & Personalized Drug-Drug Interaction Prediction',
    excerpt: 'Modeling clinical relationships and patient medical histories as high-dimensional biological graph networks with PyTorch and SHAP explainability for Indian healthcare.',
    date: 'Aug 2026',
    category: 'Deep Learning',
    link: 'https://github.com/Shubham96001/ddi_framework/'
  },
  {
    id: 3,
    title: 'Fault-Tolerant IoT Telemetry Streaming for Real-Time Monitoring Systems',
    excerpt: 'Architectural lessons from building JalRakshak during the India-Israel Hackathon: decoupling sensor ingestion pipelines from PostgreSQL relational storage to prevent data loss.',
    date: 'Mar 2026',
    category: 'Systems & IoT',
    link: 'https://github.com/Shubham96001/JalRakshak'
  }
];

const Blog = () => {
  return (
    <section id="blog" className="py-24 px-6 md:px-12 bg-navy/20 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-indigo text-sm font-semibold uppercase tracking-wider">Insights & Engineering</span>
          <h2 className="text-3xl md:text-5xl font-bold text-snow mt-2 mb-4">Technical Writing & Case Studies</h2>
          <div className="w-20 h-1.5 bg-indigo mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map((blog, idx) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-navy/60 rounded-2xl p-6 border border-silver/10 hover:border-indigo/40 hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="px-2.5 py-1 bg-indigo/10 text-indigo rounded-md font-mono">
                    {blog.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-silver/70">
                    <Calendar size={13} />
                    <span>{blog.date}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-snow mb-3 leading-snug group-hover:text-indigo-300 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-silver/85 text-xs leading-relaxed mb-6">
                  {blog.excerpt}
                </p>
              </div>

              <a
                href={blog.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-snow hover:text-indigo transition-colors pt-4 border-t border-silver/10"
              >
                Explore Project / Case Study <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
