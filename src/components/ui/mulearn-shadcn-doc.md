# MuLearn shadcn/ui Component System

## Brand Colors & Gradients

Use the variables in `:root` in `globals.css`. `README.md` lists the main ones and what each is for.

## Fonts

- **Plus Jakarta Sans**: Used for all body and UI text (`font-sans`)
- **Bricolage Grotesque**: Used for headings and display text (`font-display`)
- **Black Ops One**: Used sparingly for special display treatments (`font-blackopsone`)

## Component Usage

### Button

```tsx
<Button>Default Button</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="inverted">White button on a blue banner</Button>
<Button variant="plain" size="icon" aria-label="Close"><X /></Button>
```

### Card

```tsx
<Card className="bg-brand-blue text-primary-foreground">...</Card>
```

### Input

```tsx
<Input className="border-brand-blue" />
```

## How to Add New Components

- Use only the defined color variables and gradients.
- Use only `font-sans` or `font-display` for font-family.
- File names in this folder must be **kebab-case** (`logo-loop.tsx`, not `LogoLoop.tsx`) —
  enforced repo-wide by Biome's `useFilenamingConvention` rule.
- New components go directly in `src/components/ui/` (flat, no subfolders) alongside the
  existing shadcn primitives (`button.tsx`, `card.tsx`, `dialog.tsx`, etc).
- Document new variants in this file.

## Contribution Guidelines

- See `CONTRIBUTION.md` for details on adding new MuLearn-branded components.
- All new UI must use the MuLearn color and font system.
