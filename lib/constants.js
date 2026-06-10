// Brand Colors
export const COLORS = {
  luxuryBlack: '#1A1711',
  softIvory: '#F8F5EF',
  champagneGold: '#D6B56D',
  deepGold: '#8A6A28',
  charcoal: '#1A1A18',
};

// Typography
export const FONTS = {
  serif: 'Playfair Display',
  sans: 'Inter',
};

// Font Sizes (px)
export const FONT_SIZES = {
  hero: {
    desktop: 72,
    tablet: 52,
    mobile: 40,
  },
  section: {
    desktop: 48,
    tablet: 40,
    mobile: 32,
  },
  sub: {
    desktop: 24,
    tablet: 22,
    mobile: 20,
  },
  body: {
    desktop: 16,
    tablet: 16,
    mobile: 15,
  },
  label: {
    desktop: 12,
    mobile: 12,
  },
};

// Line Heights
export const LINE_HEIGHTS = {
  heading: 0.95,
  body: 1.6,
  relaxed: 1.8,
};

// Spacing
export const SPACING = {
  containerMax: 1200,
  mobilePadding: 20,
  tabletPadding: 24,
  desktopPadding: 32,
};

// Breakpoints (pixels)
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 1024,
  desktop: 1025,
};

// Animation Timing
export const ANIMATION = {
  duration: {
    short: 0.6,
    medium: 0.8,
    long: 1.0,
  },
  easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  delay: {
    stagger: 0.1,
  },
};

// Navigation Menu Items
export const NAV_MENU = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
];

// CTA Text
export const CTA = {
  primary: 'Book a Consultation',
  secondary: 'View Our Projects',
  explore: 'Explore Our Services',
  caseStudy: 'View Case Study',
  private: 'Book a Private Consultation',
  start: 'Start Your Interior Journey',
};

// Supabase Table Names
export const SUPABASE_TABLES = {
  consultationRequests: 'consultation_requests',
};

// Project Types
export const PROJECT_TYPES = [
  'Residential Interior',
  'Apartment Interior',
  'Office Interior',
  'Commercial Interior',
  'Restaurant / Boutique Interior',
  'Custom Styling',
  'Other',
];

// Budget Ranges (BDT)
export const BUDGET_RANGES = [
  '৳5 Lac – ৳10 Lac',
  '৳10 Lac – ৳20 Lac',
  '৳20 Lac – ৳50 Lac',
  '৳50 Lac+',
  'Not sure yet',
];

// Contact Information
export const CONTACT_INFO = {
  email: 'hello@yourbrand.com',
  phone: '+880 1XXX-XXXXXX',
  location: 'Dhaka, Bangladesh',
};
