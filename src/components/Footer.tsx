'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import BrandName from '@/components/BrandName';
import { CONTACT_ITEMS, BRAND_YELLOW } from '@/lib/siteInfo';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/contact' },
];

const FOOTER_CONTACT = CONTACT_ITEMS.filter(i => i.label !== 'Availability');

const Footer = () => (
  <footer className="bg-[#1A1A1A] text-white py-12 md:py-16 border-t border-white/5">
    <div className="container mx-auto px-4 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center"
      >
        {/* Brand */}
        <div className="flex flex-col items-center">
          <BrandName dark className="text-lg mb-4" />
          <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
            Customized, proactive IT services — web &amp; app development, remote support and
            security — for businesses that depend on their systems every day.
          </p>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center">
          <h5 className="text-lg font-bold mb-4">Contact</h5>
          <address className="not-italic inline-flex flex-col items-start gap-3 text-sm text-gray-400">
            {FOOTER_CONTACT.map(({ icon: Icon, label, value, href }) => (
              <p key={label} className="flex items-center gap-2">
                <Icon size={16} style={{ color: BRAND_YELLOW }} className="shrink-0" aria-hidden />
                <span className="sr-only">{label}:</span>
                {href ? (
                  <a href={href} className="hover:text-white transition">{value}</a>
                ) : (
                  <span>{value}</span>
                )}
              </p>
            ))}
          </address>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center">
          <h5 className="text-lg font-bold mb-4">Quick Links</h5>
          <ul className="space-y-3 text-sm text-gray-400">
            {QUICK_LINKS.map(l => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-white transition">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-500 text-center">
        © {new Date().getFullYear()} SVRA Technologies Private Limited. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
