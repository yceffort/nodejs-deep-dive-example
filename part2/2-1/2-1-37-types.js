/**
 * 예제 2.1.37 의존성 역전 패턴 (types)
 * 실행: node examples/part2/2-1/2-1-37-user-service.js
 */
// examples/part2/2-1/2-1-37-types.js
class User {
  constructor(name) {
    this.name = name
  }
}

class Post {
  constructor(title, author) {
    this.title = title
    this.author = author
  }
}

module.exports = { User, Post }
