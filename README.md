# Semantic Search Example

![App Preview](https://imgix.cosmicjs.com/9b8e6b50-7fbb-11f1-b081-9761fd9e5531-autopilot-photo-1620712943543-bcc4688e7485-1784057917038.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A clean, modern documentation site that demonstrates [Cosmic](https://www.cosmicjs.com) semantic search. Search your docs by meaning instead of exact keywords, powered by the Cosmic Content RAG API. Built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- 🔍 **Semantic Search** — Natural-language search powered by the Cosmic Content RAG (`/ai/search`) endpoint that ranks results by meaning, not keywords
- 📄 **Docs Library** — Browse documentation articles organized by category and doc type
- 🏷️ **Category Pages** — Filter and explore docs grouped into categories
- ⚡ **Server-Side Rendering** — Fast, SEO-friendly pages using Next.js App Router server components
- 🎨 **Docs-Style UI** — Modern, minimal design inspired by the Cosmic documentation
- 📱 **Fully Responsive** — Looks great on desktop, tablet, and mobile

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a568ff92b9b385b8eac4153&clone_repository=6a5690e22b9b385b8eac4191)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Create a new simple site that demonstrates Cosmic semantic search"

### Code Generation Prompt

> "Create a new simple site that demonstrates Cosmic semantic search"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) — App Router, Server Components
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS + Content RAG API

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account and bucket with `categories` and `docs` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set environment variables (these are provided automatically by Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

> **Note:** The `COSMIC_WRITE_KEY` is required for semantic search — the Content RAG `/ai/search` endpoint requires a bucket write key.

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

Fetching docs with connected category data using `depth`:

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: docs } = await cosmic.objects
  .find({ type: 'docs' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

Semantic search via the Content RAG API:

```typescript
const res = await fetch(
  `https://workers.cosmicjs.com/v3/buckets/${bucketSlug}/ai/search`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${writeKey}`,
    },
    body: JSON.stringify({ query, type: 'docs', limit: 10 }),
  }
)
```

## Cosmic CMS Integration

This app uses two object types from your Cosmic bucket:

- **Docs** (`docs`) — title, summary, content, doc_type, category
- **Categories** (`categories`) — name, description

Learn more about querying content in the [Cosmic docs](https://www.cosmicjs.com/docs/api/objects) and semantic search in the [Content RAG docs](https://www.cosmicjs.com/docs/api/content-rag).

## Deployment Options

### Vercel

1. Push your code to GitHub
2. Import the project into [Vercel](https://vercel.com)
3. Add the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import into [Netlify](https://netlify.com)
3. Add the same environment variables
4. Deploy

<!-- README_END -->