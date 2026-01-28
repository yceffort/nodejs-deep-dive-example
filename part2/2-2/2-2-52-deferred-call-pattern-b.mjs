/**
 * 예제 2.2.52 지연 호출 패턴으로 순환 참조 해결
 * 실행: node examples/part2/2-2/2-2-52-deferred-call-pattern-main.mjs
 */
// examples/part2/2-2/2-2-52-deferred-call-pattern-b.mjs
// 2-2-52-deferred-call-pattern-b.mjs
import { getA } from './2-2-52-deferred-call-pattern-a.mjs'
export function getB() { return 'B' }

export function printA() {
  console.log('A:', getA())
}
