/**
 * 예제 2.1.38 의존성 역전 패턴 (post-service)
 * 실행: node examples/part2/2-1/2-1-38-post-service.js
 */
// examples/part2/2-1/2-1-38-post-service.js
const { Post } = require('./2-1-38-types')

function createPost(title, author) {
  return new Post(title, author)
}

module.exports = { createPost }
