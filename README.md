# Blog App

A modern, server-side rendered blog application built with Next.js 16 and Tailwind CSS v4, fetching content from a REST mock API.

---

## Tech Stack

- **Framework** — [Next.js 16](https://nextjs.org/) (App Router)
- **Language** — TypeScript
- **Styling** — [Tailwind CSS v4](https://tailwindcss.com/)
- **Data** — [MockAPI](https://mockapi.io/) REST endpoint
- **Rendering** — Server-Side Rendering (SSR) via React Server Components

---

## Features

- SSR blog listing page with hero feature section and article grid
- SSR individual blog post pages with related articles
- Client-side category filtering with zero layout shift
- Responsive 3-column grid layout
- Sticky navigation bar
- Author avatars, publish dates, and category badges on each card

---

## Project Structure

```
blog-app-next/
├── app/
│   ├── layout.tsx          # Root layout (font, metadata)
│   ├── page.tsx            # Home page — SSR blog listing
│   ├── globals.css         # Global styles & Tailwind import
│   └── blog/
│       └── [id]/
│           └── page.tsx    # Individual blog post — SSR
├── components/
│   ├── Navbar.tsx          # Sticky top navigation
│   ├── Footer.tsx          # Site footer with link columns
│   ├── HeroSection.tsx     # Featured articles hero grid
│   ├── BlogCard.tsx        # Reusable article card
│   └── BlogSection.tsx     # Category filter + article grid (Client Component)
├── lib/
│   ├── api.ts              # Fetch functions for the mock API
│   ├── types.ts            # TypeScript interfaces
│   └── utils.ts            # Shared helpers (category assignment)
└── next.config.ts          # Next.js config (remote image patterns)
```

---

## API

Base URL: `https://6a415c031ff1d27becc17b9e.mockapi.io/api`

| Method | Endpoint         | Description            |
|--------|------------------|------------------------|
| GET    | `/articles`      | Fetch all articles     |
| GET    | `/articles/:id`  | Fetch a single article |
| POST   | `/articles`      | Create an article      |
| PUT    | `/articles/:id`  | Update an article      |
| DELETE | `/articles/:id`  | Delete an article      |

### Article Schema

| Field         | Type   | Source                        |
|---------------|--------|-------------------------------|
| `id`          | string | Object ID                     |
| `createdAt`   | string | Faker `date.recent`           |
| `author`      | string | Faker `name.fullName`         |
| `avatar`      | string | Faker `image.avatar`          |
| `title`       | string | Faker `lorem.text`            |
| `description` | string | Faker `lorem.paragraph`       |
| `slug`        | string | Faker `lorem.slug`            |
| `coverImage`  | string | Faker `image.urlPicsumPhotos` |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone <repo-url>
cd blog-app-next
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Pages

| Route       | Description                                         |
|-------------|-----------------------------------------------------|
| `/`         | Blog listing — hero section + filterable grid       |
| `/blog/:id` | Full blog post with cover image and related articles |

---

## License

MIT
