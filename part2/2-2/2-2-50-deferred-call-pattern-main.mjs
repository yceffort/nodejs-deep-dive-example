/**
 * 예제 2.2.50 지연 호출 패턴으로 순환 참조 해결
 * 실행: node examples/part2/2-2/2-2-50-deferred-call-pattern-main.mjs
 */
// examples/part2/2-2/2-2-50-deferred-call-pattern-main.mjs
// 2-2-50-deferred-call-pattern-main.mjs
import { printB } from './2-2-50-deferred-call-pattern-a.mjs'
import { printA } from './2-2-50-deferred-call-pattern-b.mjs'

// 모든 모듈 평가 완료 후 호출
printA()  // A: A
printB()  // B: B
