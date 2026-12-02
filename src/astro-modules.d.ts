// tsc (`npm run build`) only checks .ts files; .astro components are compiled by Astro.
declare module '*.astro' {
  const Component: (props: Record<string, unknown>) => unknown;
  export default Component;
}

// Umami tracker (src/layouts/Layout.astro), absent when no website ID is configured.
interface Window {
  umami?: { track: (name: string, data?: Record<string, string>) => void };
}
