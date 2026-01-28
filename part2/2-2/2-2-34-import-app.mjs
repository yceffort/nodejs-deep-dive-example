/**
 * 예제 2.2.34 import 바인딩의 재할당 불가와 라이브 바인딩
 * 실행: node examples/part2/2-2/2-2-34-import-app.mjs
 */
// examples/part2/2-2/2-2-34-import-app.mjs
// 2-2-34-import-app.mjs
import { theme, setTheme } from './2-2-34-import-config.mjs'

console.log(theme)  // 'light'

// ❌ import한 바인딩에 직접 재할당은 불가
theme = 'dark'  // TypeError: Assignment to constant variable.

// ✅ 하지만 원본 모듈의 함수를 통해 값을 바꾸면 반영된다
setTheme('dark')
console.log(theme)  // 'dark'
