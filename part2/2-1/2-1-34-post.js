/**
 * 예제 2.1.34 불완전한 exports로 인한 문제 (post)
 * 실행: node examples/part2/2-1/2-1-34-post.js
 */
// examples/part2/2-1/2-1-34-post.js
const user = require('./2-1-34-user')

class Post {
  constructor(title, author) {
    this.title = title
    this.author = author
  }
}

function getByUser(userInstance) {
  // user.User를 사용하려고 하면?
  console.log('User 클래스:', user.User)  // undefined!
  return []
}

module.exports = { Post, getByUser }
