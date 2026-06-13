/**
 * 예제 2.2.57 의존성 역전 패턴
 * 실행: node examples/part2/2-2/2-2-57-dependency-inversion-app.mjs
 */
// examples/part2/2-2/2-2-57-dependency-inversion-types.mjs
// 2-2-57-dependency-inversion-types.mjs
export function createUserService(deps) {
  return {
    getUser: (id) => deps.db.query(`SELECT * FROM users WHERE id = ${id}`),
    // 호출 시점에 deps.postService를 읽으므로, 나중에 주입해도 반영된다
    getPostsOf: (id) => deps.postService.getPostsByUser(id)
  }
}

export function createPostService(deps) {
  return {
    getPostsByUser: (userId) => deps.db.query(`SELECT * FROM posts WHERE user_id = ${userId}`)
  }
}
