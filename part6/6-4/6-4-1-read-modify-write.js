/**
 * await 경계에서 발생하는 read-modify-write 경쟁 조건을 보여주는 예제
 *
 * 실행: node examples/part6/6-4/6-4-1-read-modify-write.js
 */

let inventory = 1;

async function checkInventoryFromDB() {
  // DB 조회를 시뮬레이션한다
  return new Promise((resolve) => setTimeout(() => resolve(inventory), 50));
}

async function saveInventoryToDB(value) {
  // DB 저장을 시뮬레이션한다
  return new Promise((resolve) => setTimeout(() => { inventory = value; resolve(); }, 50));
}

async function purchase(orderId) {
  // 1. Read: 재고 확인
  const stock = await checkInventoryFromDB();
  console.log(`[주문 ${orderId}] 재고 확인: ${stock}개`);

  if (stock <= 0) {
    console.log(`[주문 ${orderId}] 재고 부족 — 주문 거부`);
    return false;
  }

  // 2. Modify & Write: 재고 차감
  await saveInventoryToDB(stock - 1);
  console.log(`[주문 ${orderId}] 구매 완료, 남은 재고: ${inventory}개`);
  return true;
}

// 두 주문이 동시에 들어온다
const results = await Promise.all([purchase('A'), purchase('B')]);

console.log('\n결과:', results); // [true, true] — 재고 1개인데 2건 모두 성공
console.log('최종 재고:', inventory); // 0 — 하나는 음수여야 정상이지만 덮어쓰기가 발생
