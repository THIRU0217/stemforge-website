/** Whether decorative motion is welcome: the visitor has not asked for less of it or for less data. */
export function motionAllowed() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !nav.connection?.saveData;
}

/** Live 3D only where it is welcome: large screens, motion allowed, no data saver, capable device. */
export function canRunLiveScene() {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (
    window.matchMedia('(min-width: 1024px)').matches &&
    motionAllowed() &&
    (nav.deviceMemory ?? 8) > 2 &&
    (nav.hardwareConcurrency ?? 8) > 2 &&
    !!document.createElement('canvas').getContext('webgl2')
  );
}
