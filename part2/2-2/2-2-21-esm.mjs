/**
 * 예제 2.2.21 ESM의 확장자 요구
 * 실행: node examples/part2/2-2/2-2-21-esm.mjs
 */
// examples/part2/2-2/2-2-21-esm.mjs
// ❌ ESM에서 확장자 생략 불가
import { helper } from './2-2-21-esm-helper.mjs'  // ERR_MODULE_NOT_FOUND

// ✅ 확장자 명시 필요
import { helper } from './2-2-21-esm-helper.mjs'
