/**
 * 예제 2.2.21 ESM의 확장자 요구
 * 실행: node examples/part2/2-2/2-2-21-esm.mjs
 *
 * ⚠️ 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo ESM 확장자 누락 시 발생하는 ERR_MODULE_NOT_FOUND 시연 (중복 import)
 */
// examples/part2/2-2/2-2-21-esm.mjs
// ❌ ESM에서 확장자 생략 불가
import { helper } from './2-2-21-esm-helper.mjs'  // ERR_MODULE_NOT_FOUND

// ✅ 확장자 명시 필요
import { helper } from './2-2-21-esm-helper.mjs'
