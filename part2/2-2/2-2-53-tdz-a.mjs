/**
 * 예제 2.2.53 TDZ로 인한 순환 참조 에러
 * 실행: node examples/part2/2-2/2-2-53-tdz-a.mjs
 */
// examples/part2/2-2/2-2-53-tdz-a.mjs
// 2-2-53-tdz-a.mjs
import { getValue } from './2-2-53-tdz-b.mjs'
console.log('a.js에서 getValue():', getValue())

export const value = 'A'
