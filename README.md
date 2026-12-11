# AWSR

Next.js application with React, TypeScript, and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run build
```

Run `npm start` to serve the production build.

## Shared UI

The shared component foundation uses [shadcn/ui](https://ui.shadcn.com/docs)
with Radix primitives. Brand tokens, fonts, typography, radii, and shadows are
configured globally in `app/globals.css`. The shadcn `secondary` token is our
red brand color. `muted` and `accent` provide soft backgrounds.

Available components: `button`, `input`, `textarea`, `label`, `select`,
`checkbox`, `dialog`, `sheet`, `accordion`, `card`, `badge`, `separator`, and
`skeleton`. Import components from their individual files. Use these shared
components throughout the app; update the shared component when a design
needs to change everywhere.

Add further components as needed:

```bash
npx shadcn@latest add <component>
```

Do not overwrite customized components without reviewing the diff. Avoid
reinitializing the theme, which would replace the brand setup. Keep keyboard
behavior and accessible names when composing Radix controls. Dialogs and
sheets need their respective title and description components.

Import shared components directly from `@/components/ui/`. Keep page-specific
components beside their route. Pages stay server components unless they need
browser APIs or event handlers.

### Containers

Use `Container` for content on every page, including header and footer content.
It provides `max-w-7xl` (80rem), centering, and horizontal padding of 16px on
mobile, 24px from `sm`, and 32px from `lg`. Put section backgrounds outside it
so they can span the screen. Do not nest containers or repeat their padding.

```tsx
import { Container } from "@/components/ui/container";

export default function About() {
  return (
    <main>
      <section className="bg-section-bg py-12 sm:py-16 lg:py-24">
        <Container>
          <h1>About AWSR</h1>
        </Container>
      </section>
    </main>
  );
}
```

### Fonts

All four families are self-hosted through `next/font/google`. Google Fonts must
be reachable during the build. English uses Plus Jakarta Sans by default.
Set `lang="hi"` on Hindi content (or the root document for a Hindi page) to use
Mukta automatically. Set `lang="en"` when switching back inside Hindi content.

| Purpose | English | Hindi | Tailwind class |
| --- | --- | --- | --- |
| Primary | Plus Jakarta Sans | Mukta | `font-primary` or `font-sans` |
| Secondary | Lora | Hind | `font-secondary` |

Explicit utilities are also available: `font-english-primary`,
`font-english-secondary`, `font-hindi-primary`, and `font-hindi-secondary`.
Hindi fonts include weights 400, 500, 600, and 700. Use `lang` attributes for
language semantics even when choosing an explicit font.

```tsx
<p className="font-secondary">English secondary text</p>
<div lang="hi">
  <h2>हमारे बारे में</h2>
  <p className="font-secondary">हिंदी में जानकारी</p>
</div>
```

### Typography

Semantic headings and body text have global defaults. Headings use primary
fonts at weight 600; secondary fonts are an explicit editorial choice. Sizes
scale fluidly with viewport width. Use heading elements in document order;
use size utilities when the visual size should differ from the heading level.
Use Tailwind spacing utilities on parents for consistent vertical rhythm.

| Element / class | Size (mobile to desktop) | Line height |
| --- | --- | --- |
| `h1` / `text-h1` | 36–64px | 1.2 |
| `h2` / `text-h2` | 30–48px | 1.25 |
| `h3` / `text-h3` | 24–36px | 1.3 |
| `h4` / `text-h4` | 20–24px | 1.4 |
| `h5` / `text-h5` | 18–20px | 1.4 |
| `h6` / `text-h6` | 16–18px | 1.5 |
| Body / `text-body` | 16px | 1.75 |
| `text-lead` | 18–20px | 1.7 |
| `small` / `text-caption` | 14px | 1.6 |

### Colors and effects

`app/globals.css` is the source of truth. It preserves the supplied brand,
background, text, border, status, gradient, and shadow values and exposes them
as Tailwind utilities. Use tokens rather than repeating hex values.

- Brand: `bg-primary`, `hover:bg-primary-hover`, `active:bg-primary-active`,
  `bg-primary-light`, `bg-secondary`, `hover:bg-secondary-hover`, `bg-secondary-light`.
- Backgrounds: `bg-background`, `bg-surface`, `bg-surface-alt`, `bg-section-bg`.
- Text: `text-text-primary`, `text-text-secondary`, `text-text-muted`, `text-text-inverse`.
- Borders: `border-border`, `border-border-strong`.
- Status: `text-success`, `bg-success-bg`, and equivalent `warning`, `error`, and `info` tokens.
- Effects: `bg-brand-gradient`, `shadow-sm`, `shadow-md`, `shadow-lg`.

`text-text-muted` is a decorative/disabled color; use `text-text-secondary` for
readable supporting copy. Keep status messages meaningful with text rather
than color alone. Existing CSS variables such as `var(--primary)` remain usable.

### Buttons and forms

```tsx
import { Button, ButtonLink } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

<Button type="submit">Submit</Button>
<Button variant="secondary" size="lg">Join us</Button>
<Button variant="outline" loading={isSaving}>Save</Button>
<ButtonLink href="/contact" variant="ghost">Contact</ButtonLink>

<div className="space-y-2">
  <Label htmlFor="email">Email address</Label>
  <Input id="email" name="email" type="email" autoComplete="email" required />
</div>
<div className="space-y-2">
  <Label htmlFor="message">Message</Label>
  <Textarea id="message" name="message" />
</div>
```

Buttons use shadcn variants: `default` (brand primary), `secondary`, `outline`,
`ghost`, `link`, and `destructive`. Sizes are `default`, `xs`, `sm`, `lg`,
`icon`, `icon-xs`, `icon-sm`, and `icon-lg`. `Button` defaults to `type="button"`; specify
`type="submit"` for forms. `loading` disables the button and sets `aria-busy`.
Use `ButtonLink` for navigation. It retains Next.js link behavior and requires
`href`. Use descriptive labels for icon-only controls. Use `asChild` for composition
with links and Radix triggers; `loading` is only available on native buttons.

Form controls accept native props and refs. Pair labels with matching IDs.
Use `aria-invalid` and `aria-describedby` to associate validation errors.
Interactive event handlers belong in client components. `cn` from `@/lib/utils` merges conditional classes and resolves Tailwind
conflicts. Prefer shared variants for repeated designs.

### Motion

Framer Motion is installed. The root `MotionProvider` applies a shared 0.25s
ease-out transition and respects the user's reduced-motion preference.
This follows the [Motion accessibility guidance](https://motion.dev/docs/react-accessibility).
Import animations inside client components:

```tsx
"use client";

import { motion } from "framer-motion";

export function FadeIn({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {children}
    </motion.div>
  );
}
```

Keep essential content available without animation. Use `motion-reduce:` for
CSS animations and `useReducedMotion` for custom or repeating animations.
