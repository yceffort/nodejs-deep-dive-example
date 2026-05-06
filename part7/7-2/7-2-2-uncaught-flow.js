/**
 * 예제 7.2.2 try-catch의 범위와 uncaughtException
 *
 * 동기 호출 스택 안에서 try-catch로 잡히는 경우와,
 * setTimeout 콜백에서 호출 스택이 분리되어 uncaughtException에
 * 도달하는 경우를 비교한다.
 *
 * 실행: node examples/part7/7-2/7-2-2-uncaught-flow.js
 */

function innerFunction() {
  throw new Error('깊은 호출 스택에서 발생');
}

function middleFunction() {
  innerFunction(); // try-catch 없음
}

function outerFunction() {
  middleFunction(); // try-catch 없음
}

// 경우 1: try-catch가 호출 스택 중간에 있으면 잡힌다
try {
  outerFunction();
} catch (err) {
  console.log(`[catch] ${err.message}`);
}

// 경우 2: setTimeout 콜백 안에서는 외부 try-catch가 소용없다
process.on('uncaughtException', (err) => {
  console.error(`[uncaughtException] ${err.message}`);
});

try {
  setTimeout(() => {
    throw new Error('비동기 콜백에서 발생');
  }, 100);
} catch {
  // 여기에 절대 도달하지 않는다
}
