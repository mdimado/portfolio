# Mohammed Imaduddin — Portfolio

Personal portfolio built with **Next.js 15 + TypeScript + Tailwind CSS**.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel (recommended — free)

```bash
npm i -g vercel
vercel
```

Or push to GitHub → import at vercel.com → auto-deploy on every push.

## Project Structure

```
imad-portfolio/
├── app/
│   ├── layout.tsx       # Root layout, fonts, metadata
│   ├── page.tsx         # Page composition
│   └── globals.css      # Theme variables, animations, base styles
├── components/
│   ├── Cursor.tsx       # Custom orange cursor
│   ├── Nav.tsx          # Sticky nav with scroll detection
│   ├── Hero.tsx         # Hero + terminal card
│   ├── Experience.tsx   # Work experience timeline
│   ├── Projects.tsx     # Project grid with filter
│   ├── Skills.tsx       # Skills grid + leadership
│   ├── Contact.tsx      # Contact section
│   ├── Footer.tsx       # Footer
│   └── RevealProvider.tsx  # Scroll reveal (IntersectionObserver)
├── public/
│   └── Imad_Resume.pdf  # Drop your resume PDF here
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Customization

### Update links
- `components/Contact.tsx` — update LinkedIn/GitHub URLs
- `components/Projects.tsx` — update project GitHub links
- `components/Nav.tsx` — update email in "hire me" button

### Add your resume
Drop your PDF as `public/Imad_Resume.pdf` — the "résumé ↗" button in the hero links to it.

### Colors
All colors are in `app/globals.css` under `:root`. Change `--orange: #FF6B1A` to anything.

### Add a project
In `components/Projects.tsx`, add an entry to the `projects` array:
```ts
{
  num: "07",
  name: "Your Project",
  desc: "Description.",
  tags: ["Go", "Docker"],
  link: "https://github.com/...",
  category: "security", // or "software"
}
```
