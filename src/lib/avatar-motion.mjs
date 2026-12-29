/**
 * Map the cursor's position within the fixed hover area to a small, bounded
 * displacement. The image moves, not the hit area, so it cannot chase the
 * pointer out of its own hover target.
 * @param {{left: number, top: number, width: number, height: number}} bounds
 * @param {number} clientX
 * @param {number} clientY
 */
export function getAvatarOffset(bounds, clientX, clientY) {
  if (bounds.width <= 0 || bounds.height <= 0) return { x: 0, y: 0 };
  /** @param {number} value */
  const clamp = value => Math.max(-1, Math.min(1, value));
  const x = clamp((clientX - bounds.left) / bounds.width * 2 - 1);
  const y = clamp((clientY - bounds.top) / bounds.height * 2 - 1);
  const distance = Math.min(32, bounds.width * 0.09);
  return { x: x * distance, y: y * distance };
}
