/**
 * 예제 2.2.51 TDZ로 인한 순환 참조 에러
 * 실행: node examples/part2/2-2/2-2-51-tdz-a.mjs
 */
// examples/part2/2-2/2-2-51-tdz-b.mjs
// 2-2-51-tdz-b.mjs
import { value } from './2-2-51-tdz-a.mjs'

export function getValue() {
  return value  // a.js의 value를 참조
}
