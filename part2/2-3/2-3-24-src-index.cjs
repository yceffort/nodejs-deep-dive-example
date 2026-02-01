/**
 * 예제 2.3.24 CommonJS 구현 파일
 * 실행: node examples/part2/2-3/2-3-24-src-index.cjs
 */
// src/index.cjs (CommonJS 구현)
let instance = null

function getInstance() {
  if (!instance) {
    instance = { id: Math.random(), createdAt: new Date() }
    console.log('인스턴스 생성:', instance.id)
  }
  return instance
}

class ValidationError extends Error {
  constructor(message, field) {
    super(message)
    this.name = 'ValidationError'
    this.field = field
  }
}

module.exports = {
  getInstance,
  ValidationError
}