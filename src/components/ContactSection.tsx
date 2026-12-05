'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ContactCards } from '@/components/ContactInfo';
import { BRAND_YELLOW } from '@/lib/siteInfo';

const ContactSection = () => (
  <section id="contact" className="py-16 md:py-20 bg-[#1A1A1A] text-white">
    <motion.div
      className="container mx-auto px-4 max-w-5xl text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        <span style={{ color: BRAND_YELLOW }}>Contact</span> Us
      </h2>
      <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
        Ready to start your next project? Reach out — we respond within one business day.
      </p>

      <div className="mb-10">
        <ContactCards dark />
      </div>

      <Link
        href="/contact"
        className="inline-block rounded-full px-10 py-3 font-semibold text-black transition hover:opacity-90"
        style={{ backgroundColor: BRAND_YELLOW }}
      >
        Send an Enquiry
      </Link>
    </motion.div>
  </section>
);

export default ContactSection;
