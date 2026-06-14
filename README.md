# Phani's Professional Portfolio

A modern, responsive, and professional portfolio website for Phani Venkata Nagaraju Araja, UI/UX Designer.

## 🚀 Features

- **Modern Design**: Clean, professional design inspired by premium portfolios (Vercel, Stripe, Linear)
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Dark Mode**: Built-in dark mode support with system preference detection
- **Smooth Animations**: Framer Motion animations for engaging interactions
- **SEO Optimized**: Proper metadata, Open Graph tags, and semantic HTML
- **Performance**: Optimized images, lazy loading, and efficient code splitting
- **TypeScript**: Fully typed for better development experience
- **Tailwind CSS**: Utility-first CSS with custom theme configuration
- **Accessible**: WCAG compliant with proper ARIA labels and semantic markup

## 📋 Sections

1. **Hero** - Introduction with CTA buttons
2. **About** - Professional summary and key strengths
3. **Skills** - Categorized skills with progress indicators
4. **Experience** - Professional timeline with achievements
5. **Projects** - Featured projects with detailed descriptions
6. **Education** - Academic background and certifications
7. **Contact** - Contact form and direct messaging

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone or download the project**

```bash
cd portfolio-nextjs
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Run development server**

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio.

## ⚙️ Configuration

### Personal Information

Edit `src/constants/portfolio-data.ts` to update:
- Personal details (name, title, email, phone, location)
- Bio and about section
- Skills and expertise
- Work experience
- Projects and case studies
- Education and certifications
- Contact information
- Social media links

### Styling

Customize the theme in `tailwind.config.ts`:
- Color scheme (primary, secondary, accent)
- Typography
- Animations
- Breakpoints

### Metadata

Update `app/layout.tsx` for:
- Site title and description
- Open Graph tags
- Twitter card information
- Favicon and other assets

## 🎨 Customization

### Adding Projects

In `src/constants/portfolio-data.ts`, add projects to the `projects` array:

```typescript
{
  id: 5,
  title: 'Your Project Title',
  subtitle: 'Web Application',
  description: 'Brief description...',
  // ... other properties
}
```

### Changing Colors

Edit Tailwind color variables in `tailwind.config.ts` and `app/globals.css`.

### Adding Sections

1. Create a new component in `app/components/sections/`
2. Import and add it to `app/page.tsx`

### Custom Fonts

Import from Google Fonts in `app/layout.tsx`:

```typescript
import { YourFont } from 'next/font/google'

const font = YourFont({ subsets: ['latin'] })
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

Test on different devices using browser DevTools.

## 🌙 Dark Mode

Dark mode is automatically enabled based on system preferences. Users can toggle via the theme button in the navigation.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js
5. Deploy!

### Environment Variables

Create `.env.local` for any sensitive configuration:

```bash
NEXT_PUBLIC_SITE_URL=https://yoursite.com
```

### Building for Production

```bash
npm run build
npm run start
```

## 📊 Performance

- Lighthouse Score: 90+
- Core Web Vitals optimized
- Image optimization
- Code splitting and lazy loading
- Static site generation where possible

## 🔍 SEO

- Semantic HTML structure
- Meta tags and descriptions
- Open Graph tags for social sharing
- Sitemap generation
- Mobile-first indexing

## ♿ Accessibility

- WCAG 2.1 Level AA compliance
- Keyboard navigation
- ARIA labels
- Color contrast ratios
- Screen reader support

## 📝 Content Management

All content is stored in `src/constants/portfolio-data.ts` as a single source of truth. This makes it easy to:
- Update information globally
- Maintain consistency
- Export data for other uses
- Version control content separately

## 🐛 Troubleshooting

### Development Server Issues

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Run dev server again
npm run dev
```

### Build Issues

```bash
# Check for TypeScript errors
npm run type-check

# Run lint
npm run lint
```

## 📄 License

This portfolio template is provided as-is for personal use.

## 🤝 Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

## 🎯 Next Steps

1. Update `src/constants/portfolio-data.ts` with your information
2. Add project images to `public/images/`
3. Update favicon and social meta images
4. Deploy to Vercel
5. Share your portfolio!

---

**Created with ❤️ for Phani Venkata Nagaraju Araja**
