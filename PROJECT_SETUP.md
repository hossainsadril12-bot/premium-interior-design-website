# Project Setup Guide

## Directory Structure

```
d:\Website Design with Claude\
├── .claude/                 # Claude Code config
├── CLAUDE.md               # Brand brief (locked)
├── PROJECT_SETUP.md        # This file
├── README.md               # Project overview
├── package.json            # Dependencies
├── next.config.js          # Next.js config
├── tailwind.config.js      # Tailwind config
├── tsconfig.json           # TypeScript config
│
├── app/                    # Next.js app directory
│   ├── layout.jsx          # Root layout with Navbar & Footer
│   ├── page.jsx            # Home page
│   ├── about/page.jsx      # About page
│   ├── services/page.jsx   # Services page
│   ├── projects/page.jsx   # Projects page
│   ├── process/page.jsx    # Process page
│   └── contact/page.jsx    # Contact page
│
├── components/             # Reusable React components
│   ├── Navbar.jsx          # Navigation with mobile menu
│   ├── Footer.jsx          # Footer
│   ├── Hero.jsx            # Hero section
│   ├── BrandIntro.jsx      # Brand intro section
│   ├── ServiceCard.jsx     # Service card component
│   ├── ProcessSection.jsx  # Process steps
│   ├── ProjectCard.jsx     # Project card
│   ├── CTASection.jsx      # Call-to-action
│   ├── ContactForm.jsx     # Contact form with Supabase
│   └── common/             # Common UI components
│       ├── Button.jsx
│       ├── Container.jsx
│       └── SectionLabel.jsx
│
├── lib/                    # Utilities & services
│   ├── supabaseClient.js   # Supabase client config
│   ├── animations.js       # Framer Motion presets
│   └── constants.js        # Brand tokens & constants
│
├── styles/                 # Global styles
│   └── globals.css         # Tailwind + custom CSS
│
└── public/                 # Static assets
    ├── images/             # Hero, section images
    ├── textures/           # Background textures
    └── icons/              # Brand icons
```

## Development Workflow

### Phase 1: Setup (Current)
- [x] Create CLAUDE.md (brand brief locked)
- [ ] Initialize Next.js project
- [ ] Install dependencies (Tailwind, Framer Motion, Supabase)
- [ ] Setup folder structure
- [ ] Create design tokens & constants
- [ ] Setup global styles

### Phase 2: Core Components
- [ ] Create Navbar (desktop + mobile)
- [ ] Create Footer
- [ ] Create reusable components (Button, Container, SectionLabel)
- [ ] Setup Framer Motion animation presets

### Phase 3: Home Page Sections (Section-by-Section)
- [ ] Navbar
- [ ] Hero Section
- [ ] Brand Introduction
- [ ] Signature Services
- [ ] Design Process
- [ ] Featured Projects
- [ ] Why Choose Us
- [ ] Client Experience
- [ ] CTA Section

### Phase 4: Other Pages
- [ ] About page
- [ ] Services page
- [ ] Projects page
- [ ] Process page
- [ ] Contact page + form

### Phase 5: Integration & Polish
- [ ] Setup Supabase contact form
- [ ] Add responsive design & testing
- [ ] Framer Motion animations
- [ ] Performance optimization

## Design Tokens (From CLAUDE.md)

### Colors
- Luxury Black: `#0B0B0A`
- Soft Ivory White: `#F8F5EF`
- Champagne Gold: `#D6B56D`
- Deep Gold: `#8A6A28`
- Charcoal: `#1A1A18`

### Typography
- Heading: Playfair Display
- Body: Inter

### Spacing System
- Base unit: 4px (Tailwind default)
- Container max-width: 1200px

### Breakpoints
- Mobile: 0–640px
- Tablet: 641–1024px
- Desktop: 1025px+

## Tech Stack
- **Frontend**: Next.js 14+, React 18+, TypeScript
- **Styling**: Tailwind CSS, custom CSS
- **Animation**: Framer Motion
- **Backend**: Supabase (PostgreSQL + Auth)
- **Package Manager**: npm

## Installation Commands

```bash
# Initialize Next.js
npx create-next-app@latest . --typescript --tailwind --eslint

# Install additional dependencies
npm install framer-motion @supabase/supabase-js

# Install fonts (if using custom Google Fonts)
npm install next-font
```

## Next Steps
1. Run: `npx create-next-app@latest . --typescript --tailwind --eslint`
2. Install: `npm install framer-motion @supabase/supabase-js`
3. Create folder structure in `/app` and `/components`
4. Setup brand tokens in `/lib/constants.js`
5. Create global styles in `/styles/globals.css`
