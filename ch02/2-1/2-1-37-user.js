/**
 * 예제 2.1.37 지연 require 패턴 (user)
 * 실행: node examples/ch02/2-1/2-1-37-post.js
 */
// examples/ch02/2-1/2-1-37-user.js
class User {
  constructor(name) {
    this.name = name
  }
}

module.exports = { User }
