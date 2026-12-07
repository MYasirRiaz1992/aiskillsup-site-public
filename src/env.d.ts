/// <reference types="astro/client" />

// Plain tsc cannot read .astro files. This declaration lets the
// content component barrel (src/components/content/index.ts) type
// check; Astro itself still checks component props at build time.
declare module '*.astro' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Component: any;
  export default Component;
}
