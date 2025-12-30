/**
 * 예제 2.2.50 함수 선언을 사용해도 TDZ 에러 발생 - main.mjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-50-tdz-error-main.mjs
 *
 * 예상 출력:
 *   b.mjs 시작
 *   ReferenceError: Cannot access 'done' before initialization
 */

import './2-2-50-tdz-error-a.mjs'
import './2-2-50-tdz-error-b.mjs'
