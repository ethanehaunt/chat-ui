import { useEffect, useState } from 'react';
import { MOBILE_BREAKPOINT_PX } from '@/constants/config';

/**
 * Returns true when the viewport is at or below the mobile breakpoint.
 * Updates on window resize via matchMedia listener.
 */
export function useMediaQuery(
  query: string = `(max-width: ${MOBILE_BREAKPOINT_PX}px)`,
): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener('change', handler);
    setMatches(mql.matches);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return matches;
}
