/**
 * 예제 2.3.6 두 파일의 독립된 싱글톤
 * 실행: node examples/part2/2-3/2-3-6-dist-index.mjs
 */
// dist/index.mjs (같은 로직)
let instance = null
export function getInstance() {
  if (!instance) instance = { id: Math.random() }
  return instance
}