/**
 * 해시와 HMAC의 차이: 키 없는 해시 vs 키 있는 해시
 *
 * 실행: node examples/ch05/5-4/5-4-6-hmac-vs-hash.js
 */
import crypto from 'node:crypto';

const secret = 'mySecret';
const message = 'amount=100&to=alice';

// 취약한 방식: hash(secret || message)
const vulnerable = crypto.createHash('sha256')
  .update(secret).update(message).digest('hex');

// 안전한 방식: HMAC(secret, message)
const safe = crypto.createHmac('sha256', secret)
  .update(message).digest('hex');

console.log('hash(secret||message):', vulnerable);
console.log('HMAC(secret, message):', safe);
console.log('다이제스트 길이:', Buffer.from(safe, 'hex').length, '바이트');
