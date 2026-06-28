/**
 * Haptic feedback placeholder — uses Vibration API where available.
 * BACKEND: No backend hook needed; native device API only.
 */
export function triggerHaptic(type: 'light' | 'medium' | 'heavy' | 'success' = 'light'): void {
  if (!('vibrate' in navigator)) return;

  const patterns: Record<string, number | number[]> = {
    light: 10,
    medium: 25,
    heavy: 50,
    success: [10, 50, 10],
  };

  navigator.vibrate(patterns[type]);
}
