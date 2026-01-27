/**
 * 히든 클래스 공유 예제
 *
 * 실행: node examples/part1/1-1/1-1-13-hidden-class-sharing.js
 */
function Point(x, y) {
  this.x = x
  this.y = y
}

const p1 = new Point(1, 2)
const p2 = new Point(3, 4)
const p3 = new Point(5, 6)
