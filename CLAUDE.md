# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Development:**
```bash
npm run dev     # Start dev server at http://localhost:3000
npm run build   # Production build (includes static generation)
npm start       # Start production server
npm run lint    # Run ESLint
```

## Architecture

**Tech Stack:** Next.js 13 (App Router), TypeScript, Tailwind CSS, React

### Blog System

- **Content**: Markdown files in `posts/` directory
- **Frontmatter**: Each post requires `title`, `description`, and `date` (ISO format: 'YYYY-MM-DD')
- **Processing**: `lib/api-static.ts` handles all markdown parsing and post retrieval
  - Uses unified → remark → rehype pipeline
  - Shiki for syntax highlighting (poimandres theme)
  - Parser is memoized for build performance (~60s → ~10s improvement)
  - `getPostBySlug(slug)`: Fetch single post by filename
  - `getAllPosts()`: Returns all posts sorted by date (newest first)

### Routing Structure (App Router)

- `/` - Home page showing recent posts (configurable via NUM_RECENT_POSTS)
- `/posts/[slug]` - Individual post pages (statically generated via generateStaticParams)
- `/all` - All posts page
- `/about` - About page

### Key Components

- `Navbar` - Site navigation
- `PostPreview` - Post card/preview display
- `RenderPosts` - Grid layout for post lists
- `SocialLinks` - Social media links

### Styling

- Tailwind CSS with dark mode support (system preference)
- Typography plugin for prose styling
- Stone color palette (50/950 for light/dark themes)
- Montserrat font via next/font

### Static Generation

All blog posts are statically generated at build time using Next.js 13's `generateStaticParams()`. When adding new posts, simply create a `.md` file in `posts/` and rebuild.