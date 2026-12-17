<div align="center">

<img src="./public/logo.svg" alt="Hangry UI logo" width="128" />

# HANGRY UI

_Preview React components, WebGPU shaders and interface sounds, then install just the pieces you need._

![Last commit](https://img.shields.io/github/last-commit/ascx-labs/Hangry?style=for-the-badge&logo=git&logoColor=D9E0EE&labelColor=1E202B&color=8ad7eb)
![Languages](https://img.shields.io/github/languages/count/ascx-labs/Hangry?style=for-the-badge&logo=git&logoColor=D9E0EE&labelColor=1E202B&color=86dbd7)

**Built with**

![Next.js](https://img.shields.io/badge/Next.js-1E202B?style=for-the-badge&logo=nextdotjs&logoColor=000000)
![React](https://img.shields.io/badge/React-1E202B?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-1E202B?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-1E202B?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)
![Bun](https://img.shields.io/badge/Bun-1E202B?style=for-the-badge&logo=bun&logoColor=000000)

</div>

## Overview

Hangry UI is a component library and interactive catalog for React developers. Try a demo, inspect its source and copy the installation command into your project. The repository also contains the Next.js documentation site and shadcn registry.

## Features

- **Interactive previews** — Try individual controls and complete page sections before installing them.
- **Composable controls** — Use a Button for an action or pass `href` to render a link with the same styling.
- **Shader playground** — Adjust visual effects and copy the resulting code or share a link to your settings.
- **Sound Studio** — Compare sounds, sequence playback and create a custom installation command.

## Demo

[Browse components](https://ui.razeev.com/components) · [Explore shaders](https://ui.razeev.com/shader) · [Open Sound Studio](https://ui.razeev.com/sound/studio)

## Tech stack

- **Site** — Next.js 16, React 19, TypeScript and MDX
- **Interface** — Tailwind CSS 4, Motion and WebGPU shaders written in WGSL with vgpu
- **Tooling** — Bun, ESLint and the shadcn CLI
- **Observability** — Vercel Web Analytics, Speed Insights, PostHog and OpenTelemetry

## Getting started

To install a single component, skip to [Usage](#usage). To run the catalog locally, use Node.js 20.9 or later and Bun 1.4.1, the version pinned in [package.json](package.json).

1. **Clone the repository**

   ```bash
   git clone https://github.com/ascx-labs/Hangry.git
   ```

2. **Enter the project directory**

   ```bash
   cd Hangry
   ```

3. **Install dependencies**

   ```bash
   bun install
   ```

4. **Start the development server**

   ```bash
   bun run dev
   ```

5. **Check the catalog** — Open [localhost:3000/components](http://localhost:3000/components) and select a preview. Local development requires no PostHog credentials.

## Usage

In a project configured for shadcn, install [Code Block](https://ui.razeev.com/components/code-block) with the following command.

```bash
bunx shadcn@latest add https://ui.razeev.com/r/code-block.json
```

For another item, open its documentation and copy the installation command for Bun, npm or pnpm.

### Repository scripts

| Command                  | Purpose                                                |
| ------------------------ | ------------------------------------------------------ |
| `bun run dev`            | Start the local catalog                                |
| `bun run lint`           | Run ESLint                                             |
| `bun run shader:check`   | Validate registry shaders with GPU validation required |
| `bun run registry:check` | Check registry sources without rebuilding              |
| `bun run registry:build` | Generate registry files                                |
| `bun run build`          | Rebuild the registry and then build the Next.js site   |
| `bun run start`          | Serve an existing production build                     |

## Analytics and tracing

### Production configuration

Set both variables from [.env.example](.env.example) in the production environment before building. Both are visible to browsers.

| Variable                   | Value                                                                          |
| -------------------------- | ------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_POSTHOG_KEY`  | PostHog project token beginning with `phc_`. Never use a personal API key.     |
| `NEXT_PUBLIC_POSTHOG_HOST` | Regional ingestion origin. The hosted catalog uses `https://eu.i.posthog.com`. |

[Browser analytics](lib/analytics-consent.ts) runs only on production builds at `ui.razeev.com`. If you host a fork, review that hostname check. The browser sends events through the [Next.js rewrite](next.config.ts) at `/ingest`. A saved rejection disables PostHog browser capture. The [Vercel integrations](app/layout.tsx) run independently of that preference.

[Server instrumentation](instrumentation.ts) exports catalog logs and Node.js request traces when `VERCEL_ENV=production` and both PostHog variables are present. In PostHog, filter traces by service `hangry-ui-catalog`. Component and block detail pages attach `catalog.category` and `catalog.item` to the active span. Browser analytics preferences do not disable server telemetry.

### Reading the reports

- **Adoption** — Compare `code_copied`, `install_command_copied` and `sound_played` by page. Copying a command shows intent. It cannot confirm that installation succeeded.
- **Troubleshooting** — Compare `sound_playback_failed` and exceptions with the last recorded page. A session can end without a pageleave event, so the last page alone cannot explain why someone left.
- **Heatmaps** — Open the saved maps in PostHog for Home, Components, Code Block, Sound and Sound Studio. Compare widths of 390, 768 and 1440 pixels. A rendered screenshot can be ready before interactions arrive.

The **Hangry UI adoption and friction** dashboard and saved heatmaps belong to the hosted PostHog project. Running this repository does not create them in another project.

### Why visitor totals differ

[Vercel Web Analytics](https://vercel.com/docs/analytics/privacy-policy) discards visitor sessions after 24 hours. PostHog can recognize a returning browser across days while its identifier persists. A repeat visitor can therefore contribute to several daily counts and only one unique visitor over the full period.

Compare the same production hostname, dates, time zone and traffic filters. Check pageviews first, then compare daily unique visitors. Summing daily visitors counts returning visitors more than once. Consent choices and blocked requests can also change which visits reach each service.

## Support

[Browse the documentation](https://ui.razeev.com/) · [Report an issue](https://github.com/ascx-labs/Hangry/issues)
