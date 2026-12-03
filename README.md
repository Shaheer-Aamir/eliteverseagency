# Shaheer Aamir Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Lenis.

## Run locally

1. Install Node.js 20 or newer from https://nodejs.org (check with `node -v`).
2. Unzip this folder and open it in VS Code (File > Open Folder).
3. Open the VS Code terminal (Ctrl + `) and run:

   npm install
   npm run dev

4. Open http://localhost:3000 in your browser.

The page hot-reloads when you save a file. Stop the server with Ctrl + C.

## Where things are

- data/content.ts: all text, nav links, social links, marquee items. Replace the TODO email, domain and social links here.
- public/images/shaheer.png: your hero photo.
- components/sections/Hero.tsx: the hero section.
- components/layout: navbar, smooth scroll, custom cursor.
- components/ui: pill button, rotating badge, marquee strip.
- app/globals.css: colors, fonts and animations (change the lime in --color-lime).

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. On vercel.com choose Add New > Project, import the repo, and click Deploy.

## Contact form setup (emails to your inbox)

The form posts to app/api/contact/route.ts, which sends the email through Resend.

1. Sign up free at https://resend.com using shaheeraamir.me@gmail.com.
2. Go to API Keys and create a key.
3. In the project root, copy .env.example to .env.local and paste the key:

   RESEND_API_KEY=re_your_key_here
   CONTACT_TO_EMAIL=shaheeraamir.me@gmail.com

4. Restart `npm run dev` and send a test message.

Note: with the default test sender (onboarding@resend.dev), Resend only delivers to the email you signed up with, which is why step 1 uses your Gmail. To send from your own domain later, verify it in Resend and set CONTACT_FROM_EMAIL.

On Vercel: Project Settings > Environment Variables, add the same RESEND_API_KEY and CONTACT_TO_EMAIL, then redeploy.

## SEO and launch checklist

1. Deploy to Vercel (see above). Add these environment variables in Vercel > Settings > Environment Variables: RESEND_API_KEY, CONTACT_TO_EMAIL, and NEXT_PUBLIC_SITE_URL (your final address, for example https://shaheeraamir.com). Redeploy after adding them.
2. Buy or connect a domain that contains your name (shaheeraamir.com is ideal) in Vercel > Settings > Domains.
3. Add the site to Google Search Console, verify the domain, and submit https://your-domain/sitemap.xml. Use "Request indexing" for the homepage.
4. Put your site link in the website field of your LinkedIn, GitHub and Instagram profiles, in your CV, and in your email signature. These links are the strongest signal for ranking on your name.
5. After deploying, test the share preview at https://www.linkedin.com/post-inspector/ (and re-scrape if you change the image). WhatsApp refreshes its preview automatically after a while.
6. Edit the title, description and keywords in app/layout.tsx and data/content.ts (seoTitle, seoDescription).
