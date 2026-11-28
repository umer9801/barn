/**
 * Server-Side Rendering Helpers
 * These utilities ensure proper SSR for all pages
 */

export const isServer = typeof window === 'undefined';
export const isClient = typeof window !== 'undefined';

/**
 * Safe execution for server-side only code
 */
export function runOnServer<T>(fn: () => T): T | null {
  if (isServer) {
    return fn();
  }
  return null;
}

/**
 * Safe execution for client-side only code
 */
export function runOnClient<T>(fn: () => T): T | null {
  if (isClient) {
    return fn();
  }
  return null;
}

/**
 * Get current timestamp for server-side rendering
 */
export function getServerTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Preload critical resources for faster page loads
 */
export function getPreloadLinks() {
  return [
    // Preconnect to external domains
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
    
    // DNS prefetch for faster loading
    { rel: 'dns-prefetch', href: 'https://www.doordash.com' },
    { rel: 'dns-prefetch', href: 'https://order.valleyeats.ca' },
  ];
}

/**
 * Critical CSS for above-the-fold content
 * This helps with first contentful paint (FCP)
 */
export const criticalCSS = `
  /* Critical styles for immediate render */
  body { 
    margin: 0; 
    font-family: system-ui, -apple-system, sans-serif;
    background-color: #FFF8F0;
  }
  .grain {
    position: relative;
  }
  .grain::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none;
    opacity: 0.4;
  }
`;
