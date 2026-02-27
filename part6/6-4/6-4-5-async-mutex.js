/**
 * async Mutex를 구현하여 read-modify-write 경쟁 조건을 해결하는 예제
 *
 * 실행: node examples/part6/6-4/6-4-5-async-mutex.js
 */

class Mutex {
  #queue = Promise.resolve();

  async acquire() {
    let release;
    const prev = this.#queue;
    this.#queue = new Promise((resolve) => {
      release = resolve;
    });
    await prev;
    return release;
  }
}

// 6.4.1의 재고 시나리오를 다시 사용한다
let inventory = 1;

async function checkInventoryFromDB() {
  return new Promise((resolve) => setTimeout(() => resolve(inventory), 50));
}

async function saveInventoryToDB(value) {
  return new Promise((resolve) =>
    setTimeout(() => {
      inventory = value;
      resolve();
    }, 50),
  );
}

// Mutex 없이 — 경쟁 조건 발생
async function purchaseUnsafe(orderId) {
  const stock = await checkInventoryFromDB();
  if (stock <= 0) return false;
  await saveInventoryToDB(stock - 1);
  console.log(`[unsafe] 주문 ${orderId} 성공, 재고: ${inventory}`);
  return true;
}

// Mutex 사용 — 경쟁 조건 해결
const mutex = new Mutex();

async function purchaseSafe(orderId) {
  const release = await mutex.acquire();
  try {
    const stock = await checkInventoryFromDB();
    if (stock <= 0) {
      console.log(`[safe] 주문 ${orderId} 거부 — 재고 부족`);
      return false;
    }
    await saveInventoryToDB(stock - 1);
    console.log(`[safe] 주문 ${orderId} 성공, 재고: ${inventory}`);
    return true;
  } finally {
    release();
  }
}

console.log('=== Mutex 없이 ===');
inventory = 1;
const unsafeResults = await Promise.all([purchaseUnsafe('A'), purchaseUnsafe('B')]);
console.log('결과:', unsafeResults, '\n');
// [true, true] — 재고 1개인데 2건 성공

console.log('=== Mutex 사용 ===');
inventory = 1;
const safeResults = await Promise.all([purchaseSafe('A'), purchaseSafe('B')]);
console.log('결과:', safeResults);
// [true, false] — 첫 번째만 성공, 두 번째는 재고 부족
