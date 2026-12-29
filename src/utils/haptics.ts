export function triggerHaptic(durationMs = 15): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(durationMs);
    }
  } catch {
    // Graceful fallback for non-supported browsers
  }
}

/**
 * Initializes global event listener for subtle iOS haptic vibration
 * when interacting with `.ios-button-primary`, `.ios-card-interactive`, and buttons
 */
export function setupGlobalHaptics(): () => void {
  if (typeof window === 'undefined') return () => {};

  const handlePointerDown = (e: MouseEvent | TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const interactiveElement = target.closest(
      '.ios-button-primary, .ios-card-interactive, .ios-button-gold, button[type="button"], button:not([disabled])'
    );

    if (interactiveElement) {
      triggerHaptic(12);
    }
  };

  window.addEventListener('pointerdown', handlePointerDown, { passive: true });

  return () => {
    window.removeEventListener('pointerdown', handlePointerDown);
  };
}
