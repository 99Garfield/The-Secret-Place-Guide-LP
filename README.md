# The Secret Place Guide Landing Page

A modern, mobile-first landing page for faith-based content targeting high school students. Built with Next.js 14, TypeScript, and Tailwind CSS.

## ☕ Design Philosophy

**"Getting Coffee with Jesus"** - Warm, inviting, approachable. Think coffee shop vibes with warm earth tones, clean design, and genuine authenticity.

## 🚀 Features

- **Mobile-First Responsive Design** - Optimized for all devices
- **Smooth Animations** - Subtle Framer Motion animations with reduced-motion support
- **Email Capture** - Mailchimp integration for newsletter signups
- **PDF Download** - Automatic download of starter guide after signup
- **SEO Optimized** - Complete metadata, Open Graph tags, sitemap, and robots.txt
- **Fast & Performant** - Optimized images, lazy loading, excellent Lighthouse scores
- **Deploy-Ready** - Configured for Vercel with one-click deployment

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- A Mailchimp account (for email capture)

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
MAILCHIMP_API_KEY=your_api_key
MAILCHIMP_SERVER_PREFIX=us12
MAILCHIMP_AUDIENCE_ID=your_audience_id
```

#### Getting Mailchimp Credentials:

1. **API Key**: 
   - Go to Mailchimp Account → Profile → Extras → API keys
   - Generate a new API key

2. **Server Prefix**: 
   - Look at your Mailchimp dashboard URL: `https://usX.admin.mailchimp.com`
   - The `usX` part is your server prefix (e.g., us12, us19)

3. **Audience ID**: 
   - Go to Audience → Settings → Audience name and defaults
   - Find "Audience ID" (looks like: a1b2c3d4e5)

### 3. Add Your PDF

Place your Secret Place Starter Guide PDF in:

```
public/downloads/secret-place-starter-guide.pdf
```

**Important**: The PDF must be named exactly `secret-place-starter-guide.pdf` or update the filename in `components/EmailCaptureForm.tsx`.

### 4. Customize Social Links

Update social media handles in `components/ConnectSection.tsx`:

```typescript
// Replace placeholder handles with real ones
href="https://www.tiktok.com/@YOUR_HANDLE"
href="https://www.instagram.com/YOUR_HANDLE"
// etc.
```

### 5. Replace Placeholder Images (Optional)

The site includes SVG placeholders. Replace these with real images:

- `public/images/hero-placeholder.svg` - Main hero image (1200x600px recommended)
- `public/images/matheus-profile-placeholder.svg` - Profile photo (200x200px, circular)

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard (Settings → Environment Variables)
4. Deploy!

Alternatively, use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Environment Variables on Vercel

Add these in your Vercel project settings:

- `NEXT_PUBLIC_SITE_URL`
- `MAILCHIMP_API_KEY`
- `MAILCHIMP_SERVER_PREFIX`
- `MAILCHIMP_AUDIENCE_ID`

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── subscribe/          # Mailchimp API endpoint
│   ├── contact/                # Contact page
│   ├── privacy/                # Privacy policy page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main landing page
│   ├── icon.tsx                # Favicon generator
│   ├── opengraph-image.tsx     # OG image generator
│   ├── sitemap.ts              # Sitemap generator
│   └── robots.ts               # Robots.txt
├── components/
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── ChallengeTeaser.tsx
│   ├── ConnectSection.tsx
│   ├── Container.tsx
│   ├── EmailCaptureForm.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── MotionInView.tsx
│   ├── OfferSection.tsx
│   ├── Section.tsx
│   ├── SocialIconButton.tsx
│   └── StorySection.tsx
├── public/
│   ├── downloads/              # Place your PDF here
│   ├── images/                 # Hero and profile images
│   └── textures/               # Background textures
├── tailwind.config.ts          # Custom color palette
└── vercel.json                 # Vercel deployment config
```

## 🎨 Customization

### Color Palette

The warm coffee-shop palette is defined in `tailwind.config.ts`:

- **Cream** - Soft backgrounds (cream-50 to cream-900)
- **Coffee** - Text and accents (coffee-50 to coffee-900)
- **Warm** - Primary CTAs (warm-50 to warm-900)

### Typography

Using Inter font (automatically loaded via Next.js font optimization).

### Animations

Smooth scroll-triggered animations via Framer Motion with automatic reduced-motion support.

## 🔧 Optional Features

### Google Analytics

Uncomment the Google Analytics code in `app/layout.tsx` and add your tracking ID:

```typescript
// Uncomment and add your GA_MEASUREMENT_ID
```

Also uncomment the optional GA tracking in `components/EmailCaptureForm.tsx` to track PDF downloads.

## 📱 Testing

- **Mobile**: Test on real devices or use browser DevTools
- **Email Flow**: Test the complete signup → email → PDF download flow
- **Accessibility**: Use Lighthouse and screen readers
- **Performance**: Run Lighthouse audit (target: 90+ scores)

## 🐛 Troubleshooting

### Mailchimp Not Working

- Check that all environment variables are set correctly
- Verify API key has proper permissions
- Check server prefix matches your Mailchimp region
- Look for errors in browser console and server logs

### PDF Not Downloading

- Ensure PDF exists at `public/downloads/secret-place-starter-guide.pdf`
- Check browser console for download errors
- Verify file size is reasonable (<5MB recommended)

### Build Errors

```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

## 📄 License

© 2026 Matheus Martins. All rights reserved.

## 💬 Support

Questions or need help? 

- Email: hello@thesecretplaceguide.com
- Instagram: [@matheusmartins](https://instagram.com/matheusmartins)

---

Built with ❤️ for students seeking Jesus

