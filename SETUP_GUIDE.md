# Portfolio Setup & Deployment Guide

## 📁 Project Structure

```
portfolio-nextjs/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx          # Main navigation with theme toggle
│   │   ├── Footer.tsx              # Footer with links and socials
│   │   └── sections/
│   │       ├── Hero.tsx            # Hero section with introduction
│   │       ├── About.tsx           # About me section
│   │       ├── Skills.tsx          # Skills with progress bars
│   │       ├── Experience.tsx      # Work experience timeline
│   │       ├── Projects.tsx        # Featured projects
│   │       ├── Education.tsx       # Education & certifications
│   │       └── Contact.tsx         # Contact form
│   ├── hooks/
│   │   └── useTheme.ts             # Dark mode theme hook
│   ├── layout.tsx                  # Root layout with metadata
│   ├── page.tsx                    # Main page composition
│   └── globals.css                 # Global styles and Tailwind
├── src/
│   ├── constants/
│   │   └── portfolio-data.ts       # All portfolio content
│   └── types/                      # TypeScript types (add as needed)
├── public/
│   └── images/                     # Project images (add here)
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.ts              # Tailwind theme configuration
├── next.config.js                  # Next.js configuration
├── postcss.config.js               # PostCSS configuration
├── vercel.json                     # Vercel deployment config
└── README.md                       # Project documentation
```

## 🚀 Getting Started

### Step 1: Initial Setup

```bash
cd portfolio-nextjs
npm install
```

### Step 2: Update Your Information

Open `src/constants/portfolio-data.ts` and update:

1. **Personal Information**
   - `name`: Your full name
   - `title`: Your professional title
   - `email`: Your email address
   - `phone`: Your phone number
   - `location`: Your location
   - `socials`: Your social media URLs

2. **Bio & About**
   - `bio`: Short introduction
   - `description`: Longer description
   - `summary`: Detailed about section

3. **Skills**
   - Add/remove UX skills
   - Add/remove UI skills
   - Add/remove design tools
   - Update skill proficiency levels (0-100)

4. **Experience**
   - Add your work experience
   - Update company, title, duration
   - Add responsibilities and achievements

5. **Projects**
   - Add all your projects
   - Include descriptions, features, technologies
   - Add project links

6. **Education & Certifications**
   - Update your education
   - Add certifications

7. **Contact**
   - Verify email and phone

### Step 3: Customize Styling (Optional)

Edit `tailwind.config.ts` to customize:
- Colors
- Typography
- Animations
- Spacing

### Step 4: Add Your Images

Place project images in `public/images/` and reference them in `portfolio-data.ts`.

## 🧪 Development

### Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

## 🌐 Deployment

### Option 1: Vercel (Recommended)

**Steps:**

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-github-url
git push origin main
```

2. Go to [vercel.com](https://vercel.com)

3. Click "Add New" → "Project"

4. Import your GitHub repository

5. Vercel will auto-detect Next.js and configure settings

6. Click "Deploy"

**Your site will be live at:** `https://your-project.vercel.app`

**Custom Domain:**
- Go to project Settings → Domains
- Add your custom domain
- Follow DNS configuration steps

### Option 2: Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build your project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=.next
```

### Option 3: Traditional Hosting

1. Build the project:
```bash
npm run build
```

2. Copy the `.next` folder to your server

3. Install Node.js on your server

4. Run:
```bash
npm run start
```

## 🎯 Post-Deployment

### 1. Custom Domain

- Update domain DNS records to point to your deployment
- Vercel will provide instructions

### 2. Google Analytics (Optional)

Add to `app/layout.tsx`:

```typescript
import Script from 'next/script'

export default function RootLayout() {
  return (
    <html>
      <head>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}');
            `,
          }}
        />
      </head>
      {/* ... */}
    </html>
  )
}
```

### 3. Contact Form

To enable email notifications:

1. Option A: Use Formspree
   - Visit formspree.io
   - Create a form
   - Update the form action in Contact.tsx

2. Option B: Use EmailJS
   - Sign up at emailjs.com
   - Update script in Contact.tsx

3. Option C: Use backend API
   - Create an API route in `app/api/contact/route.ts`
   - Implement your email service

### 4. SEO Optimization

- Update meta tags in `app/layout.tsx`
- Add your site to Google Search Console
- Submit sitemap.xml
- Update Open Graph images

### 5. Analytics & Monitoring

- Set up Google Analytics
- Configure error tracking (Sentry)
- Monitor Core Web Vitals

## 📊 Performance Optimization

### Current Optimizations
- ✅ Image optimization
- ✅ Code splitting
- ✅ CSS purging
- ✅ Minification
- ✅ Lazy loading
- ✅ Tree shaking

### Monitor Performance

```bash
npm run build
```

Check the build output for:
- Page size
- Route sizes
- Package warnings

## 🔄 Updating Content

After deployment, to update content:

1. Edit `src/constants/portfolio-data.ts`
2. Commit and push changes:
```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```
3. Vercel will automatically redeploy

## 🆘 Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Type Errors

```bash
npm run type-check
```

### Port Already in Use

```bash
# Kill process on port 3000 and restart
lsof -ti:3000 | xargs kill -9
npm run dev
```

## 📱 Testing

### Device Testing

- Test on different screen sizes (DevTools)
- Test on actual mobile devices
- Test dark mode toggle
- Test all interactive elements

### Performance Testing

```bash
# Use Lighthouse
npm run build
npm run start
# Open DevTools → Lighthouse
```

### Accessibility Testing

- Test keyboard navigation (Tab key)
- Test with screen reader
- Check color contrast
- Verify form labels

## 🎨 Customization Examples

### Change Primary Color

In `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: '#your-color-hex',
    600: '#darker-shade',
    // ... other shades
  }
}
```

### Add New Section

1. Create component in `app/components/sections/NewSection.tsx`
2. Add to `app/page.tsx`
3. Update portfolio-data.ts if needed

### Modify Navigation

Edit `app/components/Navigation.tsx`:
```typescript
const navLinks = [
  { name: 'YourLink', href: '#section-id' },
  // Add more links
]
```

## 📈 Analytics & Metrics

Track these metrics after launch:

- Page load time
- Time to interactive
- Click-through rates
- Contact form submissions
- Traffic sources
- Device/browser distribution

## 🔐 Security

- ✅ No sensitive data in frontend code
- ✅ Environment variables for secrets
- ✅ HTTPS on production
- ✅ Content Security Policy headers
- ✅ Regular dependency updates

```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update
```

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Vercel Deployment](https://vercel.com/docs)

## ✅ Launch Checklist

- [ ] Update all personal information
- [ ] Add project images and descriptions
- [ ] Test on mobile devices
- [ ] Test dark mode
- [ ] Test contact form
- [ ] Set up custom domain (optional)
- [ ] Configure analytics (optional)
- [ ] Deploy to Vercel/Netlify
- [ ] Test live site
- [ ] Add to search engines
- [ ] Share with networks

## 🎉 You're Ready!

Your portfolio is now deployed and ready to impress potential clients and employers!

For questions or support, refer to the official documentation of the technologies used.

---

**Happy launching! 🚀**
