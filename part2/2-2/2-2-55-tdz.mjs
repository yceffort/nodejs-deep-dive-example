/**
 * 예제 2.2.55 함수 선언으로 TDZ 회피
 * 실행: node examples/part2/2-2/2-2-55-tdz.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo 함수 선언과 화살표 함수의 호이스팅 차이 비교 (중복 export)
 */
// examples/part2/2-2/2-2-55-tdz.mjs
// ❌ 화살표 함수 - TDZ 위험
export const processUser = (user) => {
  return formatUser(user)
}

// ✅ 함수 선언 - 호이스팅으로 안전
export function processUser(user) {
  return formatUser(user)
}
