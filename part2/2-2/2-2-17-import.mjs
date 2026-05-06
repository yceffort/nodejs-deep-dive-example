/**
 * 예제 2.2.17 import 문의 문법 제약
 * 실행: node examples/part2/2-2/2-2-17-import.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo 유효/무효한 import 문 비교 (SyntaxError 시연)
 */
// examples/part2/2-2/2-2-17-import.mjs
// ✅ 유효한 import 문
import { a } from './2-2-17-import-mod.mjs'
import { a as b } from './2-2-17-import-mod.mjs'
import * as ns from './2-2-17-import-mod.mjs'
import def from './2-2-17-import-mod.mjs'
import def, { a } from './2-2-17-import-mod.mjs'
import './2-2-17-import-mod.mjs'  // 부수효과만을 위한 import

// ❌ 유효하지 않은 import 문 (파싱 단계에서 SyntaxError)
import { a } from getPath()      // 동적 경로 불가
import { [key] } from './2-2-17-import-mod.mjs' // 계산된 이름 불가
if (cond) import { a } from 'm'  // 조건부 불가
