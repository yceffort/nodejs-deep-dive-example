/**
 * 예제 2.2.51 TDZ로 인한 순환 참조 에러
 * 실행: node examples/part2/2-2/2-2-51-tdz-a.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo TDZ로 인한 순환 참조 에러 시연
 */
// examples/part2/2-2/2-2-51-tdz-a.mjs
// 2-2-51-tdz-a.mjs
import { getValue } from './2-2-51-tdz-b.mjs'
console.log('a.js에서 getValue():', getValue())

export const value = 'A'
