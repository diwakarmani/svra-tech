import { MapPin, Phone, Mail, Clock, type LucideIcon } from 'lucide-react';

export const BRAND_YELLOW = '#FFC90E';

export interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

export const CONTACT_ITEMS: ContactItem[] = [
  { icon: MapPin, label: 'Location', value: 'Challapalli, AP, India' },
  { icon: Phone, label: 'Phone', value: '+91 63014 44782', href: 'tel:+916301444782' },
  { icon: Mail, label: 'Email', value: 'info@svra-tech.com', href: 'mailto:info@svra-tech.com' },
  { icon: Clock, label: 'Availability', value: '24/7 – On-site & Remote' },
];

/** Service names, in display order. Used by the Services section and the enquiry form. */
export const SERVICE_NAMES = [
  'Web Development',
  'App Development',
  'Remote Support',
  'Security',
] as const;

export const QUOTE_HREF = '/contact?type=quote';
