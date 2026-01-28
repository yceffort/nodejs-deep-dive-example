/**
 * 예제 2.1.36 지연 require 패턴 (user)
 * 실행: node examples/part2/2-1/2-1-36-post.js
 */
// examples/part2/2-1/2-1-36-user.js
class User {
  constructor(name) {
    this.name = name
  }
}

module.exports = { User }
