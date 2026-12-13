/**
 * Kaydırma ilerlemesini (0..1) iki aşama arası geçişe çevirir.
 * Her aşama bir süre sabit kalır (HOLD), aradaki kısımda yumuşak çapraz geçiş yapılır.
 */
const HOLD = 0.45

export function stageBlend(progress: number, n: number) {
  const f = Math.min(Math.max(progress, 0), 1) * (n - 1)
  const a = Math.min(Math.floor(f), n - 1)
  const b = Math.min(a + 1, n - 1)
  const frac = f - a
  const t = Math.min(1, Math.max(0, (frac - HOLD / 2) / (1 - HOLD)))
  const mix = a === b ? 0 : t * t * (3 - 2 * t)
  return { a, b, mix }
}
