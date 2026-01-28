/**
 * 예제 2.2.60 배럴 파일과 순환 참조
 * 실행: node examples/part2/2-2/2-2-60-barrel-circular-index.mjs
 */
// examples/part2/2-2/2-2-60-barrel-circular-index.mjs
// models/index.mjs (배럴 파일)
export { User } from './2-2-60-barrel-circular-index-user.mjs'
export { Post } from './2-2-60-barrel-circular-index-post.mjs'

// models/user.mjs
import { Post } from './2-2-60-barrel-circular-index.mjs'  // 배럴을 통해 import - 순환 가능성!

// 대신 직접 import
import { Post } from './2-2-60-barrel-circular-index-post.mjs'   // 직접 import - 더 안전
