/**
 * Promise 거부가 누락되는 흔한 실수 패턴
 * 실행: node examples/part7/7-1/7-1-8-rejection-lost.js
 */

// unhandledRejection을 잡아서 프로세스 종료를 방지한다 (데모용)
process.on('unhandledRejection', (err) => {
  console.log(`[unhandledRejection] ${err.message}`);
});

// === 패턴 1: fire-and-forget. async 함수 호출 후 반환된 Promise를 무시 ===
async function sendNotification() {
  throw new Error('알림 서버 연결 실패');
}

function handleRequest() {
  // 반환된 Promise를 await하지 않고 버린다
  sendNotification();  // ← 이 거부는 누구도 잡지 않는다
  console.log('[패턴 1] 요청 처리 완료');
}

handleRequest();

// === 패턴 2: .then() 안에서 새 Promise를 return하지 않는 실수 ===
function fetchUser(id) {
  return Promise.reject(new Error(`사용자 ${id} 조회 실패`));
}

setTimeout(() => {
  Promise.resolve('start')
    .then(() => {
      // return 없이 새 비동기 작업을 시작하면 체인이 끊긴다
      fetchUser(42);  // ← 거부가 외부 체인으로 전파되지 않는다
    })
    .catch((err) => {
      // fetchUser의 거부는 여기에 도달하지 않는다
      console.log(`[패턴 2] 이 로그는 출력되지 않는다: ${err.message}`);
    });
  console.log('[패턴 2] 체인 시작');
}, 50);

// === 패턴 3: Promise 생성자에 async 함수를 전달 ===
setTimeout(() => {
  const p = new Promise(async (resolve) => {
    const data = JSON.parse('{invalid');  // SyntaxError 발생
    resolve(data);
  });

  p.catch((err) => {
    // async executor 안의 에러는 여기에 도달하지 않는다
    console.log(`[패턴 3] 이 로그는 출력되지 않는다: ${err.message}`);
  });
  console.log('[패턴 3] Promise 생성');
}, 100);
