# KodNest Premium Build System

A calm, intentional design system for serious B2C products.

## Design Philosophy

- Calm, Intentional, Coherent, Confident
- Not flashy, not loud, not playful
- No gradients, no glassmorphism, no neon colors, no animation noise

## Color System

```
Background:    #F7F6F3 (off-white)
Primary Text:  #111111
Accent:        #8B0000 (deep red)
Success:       #4A6741 (muted green)
Warning:       #B8860B (muted amber)
Border:        #D4D2CC
Surface:       #FFFFFF
```

Maximum 4 colors across entire system.

## Typography

- Headings: Crimson Pro (serif), large, confident, generous spacing
- Body: Inter (sans-serif), 16–18px, line-height 1.6–1.8
- Text blocks: max 720px width
- No decorative fonts, no random sizes

## Spacing System

Consistent scale only:
- 8px (xs)
- 16px (sm)
- 24px (md)
- 40px (lg)
- 64px (xl)

Never use random spacing like 13px, 27px, etc.

## Global Layout Structure

Every page follows:
1. Top Bar
2. Context Header
3. Primary Workspace (70%) + Secondary Panel (30%)
4. Proof Footer

### Top Bar
- Left: Project name
- Center: Progress indicator (Step X / Y)
- Right: Status badge

### Context Header
- Large serif headline
- 1-line subtext
- Clear purpose, no hype language

### Primary Workspace (70%)
- Main product interaction area
- Clean cards, predictable components

### Secondary Panel (30%)
- Step explanation
- Copyable prompt box
- Action buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot

### Proof Footer
Persistent checklist:
- □ UI Built
- □ Logic Working
- □ Test Passed
- □ Deployed

## Component Rules

- Primary button: solid deep red
- Secondary button: outlined
- Same hover effect and border radius everywhere
- Inputs: clean borders, no heavy shadows, clear focus state
- Cards: subtle border, no drop shadows, balanced padding

## Interaction Rules

- Transitions: 150–200ms, ease-in-out
- No bounce, no parallax

## Error & Empty States

- Errors: explain what went wrong + how to fix, never blame user
- Empty states: provide next action, never feel dead

## Files

- `design-system.css` - Complete design system styles
- `index.html` - Reference implementation showing all components

## Usage

Open `index.html` in a browser to see the design system in action.
All components follow the established rules for visual consistency.
