/**
 * 예제 2.1.38 exports 속성 추가 패턴 (user)
 * 실행: node examples/part2/2-1/2-1-38-user.js
 */
// examples/part2/2-1/2-1-38-user.js
const post = require('./2-1-38-post')

exports.User = class User {
  constructor(name) {
    this.name = name
  }
}
