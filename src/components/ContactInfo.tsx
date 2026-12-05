'use client';

import { motion } from 'framer-motion';
import { CONTACT_ITEMS, BRAND_YELLOW } from '@/lib/siteInfo';

/** Centered icon cards for Location / Phone / Email / Availability. */
export const ContactCards = ({ dark = false }: { dark?: boolean }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
    {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
      <div
        key={label}
        className={`h-full rounded-2xl p-4 sm:p-6 flex flex-col items-center text-center gap-3 border ${
          dark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-100 shadow-sm'
        }`}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: dark ? 'rgba(255,201,14,0.15)' : '#FFF4CC' }}
        >
          <Icon size={22} style={{ color: BRAND_YELLOW }} />
        </div>
        <p className={`text-xs font-semibold uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className={`text-xs sm:text-sm font-medium break-all transition hover:underline ${dark ? 'text-white' : 'text-gray-800'}`}
          >
            {value}
          </a>
        ) : (
          <p className={`text-xs sm:text-sm font-medium ${dark ? 'text-white' : 'text-gray-800'}`}>{value}</p>
        )}
      </div>
    ))}
  </div>
);

const ContactInfo = () => (
  <section className="py-16 md:py-20 bg-[#fafafa]">
    <motion.div
      className="container mx-auto px-4 max-w-5xl"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <ContactCards />
    </motion.div>
  </section>
);

export default ContactInfo;
