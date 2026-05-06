/**
 * 예제 7.2.12 클러스터 환경에서의 착각
 *
 * 프라이머리의 uncaughtException 리스너는 워커의 에러를
 * 잡지 못한다. 각 워커는 별도 프로세스이므로 독립적으로
 * 에러를 처리해야 한다.
 *
 * 실행: node examples/part7/7-2/7-2-12-cluster-misconception.js
 */
import cluster from 'node:cluster';

if (cluster.isPrimary) {
  process.on('uncaughtException', (err) => {
    console.error(`[프라이머리 uncaughtException] ${err.message}`);
    // 워커의 에러는 여기에 도달하지 않는다
  });

  const worker = cluster.fork();

  worker.on('exit', (code) => {
    if (code !== 0) {
      console.log(`[프라이머리] 워커가 비정상 종료 (code=${code})`);
      console.log('[프라이머리] 프라이머리의 uncaughtException은 호출되지 않았다');
    }
  });

  setTimeout(() => worker.send('trigger-error'), 500);
} else {
  process.on('uncaughtException', (err) => {
    console.error(`[워커] ${err.message}`);
    process.exit(1);
  });

  process.on('message', (msg) => {
    if (msg === 'trigger-error') {
      throw new Error('워커에서 발생한 에러');
    }
  });
}
