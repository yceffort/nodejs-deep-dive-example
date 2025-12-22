// examples/part6/6-2/6-2-1-sync-stack.js
function c() {
  throw new Error('에러 발생')
}

function b() {
  c()
}

function a() {
  b()
}

a()
