/**
 * 예제 2.1.39 exports 속성 추가 패턴 (post)
 * 실행: node examples/part2/2-1/2-1-39-post.js
 */
// examples/part2/2-1/2-1-39-post.js
const user = require('./2-1-39-user')

exports.Post = class Post {
  constructor(title) {
    this.title = title
  }
}

exports.getByUser = function(userInstance) {
  // user.User가 나중에 정의되어도 접근 가능
  console.log('User 클래스:', user.User)  // 이제 동작함
  return []
}
