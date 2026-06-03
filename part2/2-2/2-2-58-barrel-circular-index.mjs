/**
 * 예제 2.2.58 배럴 파일과 순환 참조
 * 실행: node examples/part2/2-2/2-2-58-barrel-circular-index.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 배럴 파일에서의 순환 참조를 보여주는 의사코드
 */
// examples/part2/2-2/2-2-58-barrel-circular-index.mjs
// models/index.mjs (배럴 파일)
export { User } from './2-2-58-barrel-circular-index-user.mjs'
export { Post } from './2-2-58-barrel-circular-index-post.mjs'

// models/user.mjs
import { Post } from './2-2-58-barrel-circular-index.mjs'  // 배럴을 통해 import - 순환 가능성!

// 대신 직접 import
import { Post } from './2-2-58-barrel-circular-index-post.mjs'   // 직접 import - 더 안전
