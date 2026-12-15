# TokenLab — Micro-Design Token & WCAG Contrast Playground

A lightweight, zero-dependency design token workbench built with **React**, **Vite**, and **Tailwind CSS**. Test color palettes, modular typography scales, and border radii against live UI components while auditing **WCAG 2.1 AA/AAA contrast ratios** in real time.

## Features

- **Real-Time WCAG 2.1 Contrast Engine:** Implements relative luminance and contrast ratio calculations natively (`src/utils/colorMath.js`) with zero external color-library bloat.
- **Interactive UI Sandbox:** Preview canvas backgrounds, elevated surfaces, primary accents, semantic alpha tints, and modular type scales instantly.
- **Multi-Format Code Export:** One-click copy for **CSS Custom Properties (`:root`)**, **Tailwind CSS Theme Config**, and **W3C-style Design Tokens JSON**.
- **URL State Synchronization:** Encodes active theme tokens into query parameters (`?bg=...&primary=...`) so custom themes can be bookmarked or shared via link.

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

## Architecture Notes

Instead of importing a heavy third-party color manipulation package, `TokenLab` computes sRGB linearization and relative luminance directly per the WCAG 2.1 specification:

$$L = 0.2126 \times R + 0.7152 \times G + 0.0722 \times B$$

This keeps the production bundle lean while giving instant feedback on text legibility and automatic foreground contrast selection (`#ffffff` vs `#09090b`) for primary action buttons.
