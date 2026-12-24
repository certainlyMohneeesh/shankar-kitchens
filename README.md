# Shankar Kitchens'

A responsive website for Shankar Kitchens in Pashan, Pune. It presents the daily menu, Indian salad options, the Dear Mutton Lovers menu, and catering services, with ordering and enquiries directed to WhatsApp or phone.

## Tech Stack

- Next.js 15 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion and Lucide React
- Bun for dependency management (`bun.lock`)

## Requirements

- [Bun](https://bun.sh/) installed
- Git

## Run Locally

```bash
bun install --frozen-lockfile
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server reloads as files change.

## Available Commands

| Command | Description |
| --- | --- |
| `bun run dev` | Start the local development server |
| `bun run build` | Create an optimized production build |
| `bun run start` | Serve the production build locally |

To check a production build locally:

```bash
bun run build
bun run start
```

## Project Structure

```text
src/
  app/                 App Router entry point, layout, and global styles
  components/          Page sections and shared UI
  config/              Feature configuration
  data/                Business information and menu data
  lib/                 Shared helpers, including WhatsApp links
  types/               TypeScript data types
```

Update menu items, prices, contact details, and business information in `src/data/kitchen-data.ts`. Shared TypeScript data contracts are in `src/types/kitchen.ts`.

## Deploy

This is a standard Next.js application and can be deployed to Vercel or another host that supports Next.js.

For Vercel:

1. Import the Git repository into Vercel.
2. Keep the framework preset set to **Next.js**; the build command is `bun run build`.
3. Deploy. Vercel detects the Bun lockfile and configures the install command.

For a Node.js host, install dependencies from the lockfile, run `bun run build`, and start the app with `bun run start`. The host must provide a supported Node.js runtime and route web traffic to the port assigned through its `PORT` environment variable.

No environment variables are required by the current app. Do not commit local `.env` files; the repository ignores them.
