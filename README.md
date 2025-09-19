[Live URL](https://nextjs-dashboard-teal-phi-94.vercel.app/)

## Getting Started

```bash
#Install Dependencies
npm install
#or
pnpm install
#or
yarn install

#run the project
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev

```

# 🚀 Frontend Dashboard - Developer Test (Zettabyte Technology Inc.)

This project is a **mini dashboard** built as part of the **Frontend Developer Test** for Zettabyte Technology Inc.  
It demonstrates **Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Auth.js (NextAuth)** usage with reusable components, animations, API fetching, error handling, and authentication.

---

## 🎯 Features

- ✅ **Dashboard Home** with animated stats cards
- ✅ **Posts Page**
  - Fetch posts from API
  - Reusable `Card` component
  - Animated grid with Framer Motion
  - Single Post details page
  - **Error demo** button to simulate failed API fetch
- ✅ **Users Page**
  - Fetch users from API
  - Responsive table with Name, Email, Company
  - Click row → open **animated modal** with details
- ✅ **Reusable Components**
  - `Card` → for content display
  - `Modal` → animated popup for details
  - `Loading` → animated 3-dot loader
- ✅ **Custom Hook**
  - `useFetch` → handles API calls with loading + error states
- ✅ **Authentication (Bonus)**
  - Google login via Auth.js (NextAuth)
  - Protected `/profile` page showing user details
  - Navbar with Sign In / Sign Out
- ✅ **Animations**
  - Collapsible sidebar
  - Staggered card entry
  - Modal scale/fade
  - Loading animation

---
