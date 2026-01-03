# 🚀 Quick Start Guide

Your landing page is ready! Here's what you need to know.

## ✅ What's Been Built

✨ **Complete landing page** with 6 sections:
- Hero with coffee-shop aesthetic
- Personal story section
- Offer section with email capture form
- 21-Day Challenge teaser (January 2026)
- Social media connections
- Footer with privacy & contact links

🎨 **Beautiful Design**:
- Warm earth-tone color palette (browns, creams, oranges)
- Smooth Framer Motion animations
- Mobile-first responsive design
- SVG placeholder images included

🔧 **Full Functionality**:
- Mailchimp email capture (ready to configure)
- Automatic PDF download after signup
- SEO optimized (metadata, sitemap, robots.txt)
- Contact & Privacy pages
- Vercel deployment ready

## 🏃 Running the Site

The dev server is currently running at: **http://localhost:3000**

To stop it: `Ctrl + C` in the terminal

To start it again:
```bash
npm run dev
```

## 📝 Next Steps (Before Launch)

### 1. Add Your PDF (Required)
Place your PDF file at:
```
public/downloads/secret-place-starter-guide.pdf
```

### 2. Configure Mailchimp (Required for email capture)
Edit `.env.local` (or create it):
```env
MAILCHIMP_API_KEY=your_key_here
MAILCHIMP_SERVER_PREFIX=us12
MAILCHIMP_AUDIENCE_ID=your_id_here
```

See the full README.md for detailed instructions on getting these values.

### 3. Update Social Media Links (Recommended)
Edit `components/ConnectSection.tsx` and replace placeholder handles:
- TikTok: @matheusmartins
- Instagram: @matheusmartins
- Twitter/X: @matheusmartins
- LinkedIn: Update the URL

### 4. Replace Placeholder Images (Optional)
Replace these SVG files with real photos:
- `public/images/hero-placeholder.svg` (coffee/journal/Bible scene)
- `public/images/matheus-profile-placeholder.svg` (your profile photo)

Use Next.js Image component - just replace the SVGs with JPG/PNG files (same names).

## 🚀 Deploy to Vercel

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and import your repo

3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL` = your production URL
   - `MAILCHIMP_API_KEY`
   - `MAILCHIMP_SERVER_PREFIX`
   - `MAILCHIMP_AUDIENCE_ID`

4. Deploy! ✨

## 🎨 Customization Tips

### Colors
Edit `tailwind.config.ts` to adjust the color palette.

### Content
Main content is in these files:
- `components/HeroSection.tsx` - Headline & hero
- `components/StorySection.tsx` - Your story
- `components/OfferSection.tsx` - Guide offer
- `components/ChallengeTeaser.tsx` - 21-day challenge

### Fonts
Currently using Inter. To change, edit `app/layout.tsx`.

## 🧪 Testing Checklist

Before going live:
- [ ] Test email signup (with real Mailchimp credentials)
- [ ] Verify PDF downloads correctly
- [ ] Check all social media links work
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit (target 90+ scores)
- [ ] Update contact email in `app/contact/page.tsx`

## 📊 Performance

Current build stats:
- ✅ First Load JS: ~149 kB (excellent)
- ✅ All pages statically generated
- ✅ Optimized images
- ✅ Fast build time

## 🐛 Troubleshooting

**Mailchimp not working?**
- Make sure .env.local has correct values
- Check console for errors
- Site works fine without Mailchimp (shows friendly error)

**PDF not downloading?**
- Verify file exists at exact path
- Check filename matches exactly

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

## 📚 Documentation

Full documentation is in `README.md`.

---

**Need help?** Check the README or open an issue in the repo.

Built with ❤️ for The Secret Place Guide

