/**
 * 솔트의 역할: 같은 비밀번호에 대해 서로 다른 해시를 생성
 *
 * 실행: node examples/part5/5-4/5-4-2-salt-importance.js
 */
import crypto from 'node:crypto';

// 솔트 없이 해싱: 같은 비밀번호는 같은 해시를 생성한다
const hash1 = crypto.createHash('sha256').update('password123').digest('hex');
const hash2 = crypto.createHash('sha256').update('password123').digest('hex');
console.log(hash1 === hash2); // true
console.log(hash1);
// ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f

// 솔트를 추가하면 같은 비밀번호라도 다른 해시가 생성된다
const salt1 = crypto.randomBytes(16);
const salt2 = crypto.randomBytes(16);

const salted1 = crypto.createHash('sha256')
  .update(salt1).update('password123').digest('hex');
const salted2 = crypto.createHash('sha256')
  .update(salt2).update('password123').digest('hex');

console.log(salted1 === salted2); // false
