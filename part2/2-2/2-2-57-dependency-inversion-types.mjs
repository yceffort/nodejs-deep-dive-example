/**
 * 예제 2.2.57 의존성 역전 패턴
 * 실행: node examples/part2/2-2/2-2-57-dependency-inversion-app.mjs
 */
// examples/part2/2-2/2-2-57-dependency-inversion-types.mjs
// 2-2-57-dependency-inversion-types.mjs
export function createUserService(deps) {
  return {
    getUser: (id) => deps.db.query(`SELECT * FROM users WHERE id = ${id}`)
  }
}

export function createPostService(deps) {
  return {
    getPostsByUser: (userId) => deps.db.query(`SELECT * FROM posts WHERE user_id = ${userId}`)
  }
}
