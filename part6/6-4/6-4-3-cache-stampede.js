/**
 * 캐시 스탬피드(cache stampede)로 인한 이중 처리를 보여주는 예제
 *
 * 실행: node examples/part6/6-4/6-4-3-cache-stampede.js
 */

const cache = new Map();
let dbQueryCount = 0;

async function fetchFromDB(key) {
  dbQueryCount++;
  const queryId = dbQueryCount;
  console.log(`  [DB] 쿼리 #${queryId} 실행 (key: ${key})`);
  // DB 조회를 시뮬레이션한다
  await new Promise((resolve) => setTimeout(resolve, 100));
  return `value-for-${key}`;
}

// 문제: 캐시 미스 시 동일한 DB 쿼리가 중복 실행된다
async function getWithoutProtection(key) {
  const cached = cache.get(key);
  if (cached) return cached;

  // 캐시 미스 — DB 조회
  const value = await fetchFromDB(key);
  cache.set(key, value);
  return value;
}

console.log('=== 보호 없음: 캐시 스탬피드 ===');
dbQueryCount = 0;

// 10개의 동시 요청이 같은 키를 조회한다
const results1 = await Promise.all(
  Array.from({ length: 10 }, () => getWithoutProtection('user:123'))
);

console.log(`결과: 모두 동일한 값? ${new Set(results1).size === 1}`);
console.log(`DB 쿼리 횟수: ${dbQueryCount}\n`); // 10 — 동일한 쿼리가 10번 실행됨

// 해결: 진행 중인 요청을 공유한다
cache.clear();
dbQueryCount = 0;
const inflight = new Map();

async function getWithProtection(key) {
  const cached = cache.get(key);
  if (cached) return cached;

  // 이미 같은 키에 대한 요청이 진행 중이면 그 Promise를 공유한다
  if (inflight.has(key)) {
    return inflight.get(key);
  }

  const promise = fetchFromDB(key).then((value) => {
    cache.set(key, value);
    inflight.delete(key);
    return value;
  });

  inflight.set(key, promise);
  return promise;
}

console.log('=== inflight 보호: 요청 병합 ===');
const results2 = await Promise.all(
  Array.from({ length: 10 }, () => getWithProtection('user:123'))
);

console.log(`결과: 모두 동일한 값? ${new Set(results2).size === 1}`);
console.log(`DB 쿼리 횟수: ${dbQueryCount}`); // 1 — 쿼리 한 번만 실행됨
