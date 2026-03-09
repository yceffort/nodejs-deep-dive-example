/**
 * 예제 7.36 uncaughtException 리스너의 올바른 패턴
 *
 * 동기적 로깅 → 동기적 리소스 정리 → 프로세스 종료의
 * 세 단계를 보여준다.
 *
 * 실행: node examples/part7/7-2/7-2-4-safe-cleanup.js
 */
import { writeFileSync } from 'node:fs';

process.on('uncaughtException', (err, origin) => {
  // 1단계: 동기적 로깅
  const message = `[${new Date().toISOString()}] ${origin}: ${err.stack}\n`;
  try {
    writeFileSync(2, message); // fd 2 = stderr
  } catch {
    // stderr 쓰기조차 실패하면 할 수 있는 것이 없다
  }

  // 2단계: 동기적 리소스 정리
  // 예: 열린 파일 디스크립터 닫기, 임시 파일 삭제 등

  // 3단계: 프로세스 종료
  process.exit(1);
});

setTimeout(() => {
  throw new Error('치명적 에러');
}, 100);
