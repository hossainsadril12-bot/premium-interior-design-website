# Development Guide

## Project Structure Summary

✓ Complete folder structure created
✓ All configuration files ready (Next.js, Tailwind, TypeScript)
✓ Design tokens and constants configured
✓ Global styles with brand colors and typography
✓ Placeholder components for all sections
✓ All page routes ready (/about, /services, /projects, /process, /contact)
✓ Supabase client configured
✓ Framer Motion animation presets ready

## Before You Start

### 1. Install Dependencies
```bash
cd "d:\Website Design with Claude"
npm install
```

### 2. Setup Environment Variables
Create `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Create Supabase Table
In Supabase dashboard, create table `consultation_requests`:
```sql
CREATE TABLE consultation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  project_type TEXT NOT NULL,
  location TEXT,
  budget_range TEXT,
  message TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. Run Development Server
```bash
npm run dev
```
Visit `http://localhost:3000`

## Development Workflow

### Section-by-Section Build Process

**IMPORTANT**: Follow this for EVERY section:

1. **Wait for Visual Direction**
   - Provide image reference
   - Provide website reference
   - Provide design command

2. **Review Requirements**
   - Check CLAUDE.md for content
   - Understand layout needs
   - Identify any special features

3. **Build Component**
   - Create responsive layout (mobile-first)
   - Use Tailwind CSS with brand colors
   - Keep premium, clean feeling

4. **Add Animation**
   - Use Framer Motion presets from `/lib/animations.js`
   - Smooth, calm effects (0.6–1s duration)
   - Subtle on mobile

5. **Test & Get Feedback**
   - Desktop (1025px+)
   - Tablet (641–1024px)
   - Mobile (0–640px)
   - Get approval before next section

## File Locations Reference

### Brand Information
- Brand Brief: `CLAUDE.md` (LOCKED - DO NOT EDIT)
- Design Tokens: `lib/constants.js`
- Global Styles: `styles/globals.css`
- Animation Presets: `lib/animations.js`

### Components (Build Section-by-Section)
- **Navbar**: `components/Navbar.jsx` (desktop + mobile menu)
- **Footer**: `components/Footer.jsx`
- **Hero**: `components/Hero.jsx`
- **Brand Intro**: `components/BrandIntro.jsx`
- **Services**: `components/ServiceCard.jsx`
- **Process**: `components/ProcessSection.jsx`
- **Projects**: `components/ProjectCard.jsx`
- **CTA**: `components/CTASection.jsx`
- **Contact Form**: `components/ContactForm.jsx`

### Pages
- Home: `app/page.jsx`
- About: `app/about/page.jsx`
- Services: `app/services/page.jsx`
- Projects: `app/projects/page.jsx`
- Process: `app/process/page.jsx`
- Contact: `app/contact/page.jsx`

### Backend
- Supabase Client: `lib/supabaseClient.js`

## Design System Quick Reference

### Colors
```js
const COLORS = {
  luxuryBlack: '#0B0B0A',      // Main dark sections, text
  softIvory: '#F8F5EF',        // Light background
  champagneGold: '#D6B56D',    // Primary accent
  deepGold: '#8A6A28',         // Secondary accent
  charcoal: '#1A1A18',         // Cards, secondary sections
};
```

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Spacing
- Mobile: 20px padding
- Tablet: 24px padding
- Desktop: 32px padding

### Animation
- Duration: 0.6s–1s
- Easing: smooth cubic-bezier
- Delay: subtle (0.1–0.2s stagger)

## Key Rules to Remember

✓ **Build section-by-section** — don't rush full page
✓ **Wait for visual direction** — don't guess layout
✓ **Keep premium feeling** — no cheap shadows or random colors
✓ **Mobile first** — test hamburger nav, 15px+ text, 20–24px padding
✓ **Use design tokens** — colors from constants.js
✓ **Smooth animation** — premium, calm, elegant
✓ **Responsive always** — desktop, tablet, mobile must work
✓ **Don't edit CLAUDE.md** — brand brief is locked

## Quick Commands

```bash
# Start dev server
npm run dev

# Build for production
npm build

# Run production build locally
npm start

# Lint code
npm run lint
```

## Testing Checklist

Before marking section complete:

- [ ] Desktop view (1025px+)
- [ ] Tablet view (641–1024px)
- [ ] Mobile view (320–640px)
- [ ] All text readable (15px minimum on mobile)
- [ ] Buttons easy to tap on mobile
- [ ] Animation smooth and not distracting
- [ ] Colors match brand system
- [ ] Spacing consistent with design tokens
- [ ] No broken links or console errors
- [ ] Form submission works (if applicable)

## Next Steps

1. ✓ Project structure complete
2. → Run `npm install`
3. → Setup Supabase environment variables
4. → Create Supabase table
5. → Run `npm run dev`
6. → **Provide visual direction for Navbar + Hero section**
7. → Build section by section

---

**All files organized. Ready for development. Waiting for visual direction to start building sections.**
