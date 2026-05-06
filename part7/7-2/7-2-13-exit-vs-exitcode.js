/**
 * 예제 7.2.13 process.exit()과 process.exitCode의 차이
 *
 * process.exit(1)은 보류 중인 비동기 작업을 기다리지 않고 즉시 종료한다.
 * process.exitCode는 이벤트 루프가 비면 해당 코드로 자연 종료한다.
 *
 * 실행:
 *   node examples/part7/7-2/7-2-13-exit-vs-exitcode.js --immediate
 *   node examples/part7/7-2/7-2-13-exit-vs-exitcode.js
 */
import { writeFile } from 'node:fs/promises';

process.on('exit', (code) => {
  console.log(`[exit 이벤트] code=${code}`);
});

writeFile('/tmp/node-crash.log', '에러 기록\n')
  .then(() => console.log('[비동기 로깅 완료]'));

if (process.argv[2] === '--immediate') {
  console.log('process.exit(1) 호출');
  process.exit(1);
} else {
  console.log('process.exitCode = 1 설정');
  process.exitCode = 1;
}
