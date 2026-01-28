/**
 * 예제 2.1.37 의존성 역전 패턴 (user-service)
 * 실행: node examples/part2/2-1/2-1-37-user-service.js
 */
// examples/part2/2-1/2-1-37-user-service.js
const { User } = require('./2-1-37-types')

function createUser(name) {
  return new User(name)
}

module.exports = { createUser }
