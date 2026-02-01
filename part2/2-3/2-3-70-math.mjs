/**
 * 예제 2.3.70 top-level await가 없는 ESM
 * 실행: node examples/part2/2-3/2-3-70-math.mjs
 */
// math.mjs (ESM, top-level await 없음)
export function add(a, b) {
  return a + b
}

export const PI = 3.14159