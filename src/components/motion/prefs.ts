/**
 * Shared motion preferences. One place decides whether motion
 * may run, so every component falls back the same way: reduced motion,
 * Save-Data and low-memory or low-CPU devices get a still page with
 * all content visible. Colours stay blue, cyan and violet only.
 */
export interface MotionPrefs {
  reduced: boolean;
  saveData: boolean;
  lowMemory: boolean;
  lowCpu: boolean;
  /** Any animation at all (reveal, count-up, pointer effects). */
  canAnimate: boolean;
  /** Ambient canvas work. Stricter than canAnimate. */
  canAmbient: boolean;
  /** Pointer tilt and magnetic pull. */
  canPointer: boolean;
}

interface NavigatorHints extends Navigator {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
}

export function motionPrefs(): MotionPrefs {
  const nav = navigator as NavigatorHints;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(nav.connection?.saveData);
  const lowMemory =
    typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
  const lowCpu =
    typeof nav.hardwareConcurrency === 'number' &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency <= 2;
  const canAnimate = !reduced && !saveData && !lowMemory;
  return {
    reduced,
    saveData,
    lowMemory,
    lowCpu,
    canAnimate,
    canAmbient: canAnimate && !lowCpu,
    canPointer:
      canAnimate &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  };
}

/** Rich pages (home, hubs) may use ambient motion. Item pages stay calm. */
export function motionLevel(): 'rich' | 'calm' {
  return document.body?.dataset.motionLevel === 'calm' ? 'calm' : 'rich';
}

declare global {
  interface Window {
    __aiskillsupCanvasClaimed?: boolean;
  }
}

/**
 * One active canvas per page (motion budget). The first Particles
 * component to initialise claims it; later ones stay still.
 */
export function claimCanvas(): boolean {
  if (window.__aiskillsupCanvasClaimed) return false;
  window.__aiskillsupCanvasClaimed = true;
  return true;
}
