'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { QUOTE_HREF } from '@/lib/siteInfo';

const services = [
  {
    title: 'Web',
    highlightWord: 'Development',
    image: '/images/network.jpg',
    description:
      'Fast, responsive and SEO-friendly websites and web applications built on modern frameworks — from UI/UX design and development to hosting, launch and ongoing maintenance.',
  },
  {
    title: 'App',
    highlightWord: 'Development',
    image: '/images/app.jpg',
    description:
      'Native and cross-platform mobile apps for iOS and Android. From concept and prototype to store launch and long-term support, tailored to how your business works.',
  },
  {
    title: 'Remote',
    highlightWord: 'Support',
    image: '/images/remote.jpg',
    description:
      'Quick, secure help for your team wherever they work — proactive monitoring, troubleshooting and help-desk support, available around the clock.',
  },
  {
    title: 'Security',
    highlightWord: null,
    image: '/images/security.jpg',
    description:
      'Protecting your information is our highest priority — endpoint protection, access control, backups and audits so you operate efficiently and securely.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Services We{' '}
            <span style={{ color: '#FFC90E' }}>Offer</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((svc) => (
            <motion.div
              key={svc.title}
              variants={cardVariants}
              className="h-full flex flex-col bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48">
                <Image
                  src={svc.image}
                  alt={`${svc.title} ${svc.highlightWord ?? ''}`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-lg font-bold mb-3">
                  {svc.title}{' '}
                  {svc.highlightWord && (
                    <span style={{ color: '#FFC90E' }}>{svc.highlightWord}</span>
                  )}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{svc.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href={QUOTE_HREF}
            className="inline-block rounded-full px-8 py-3 font-semibold text-black transition hover:opacity-90"
            style={{ backgroundColor: '#FFC90E' }}
          >
            Request a Service
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
