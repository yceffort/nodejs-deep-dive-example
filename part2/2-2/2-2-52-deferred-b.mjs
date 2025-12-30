/**
 * 예제 2.2.52 지연 호출 패턴으로 순환 참조 해결 - b.mjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-52-deferred-main.mjs
 */

import { getA } from './2-2-52-deferred-a.mjs'
export function getB() { return 'B' }

export function printA() {
  console.log('A:', getA())
}
