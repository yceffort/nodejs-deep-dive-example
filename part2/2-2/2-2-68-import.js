/**
 * 예제 2.2.68 동적 import의 캐싱
 * 실행: node examples/part2/2-2/2-2-68-import.js
 */
// examples/part2/2-2/2-2-68-import.js
// 첫 번째 호출 - 모듈 로드 및 평가
const mod1 = await import('./2-2-68-import-heavy-module.mjs')

// 두 번째 호출 - 캐시에서 반환 (빠름)
const mod2 = await import('./2-2-68-import-heavy-module.mjs')

console.log(mod1 === mod2)  // true - 같은 모듈 인스턴스
