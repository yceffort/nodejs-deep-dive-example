/**
 * 예제 4.1.24 에러 핸들러 누락 시 프로세스 종료
 * 실행: node examples/part4/4-1/4-1-24-missing-error-handler.js
 */

import { spawn } from 'child_process';

// 에러 핸들러가 없는 자식 프로세스를 실행
const script = "import('net').then(m => m.default.connect({ host: '127.0.0.1', port: 9999 }));";
const child = spawn(process.execPath, ['-e', script], { stdio: 'inherit' });

child.on('exit', (code, signal) => {
  console.log('자식 프로세스 종료:', { code, signal });
});
