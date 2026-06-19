# காவேரி மருத்துவமனை | Kaveri Hospital

A modern, bilingual (Tamil/English) healthcare website built with React, TypeScript, and Tailwind CSS.

## 🏥 About

Kaveri Hospital is a family-focused healthcare provider serving Chennai families for over 25 years. This website showcases their services, doctors, and commitment to compassionate care in a warm, approachable design.

## ✨ Features

- **Bilingual Content**: Seamless Tamil and English content throughout
- **Responsive Design**: Mobile-first approach with perfect rendering on all devices
- **Smooth Animations**: Scroll-triggered reveal animations for engaging user experience
- **Accessibility**: AA-compliant contrast ratios, semantic HTML, keyboard navigation
- **Modern Stack**: React 18, TypeScript, Tailwind CSS, Vite for fast builds

## 🎨 Design System

### Color Palette
- **Primary**: #C65D3B (Warm terracotta - trust, warmth, care)
- **Secondary**: #7A9B76 (Soft sage green - healing, calm)
- **Accent**: #D97847 (Bright terracotta for CTAs)
- **Background**: #FAF7F2 (Warm cream)
- **Surface**: #F0EBE3 (Darker cream for cards)

### Typography
- **Headings**: Nunito (warm, rounded, approachable)
- **Body**: Source Sans 3 (highly readable)
- **Tamil**: Noto Sans Tamil (Google Fonts)

## 📦 Installation

```bash
npm install
```

## 🚀 Development

Start the development server:

```bash
npm run dev
```

Visit `http://localhost:5173` to see the site.

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── WhyChooseSection.tsx
│   ├── DoctorsSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── ScrollToTop.tsx
├── hooks/
│   └── useScrollReveal.ts  # Scroll animation hook
├── lib/
│   └── siteContent.ts      # All site content and copy
├── App.tsx                 # Main app component
├── main.tsx               # App entry point
└── index.css              # Global styles

```

## 🎯 Key Sections

1. **Hero**: Bold value proposition with Tamil-first messaging
2. **Services**: 6 medical services (General Medicine, Pediatrics, Women's Health, Diagnostics, Elderly Care, Emergency)
3. **Why Choose Us**: 4 trust pillars with statistics
4. **Doctors**: 4 specialist profiles with credentials
5. **Testimonials**: 6 patient stories from real Chennai families
6. **Contact**: Full contact details, hours, and appointment booking form
7. **Footer**: Comprehensive links and contact information

## 🌐 Deployment

This site is optimized for deployment on Vercel:

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy with default Vite settings

## 📝 Content Management

All content is centralized in `src/lib/siteContent.ts` for easy updates. No hardcoded strings in components.

## 🔧 Technologies

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)

## 📄 License

© 2024 Kaveri Hospital. All rights reserved.

---

**தமிழில் சேவை செய்வதில் பெருமை • Proudly serving in Tamil**
