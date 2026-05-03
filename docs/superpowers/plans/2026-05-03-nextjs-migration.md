# LeanOn Creator Network — Next.js Migration & Deployment Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the existing single-file HTML site into a Next.js 14 App Router project, push to GitHub, and deploy live on Vercel.

**Architecture:** App Router with one route (`/`). CSS stays as a single `globals.css` (no Tailwind needed — design is custom). Components split by section for maintainability.

**Tech Stack:** Next.js 14, TypeScript, CSS Modules (globals.css), next/font/google, gh CLI, Vercel CLI

---

## File Map

| Path | Role |
|---|---|
| `app/layout.tsx` | Root layout — fonts, metadata, `<html>` shell |
| `app/page.tsx` | Home page — imports all section components |
| `app/globals.css` | All CSS (ported from index.html) |
| `components/Nav.tsx` | Fixed navigation bar |
| `components/Hero.tsx` | Hero section |
| `components/About.tsx` | "Who We Are" section |
| `components/Creators.tsx` | 8-card services grid |
| `components/Apply.tsx` | Application form |
| `components/Contact.tsx` | Contact links grid |
| `components/Footer.tsx` | Footer bar |
| `next.config.ts` | Next.js config |
| `package.json` | Dependencies |

---

### Task 1: Install tooling

**Files:** none (global installs)

- [ ] Install gh CLI
```bash
brew install gh
```
Expected: `gh version 2.x.x`

- [ ] Authenticate gh CLI
```bash
gh auth login
```
Follow prompts: GitHub.com → HTTPS → Login with browser

- [ ] Install Vercel CLI
```bash
npm install -g vercel
```
Expected: `vercel --version` prints version

---

### Task 2: Scaffold Next.js project

**Files:** Creates full `package.json`, `tsconfig.json`, `next.config.ts`, `app/` skeleton

- [ ] Scaffold into current directory
```bash
cd "/Users/jtlu/Projects/LeanOn Creator Network LLC"
npx create-next-app@latest . --typescript --no-eslint --no-tailwind --src-dir=false --app --import-alias="@/*" --yes
```
Expected: scaffold completes, `package.json` present

- [ ] Remove boilerplate files
```bash
rm -f app/page.tsx app/globals.css app/layout.tsx public/vercel.svg public/next.svg
```

- [ ] Verify dev server starts
```bash
npm run dev &
sleep 4 && curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 && kill %1
```
Expected: `200`

---

### Task 3: Global CSS

**Files:** Create `app/globals.css`

- [ ] Create `app/globals.css` with all design tokens and styles (ported from `index.html`)

- [ ] Commit
```bash
git add app/globals.css
git commit -m "feat: add global CSS design system"
```

---

### Task 4: Root layout

**Files:** Create `app/layout.tsx`

- [ ] Create `app/layout.tsx`
```tsx
import type { Metadata } from 'next'
import { Bebas_Neue, Syne, Outfit } from 'next/font/google'
import './globals.css'

const bebasNeue = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-bebas' })
const syne = Syne({ subsets: ['latin'], variable: '--font-syne' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'LeanOn Creator Network LLC — TikTok LIVE Creator Network',
  description: 'A U.S.-based TikTok LIVE Creator Network helping creators grow through livestream training, content strategy, schedule management, and monetization support.',
  openGraph: {
    title: 'LeanOn Creator Network LLC',
    description: 'U.S.-based TikTok LIVE Creator Network',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bebasNeue.variable} ${syne.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  )
}
```

- [ ] Commit
```bash
git add app/layout.tsx
git commit -m "feat: add root layout with fonts and metadata"
```

---

### Task 5: Section components

**Files:** Create all 7 components in `components/`

- [ ] Create `components/Nav.tsx`
- [ ] Create `components/Hero.tsx`
- [ ] Create `components/About.tsx`
- [ ] Create `components/Creators.tsx`
- [ ] Create `components/Apply.tsx` (with form submit handler using `'use client'`)
- [ ] Create `components/Contact.tsx`
- [ ] Create `components/Footer.tsx`

- [ ] Commit
```bash
git add components/
git commit -m "feat: add all section components"
```

---

### Task 6: Home page

**Files:** Create `app/page.tsx`

- [ ] Create `app/page.tsx`
```tsx
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Creators from '@/components/Creators'
import Apply from '@/components/Apply'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Creators />
      <Apply />
      <Contact />
      <Footer />
    </>
  )
}
```

- [ ] Verify dev server renders correctly
```bash
npm run dev
# open http://localhost:3000
```

- [ ] Commit
```bash
git add app/page.tsx
git commit -m "feat: wire up home page with all sections"
```

---

### Task 7: Delete old index.html

- [ ] Remove the original HTML file
```bash
rm index.html
```

- [ ] Commit
```bash
git add -A
git commit -m "chore: remove legacy index.html"
```

---

### Task 8: GitHub

- [ ] Create GitHub repo and push
```bash
gh repo create leanon-creator-network --public --source=. --remote=origin --push
```
Expected: repo URL printed, code pushed to `main`

---

### Task 9: Vercel deployment

- [ ] Deploy to Vercel
```bash
vercel --yes
```
Follow prompts: link to Vercel account, auto-detect Next.js

- [ ] Promote to production
```bash
vercel --prod
```
Expected: live URL printed (e.g. `leanon-creator-network.vercel.app`)

---

## Contact info to update after deployment

| Field | Placeholder | Replace with |
|---|---|---|
| Email | `contact@leanoncreators.com` | Real company email |
| Instagram | `@leanoncreators` | Real IG handle |
| TikTok | `@leanoncreators` | Real TikTok handle |
| Discord | `discord.gg/leanon` | Real invite link |
