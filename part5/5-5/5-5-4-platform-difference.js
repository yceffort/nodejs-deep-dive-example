/**
 * POSIX와 Windows에서 path 모듈의 동작 차이를 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-4-platform-difference.js
 */
import path from 'node:path';

// 1) 백슬래시 처리의 차이
console.log('[백슬래시 처리]');
console.log('posix:', path.posix.join('/app/public', '..\\..\\etc\\passwd'));
// /app/public/..\..\etc\passwd — 백슬래시는 파일명의 일부
console.log('win32:', path.win32.join('/app/public', '..\\..\\etc\\passwd'));
// \etc\passwd — 백슬래시를 경로 구분자로 인식하여 순회 성립

// 2) Windows에서는 /도 경로 구분자
console.log('\n[Windows에서 슬래시]');
console.log('win32:', path.win32.join('C:\\app\\public', '../../../Windows/System32/config/SAM'));
// C:\Windows\System32\config\SAM

// 3) 경로 구분자
console.log('\n[경로 구분자]');
console.log('posix.sep:', JSON.stringify(path.posix.sep)); // "/"
console.log('win32.sep:', JSON.stringify(path.win32.sep)); // "\\"
