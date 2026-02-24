/**
 * TOCTOU(Time-of-Check to Time-of-Use) 경쟁 조건을 보여주는 예제
 *
 * 실행: node examples/part6/6-4/6-4-2-toctou.js
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

const filePath = path.join(os.tmpdir(), 'toctou-test.txt');

// 파일 생성
await fs.writeFile(filePath, 'sensitive data');

async function readIfExists(label) {
  // Time-of-Check: 파일 존재 여부 확인
  try {
    await fs.access(filePath);
    console.log(`[${label}] 파일 존재 확인됨`);
  } catch {
    console.log(`[${label}] 파일 없음 — 종료`);
    return;
  }

  // 이 틈에 다른 비동기 작업이 파일을 삭제할 수 있다
  await new Promise((resolve) => setTimeout(resolve, 50));

  // Time-of-Use: 파일 읽기
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    console.log(`[${label}] 파일 읽기 성공: "${data}"`);
  } catch (err) {
    console.log(`[${label}] 파일 읽기 실패: ${err.code}`);
  }
}

async function deleteFile() {
  await new Promise((resolve) => setTimeout(resolve, 30));
  await fs.unlink(filePath);
  console.log('[삭제] 파일 삭제 완료');
}

// 읽기와 삭제가 동시에 실행된다
await Promise.all([readIfExists('읽기'), deleteFile()]);

// TOCTOU가 아닌 안전한 패턴
console.log('\n--- 안전한 패턴: 바로 시도하고 에러를 처리한다 ---');
await fs.writeFile(filePath, 'safe data');
try {
  const data = await fs.readFile(filePath, 'utf-8');
  console.log(`읽기 성공: "${data}"`);
} catch (err) {
  if (err.code === 'ENOENT') {
    console.log('파일 없음 — 정상 처리');
  } else {
    throw err;
  }
}

// 정리
await fs.unlink(filePath).catch(() => {});
