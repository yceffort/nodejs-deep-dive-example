/**
 * 예제 2.2.32 import 바인딩의 재할당 불가와 라이브 바인딩
 * 실행: node examples/part2/2-2/2-2-32-import-config.mjs
 */
// examples/part2/2-2/2-2-32-import-config.mjs
// 2-2-32-import-config.mjs
export let theme = 'light'
export function setTheme(newTheme) {
  theme = newTheme
}
