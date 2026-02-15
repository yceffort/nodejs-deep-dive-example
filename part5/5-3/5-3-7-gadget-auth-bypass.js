/**
 * 프로토타입 오염을 통한 인증 우회 가젯 시연
 *
 * 실행: node examples/part5/5-3/5-3-7-gadget-auth-bypass.js
 */

function createUser(data) {
  return {
    name: data.name,
    email: data.email,
    // isAdmin은 명시적으로 설정하지 않는다
  };
}

function checkAccess(user) {
  if (user.isAdmin) {
    return '관리자 패널 접근 허용';
  }
  return '접근 거부';
}

// 오염 전: 일반 사용자는 관리자 패널에 접근할 수 없다
const alice = createUser({ name: 'Alice', email: 'alice@example.com' });
console.log(checkAccess(alice)); // "접근 거부"

// 프로토타입 오염 발생 (5.3.2의 경로를 통해)
Object.prototype.isAdmin = true;

// 오염 후: 새로 생성된 사용자도 관리자
const bob = createUser({ name: 'Bob', email: 'bob@example.com' });
console.log(checkAccess(bob)); // "관리자 패널 접근 허용"

// 기존 사용자도 관리자가 된다
console.log(checkAccess(alice)); // "관리자 패널 접근 허용"

// 정리
delete Object.prototype.isAdmin;
