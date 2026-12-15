export function generateCssVariables(tokens) {
  return `:root {
  /* Colors */
  --color-bg: ${tokens.bg};
  --color-surface: ${tokens.surface};
  --color-primary: ${tokens.primary};
  --color-text: ${tokens.text};

  /* Shape & Typography */
  --radius-base: ${tokens.radius}px;
  --type-scale: ${tokens.typeScale};
  --font-size-base: 1rem;
  --font-size-lg: ${(1 * tokens.typeScale).toFixed(3)}rem;
  --font-size-xl: ${(1 * Math.pow(tokens.typeScale, 2)).toFixed(3)}rem;
  --font-size-2xl: ${(1 * Math.pow(tokens.typeScale, 3)).toFixed(3)}rem;
}`;
}

export function generateTailwindConfig(tokens) {
  return `/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        background: '${tokens.bg}',
        surface: '${tokens.surface}',
        primary: '${tokens.primary}',
        foreground: '${tokens.text}',
      },
      borderRadius: {
        DEFAULT: '${tokens.radius}px',
      },
      fontSize: {
        base: '1rem',
        lg: '${(1 * tokens.typeScale).toFixed(3)}rem',
        xl: '${(1 * Math.pow(tokens.typeScale, 2)).toFixed(3)}rem',
        '2xl': '${(1 * Math.pow(tokens.typeScale, 3)).toFixed(3)}rem',
      },
    },
  },
};`;
}

export function generateJsonTokens(tokens) {
  return JSON.stringify(
    {
      color: {
        background: { value: tokens.bg },
        surface: { value: tokens.surface },
        primary: { value: tokens.primary },
        text: { value: tokens.text },
      },
      radius: {
        base: { value: `${tokens.radius}px` },
      },
      typography: {
        scale: { value: tokens.typeScale },
      },
    },
    null,
    2
  );
}
