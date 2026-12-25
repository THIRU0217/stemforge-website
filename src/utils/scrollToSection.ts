const NAV_HEIGHT = 80;

/** Smooth-scrolls to an element below the fixed navbar. Returns false if it is not on this page. */
export function scrollToSection(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
  window.scrollTo({ top, behavior: 'smooth' });
  return true;
}
