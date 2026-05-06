/**
 * 예제 2.1.37 지연 require 패턴 (post)
 * 실행: node examples/part2/2-1/2-1-37-post.js
 */
// examples/part2/2-1/2-1-37-post.js
// const user = require('./2-1-37-user')  // 모듈 로드 시점에 require하지 않음

class Post {
  constructor(title, author) {
    this.title = title
    this.author = author
  }
}

function getByUser(userInstance) {
  const user = require('./2-1-37-user')  // 함수 호출 시점에 require
  console.log('User 클래스:', user.User)  // 이제 정상 동작
  return []
}

module.exports = { Post, getByUser }
