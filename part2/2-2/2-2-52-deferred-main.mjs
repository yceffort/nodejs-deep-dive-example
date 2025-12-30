/**
 * 예제 2.2.52 지연 호출 패턴으로 순환 참조 해결 - main.mjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-52-deferred-main.mjs
 *
 * 예상 출력:
 *   A: A
 *   B: B
 */

import { printB } from './2-2-52-deferred-a.mjs'
import { printA } from './2-2-52-deferred-b.mjs'

// 모든 모듈 평가 완료 후 호출
printA()  // A: A
printB()  // B: B
