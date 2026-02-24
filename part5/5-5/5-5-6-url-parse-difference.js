/**
 * WHATWG URL과 legacy url.parse()의 경로 정규화 차이를 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-6-url-parse-difference.js
 */
import url from 'node:url';

const testUrls = [
  'http://localhost/images/../../../etc/passwd',
  'http://localhost/images/%2e%2e/%2e%2e/etc/passwd',
];

for (const testUrl of testUrls) {
  console.log(`입력: ${testUrl}`);

  // WHATWG URL: ..과 %2e%2e 모두 정규화한다
  const whatwg = new URL(testUrl);
  console.log(`  WHATWG pathname: ${whatwg.pathname}`);

  // legacy url.parse: 아무것도 정규화하지 않는다
  const legacy = url.parse(testUrl);
  console.log(`  legacy pathname: ${legacy.pathname}`);
  console.log();
}
