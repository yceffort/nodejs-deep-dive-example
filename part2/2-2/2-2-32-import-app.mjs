/**
 * 예제 2.2.32 import 바인딩의 재할당 불가와 라이브 바인딩
 * 실행: node examples/part2/2-2/2-2-32-import-app.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo import 바인딩 재할당 시 TypeError 시연
 */
// examples/part2/2-2/2-2-32-import-app.mjs
// 2-2-32-import-app.mjs
import { theme, setTheme } from './2-2-32-import-config.mjs'

console.log(theme)  // 'light'

// ❌ import한 바인딩에 직접 재할당은 불가
theme = 'dark'  // TypeError: Assignment to constant variable.

// ✅ 하지만 원본 모듈의 함수를 통해 값을 바꾸면 반영된다
setTheme('dark')
console.log(theme)  // 'dark'
