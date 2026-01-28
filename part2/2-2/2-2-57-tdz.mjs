/**
 * 예제 2.2.57 함수 선언으로 TDZ 회피
 * 실행: node examples/part2/2-2/2-2-57-tdz.mjs
 */
// examples/part2/2-2/2-2-57-tdz.mjs
// ❌ 화살표 함수 - TDZ 위험
export const processUser = (user) => {
  return formatUser(user)
}

// ✅ 함수 선언 - 호이스팅으로 안전
export function processUser(user) {
  return formatUser(user)
}
