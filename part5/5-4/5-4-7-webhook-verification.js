/**
 * GitHub 웹훅 서명 검증 패턴
 *
 * 실행: node examples/part5/5-4/5-4-7-webhook-verification.js
 */
import crypto from 'node:crypto';

function verifyGitHubWebhook(payload, signatureHeader, secret) {
  if (typeof signatureHeader !== 'string') return false;

  const expected = Buffer.from(
    'sha256=' + crypto.createHmac('sha256', secret)
      .update(payload).digest('hex')
  );
  const received = Buffer.from(signatureHeader);
  if (expected.length !== received.length) return false;
  return crypto.timingSafeEqual(expected, received);
}

// 시뮬레이션
const secret = 'my-webhook-secret';
const payload = '{"action":"opened","number":1}';

// GitHub이 보내는 X-Hub-Signature-256 헤더
const header = 'sha256=' + crypto.createHmac('sha256', secret)
  .update(payload).digest('hex');

console.log('서명 헤더:', header);
console.log('올바른 서명:', verifyGitHubWebhook(payload, header, secret));
console.log('위조된 서명:', verifyGitHubWebhook(
  payload,
  'sha256=0000000000000000000000000000000000000000000000000000000000000000',
  secret,
));
console.log('변조된 페이로드:', verifyGitHubWebhook(
  '{"action":"opened","number":2}', header, secret,
));
