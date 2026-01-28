/**
 * 예제 2.2.52 지연 호출 패턴으로 순환 참조 해결
 * 실행: node examples/part2/2-2/2-2-52-deferred-call-pattern-main.mjs
 */
// examples/part2/2-2/2-2-52-deferred-call-pattern-a.mjs
// 2-2-52-deferred-call-pattern-a.mjs
import { getB } from './2-2-52-deferred-call-pattern-b.mjs'
export function getA() { return 'A' }

// 모듈 평가 중에는 getB()를 호출하지 않음
export function printB() {
  console.log('B:', getB())  // 나중에 호출될 때는 안전
}
