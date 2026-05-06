/**
 * Promise.all, allSettled, race, any의 에러 처리 전략
 * 실행: node examples/part7/7-1/7-1-9-promise-combinators.js
 */

const ok = (ms, val) => new Promise((resolve) => setTimeout(() => resolve(val), ms));
const fail = (ms, msg) => new Promise((_, reject) => setTimeout(() => reject(new Error(msg)), ms));

// === Promise.all: 하나라도 거부되면 전체 거부 ===
async function testAll() {
  try {
    await Promise.all([
      ok(10, 'A'),
      fail(20, 'B 실패'),
      fail(30, 'C 실패'),
    ]);
  } catch (err) {
    console.log(`[Promise.all] 첫 번째 거부만 잡힘: ${err.message}`);
    // 'C 실패'의 거부는 Promise.all이 내부적으로 처리한다
  }
}

// === Promise.allSettled: 모든 결과를 수집, 거부가 누락되지 않음 ===
async function testAllSettled() {
  const results = await Promise.allSettled([
    ok(10, 'A'),
    fail(20, 'B 실패'),
    fail(30, 'C 실패'),
  ]);

  for (const result of results) {
    if (result.status === 'fulfilled') {
      console.log(`[allSettled] 성공: ${result.value}`);
    } else {
      console.log(`[allSettled] 실패: ${result.reason.message}`);
    }
  }
}

// === Promise.race: 첫 번째 settled된 Promise의 결과 ===
async function testRace() {
  try {
    const winner = await Promise.race([
      fail(10, '빠른 실패'),
      ok(50, '느린 성공'),
    ]);
    console.log(`[Promise.race] 승자: ${winner}`);
  } catch (err) {
    console.log(`[Promise.race] 첫 번째 settled가 거부: ${err.message}`);
    // '느린 성공' Promise는 여전히 진행 중이지만 결과는 무시된다
  }
}

// === Promise.any: 하나라도 이행되면 성공, 모두 거부되어야 AggregateError ===
async function testAny() {
  try {
    const first = await Promise.any([
      fail(10, '첫 번째 실패'),
      fail(20, '두 번째 실패'),
      ok(30, '세 번째 성공'),
    ]);
    console.log(`[Promise.any] 첫 번째 이행: ${first}`);
  } catch (err) {
    console.log(`[Promise.any] 모두 거부: ${err.message}`);
  }

  // 모두 거부되면 AggregateError
  try {
    await Promise.any([
      fail(10, 'X 실패'),
      fail(20, 'Y 실패'),
    ]);
  } catch (err) {
    console.log(`[Promise.any] AggregateError: ${err.constructor.name}`);
    console.log(`[Promise.any] 개별 에러: ${err.errors.map(e => e.message).join(', ')}`);
  }
}

await testAll();
await testAllSettled();
await testRace();
await testAny();
