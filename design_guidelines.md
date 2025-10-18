# Leave Management System - Design Guidelines

## Design Approach

**Selected Approach**: Design System Hybrid (Material Design + Linear-inspired aesthetics)

**Justification**: This is a utility-focused productivity application for an academic institution requiring clarity, efficiency, and professional credibility. The design draws from Material Design for robust form handling and Linear for modern, clean aesthetics.

**Core Principles**:
- Clarity over decoration: Every element serves a functional purpose
- Institutional trust: Professional, authoritative visual language
- Role-based clarity: Clear visual distinction between Faculty and Student portals
- Efficiency-first: Quick access to primary actions (apply leave, check status)

---

## Color Palette

**Light Mode**:
- Primary: 220 90% 56% (Professional blue - institutional trust)
- Secondary: 220 20% 25% (Dark slate - headers, body text)
- Accent: 142 71% 45% (Green - approvals, success states)
- Warning: 38 92% 50% (Amber - pending status)
- Error: 0 84% 60% (Red - rejections, errors)
- Background: 0 0% 100% (Pure white)
- Surface: 220 15% 97% (Light gray - cards, sections)
- Border: 220 13% 91% (Subtle borders)

**Dark Mode**:
- Primary: 220 90% 65% (Lighter blue for contrast)
- Secondary: 220 15% 85% (Light text)
- Accent: 142 65% 55% (Softer green)
- Warning: 38 85% 60% (Softer amber)
- Error: 0 75% 65% (Softer red)
- Background: 220 18% 11% (Deep dark)
- Surface: 220 15% 16% (Card backgrounds)
- Border: 220 10% 22% (Subtle borders)

---

## Typography

**Font Families**:
- Primary: 'Inter' (Google Fonts) - UI, body text, forms
- Accent: 'Space Grotesk' (Google Fonts) - Headers, hero section

**Type Scale**:
- Hero Headline: 3.5rem/4rem (font-bold, Space Grotesk)
- Section Headers: 2.25rem/2.5rem (font-semibold, Space Grotesk)
- Card Headers: 1.5rem/2rem (font-semibold, Inter)
- Body: 1rem/1.5rem (font-normal, Inter)
- Small/Meta: 0.875rem/1.25rem (font-medium, Inter)
- Micro: 0.75rem/1rem (font-medium, Inter)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, m-6, gap-8, etc.)

**Container Strategy**:
- Max-width: max-w-7xl for main content
- Section padding: py-16 md:py-24 (vertical rhythm)
- Card padding: p-6 md:p-8
- Grid gaps: gap-6 md:gap-8

**Grid System**:
- Hero: Full-width with centered max-w-5xl content
- Features: 2-column on tablet (md:grid-cols-2), 3-column on desktop (lg:grid-cols-3)
- Dual Portal Cards: 2-column (md:grid-cols-2) for Faculty/Student selection
- Dashboard: 1-column mobile, 2-column desktop for stats/forms

---

## Component Library

**Navigation**:
- Fixed header with institute branding, navigation links, and Sign In button
- Transparent background on hero, solid with shadow on scroll
- Mobile: Hamburger menu with slide-in drawer

**Hero Section**:
- Height: 85vh minimum
- Layout: Text-left, image-right (60/40 split on desktop)
- Content: Headline, subtitle, dual CTA buttons (Faculty Portal / Student Portal)
- Background: Subtle gradient overlay (220 90% 56% to 220 85% 48%)
- Image: Campus/institute building or students/faculty collaboration scene (professional photography, right-aligned, subtle shadow)

**Portal Selection Cards** (Critical section after hero):
- Large interactive cards (min-h-80) with icons, titles, descriptions
- Faculty card: Blue accent with briefcase/academic icon
- Student card: Teal accent (180 60% 50%) with graduation cap icon
- Hover state: Slight elevation (shadow-lg to shadow-xl)
- Click action: Navigate to respective portals

**Feature Grid**:
- 3 columns (lg:grid-cols-3)
- Icons from Heroicons (outline style)
- Features: "Quick Apply", "Real-time Status", "Leave Balance", "Policy Library", "Approval Workflow", "History & Reports"
- Each card: Icon, title, 2-line description

**Leave Types Section**:
- Two-column layout (Faculty | Students)
- Chip/badge style display for each leave type
- Color coding: Casual (blue), Sick (red), Academic (purple), Sabbatical (green), Personal (amber)

**Statistics Display**:
- 4-column grid (grid-cols-2 md:grid-cols-4)
- Large numbers with labels: "Active Users", "Leaves Processed", "Average Response Time", "Approval Rate"
- Animated counters (simple fade-in on scroll)

**How It Works** (Process Flow):
- Horizontal timeline on desktop, vertical on mobile
- 4 steps: Apply → Review → Approve → Notify
- Connected by dotted lines with step numbers in circles

**Testimonials** (Optional but recommended):
- 2-column grid with quotes from faculty and students
- Include role badges and profile images (placeholder avatars)

**FAQ Accordion**:
- Single column, max-w-3xl centered
- Questions about leave policies, application process, approval times
- Expandable sections with smooth transitions

**Footer**:
- 3-column grid: Quick Links, Resources (Policy PDFs), Contact Info
- Include institute address, email, phone
- Social media icons (if applicable)
- Copyright notice and admin login link

---

## Images

**Hero Image**: 
- Description: Modern campus building or diverse group of faculty/students in a bright, professional setting (outdoor campus scene preferred)
- Placement: Right side of hero section (40% width on desktop)
- Treatment: Subtle shadow, rounded corners (rounded-2xl)

**Portal Icons**: Use Heroicons for Faculty (academic-cap or briefcase) and Students (user-group)

**Feature Icons**: Heroicons outline style - document-text, clock, chart-bar, book-open, check-circle, folder

---

## Interactions & States

**Animations**: Minimal - only subtle fade-ins on scroll for statistics and feature cards

**Button States**:
- Primary: Solid background with slight darkening on hover
- Outline on images: Backdrop blur (backdrop-blur-md) with bg-white/10

**Card Interactions**:
- Hover: Translate Y by -2px with shadow elevation
- Active: Slight scale (scale-98)

**Form Inputs** (for future pages):
- Consistent height (h-12)
- Rounded corners (rounded-lg)
- Clear focus states with primary color ring

---

## Accessibility

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Dark mode: Ensure all form inputs and text fields maintain consistent theming
- Focus indicators on all interactive elements
- Semantic HTML structure with proper headings hierarchy