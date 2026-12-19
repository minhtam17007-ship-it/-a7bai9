/**
 * Trả về số thực ngẫu nhiên đều trong khoảng [0, 1)
 * Ưu tiên crypto.getRandomValues để đảm bảo độ ngẫu nhiên công bằng.
 */
export function fairRandom(): number {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const buffer = new Uint32Array(1);
    window.crypto.getRandomValues(buffer);
    return buffer[0] / (0xffffffff + 1);
  }
  return Math.random();
}

/**
 * Trả về số thực ngẫu nhiên đều trong khoảng [min, max).
 */
export function randomRange(min: number, max: number): number {
  return min + fairRandom() * (max - min);
}

/**
 * Xáo trộn mảng theo thuật toán Fisher-Yates (không làm biến đổi mảng gốc).
 * Mọi hoán vị có xác suất xuất hiện bằng nhau tuyệt đối.
 */
export function shuffleFair<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(fairRandom() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
