/**
 * 예제 2.1.34 불완전한 exports로 인한 문제 (user)
 * 실행: node examples/part2/2-1/2-1-34-user.js
 */
// examples/part2/2-1/2-1-34-user.js
const post = require('./2-1-34-post')

class User {
  constructor(name) {
    this.name = name
  }

  getPosts() {
    return post.getByUser(this)
  }
}

module.exports = { User }
