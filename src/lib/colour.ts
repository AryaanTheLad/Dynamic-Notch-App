function channels(hex: string) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio between two #rrggbb colours. */
export function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

export const COLOUR_FORMATS = ['HEX', 'RGB', 'HSL', 'Swift'] as const;
export type ColourFormat = (typeof COLOUR_FORMATS)[number];

export function formatColour(hex: string, format: ColourFormat) {
  const [r, g, b] = channels(hex);
  if (format === 'HEX') return hex.toUpperCase();
  if (format === 'RGB') return `rgb(${r}, ${g}, ${b})`;
  if (format === 'Swift') {
    const [red, green, blue] = [r, g, b].map((c) => (c / 255).toFixed(2));
    return `Color(red: ${red}, green: ${green}, blue: ${blue})`;
  }
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const min = Math.min(x, y, z);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d !== 0) {
    if (max === x) h = ((y - z) / d + 6) % 6;
    else if (max === y) h = (z - x) / d + 2;
    else h = (x - y) / d + 4;
  }
  return `hsl(${Math.round(h * 60)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}
