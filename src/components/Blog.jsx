import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

const blogs = [
  {
    id: 1,
    title: 'Demystifying Agentic AI: The Next Frontier in Cyber Security',
    excerpt: 'A deep dive into modern autonomous software agents, exploring how neural loops interact with sandbox runtime layers to prevent system threats.',
    date: 'May 12, 2026',
    link: '#'
  },
  {
    id: 2,
    title: 'Optimizing Real-Time Data Streaming for IoT Dashboards',
    excerpt: 'Key strategies learned during hackathons on how to bind persistent websocket channels with relational databases without causing throughput drops.',
    date: 'April 28, 2026',
    link: '#'
  },
  {
    id: 3,
    title: 'Why Object-Oriented Design Patterns Matter in Fast Hackathon Backends',
    excerpt: 'A blueprint on utilizing structural design patterns in Python to keep database models decoupled, maintainable, and quick to scale under tight deadlines.',
    date: 'March 15, 2026',
    link: '#'
  }
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 px-6 md:px-12 bg-navy/20">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">Technical Writing</h2>
          <div className="w-20 h-1 bg-indigo mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.article 
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-navy rounded-2xl p-6 border border-silver/10 hover:border-indigo/40 hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="flex items-center gap-2 text-indigo text-xs font-medium mb-4">
                <Calendar size={14} />
                <span>{blog.date}</span>
              </div>
              <h3 className="text-xl font-bold text-snow mb-3 leading-snug group-hover:text-indigo transition-colors">
                {blog.title}
              </h3>
              <p className="text-silver text-sm leading-relaxed mb-6 flex-grow">
                {blog.excerpt}
              </p>
              <a 
                href={blog.link} 
                className="inline-flex items-center gap-2 text-sm font-medium text-snow hover:text-indigo transition-colors mt-auto"
              >
                Read More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
