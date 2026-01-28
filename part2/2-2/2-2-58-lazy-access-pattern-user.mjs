/**
 * 예제 2.2.58 지연 접근 패턴
 * 실행: node examples/part2/2-2/2-2-58-lazy-access-pattern-user.mjs
 */
// examples/part2/2-2/2-2-58-lazy-access-pattern-user.mjs
// 2-2-58-lazy-access-pattern-user.mjs
import * as postModule from './2-2-58-lazy-access-pattern-post.mjs'

export class User {
  constructor(name) {
    this.name = name
  }

  getPosts() {
    // 함수 호출 시점에 접근 - 이때는 post.js가 이미 초기화됨
    return postModule.getPostsByUser(this)
  }
}
