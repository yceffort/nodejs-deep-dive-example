/**
 * path.join()이 경로 순회를 차단하지 않는다는 것을 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-1-path-join-traversal.js
 */
import path from 'node:path';

const BASE = '/app/public';

// 정상 요청: 기준 디렉토리 내부에 머문다
console.log(path.join(BASE, '/images/logo.png'));
// /app/public/images/logo.png

// 경로 순회: ..로 기준 디렉토리를 벗어난다
console.log(path.join(BASE, '/../../../etc/passwd'));
// /etc/passwd

// req.url이 /로 시작해도 join은 이를 상대 경로처럼 취급한다
console.log(path.join(BASE, '/images/../../../etc/passwd'));
// /etc/passwd

// 에러도 경고도 없다 — join은 경로를 결합하고 정규화할 뿐이다
