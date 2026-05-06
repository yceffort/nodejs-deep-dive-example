/**
 * scrypt를 사용한 비밀번호 해싱과 검증
 *
 * 실행: node examples/part5/5-4/5-4-3-scrypt-hash-verify.js
 */
import crypto from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(crypto.scrypt);
const SALT_LENGTH = 16;  // 16바이트 솔트
const KEY_LENGTH = 64;   // 64바이트 파생 키

async function hashPassword(password) {
  const salt = crypto.randomBytes(SALT_LENGTH);
  const derivedKey = await scrypt(password, salt, KEY_LENGTH);
  return salt.toString('hex') + ':' + derivedKey.toString('hex');
}

async function verifyPassword(password, stored) {
  if (typeof stored !== 'string') return false;
  const [saltHex, keyHex] = stored.split(':');
  if (!saltHex || !keyHex) return false;

  const salt = Buffer.from(saltHex, 'hex');
  const storedKey = Buffer.from(keyHex, 'hex');
  if (salt.length !== SALT_LENGTH || storedKey.length !== KEY_LENGTH) {
    return false;
  }

  const derivedKey = await scrypt(password, salt, KEY_LENGTH);
  return crypto.timingSafeEqual(derivedKey, storedKey);
}

// 사용 예시
const stored = await hashPassword('mySecret123');
console.log('저장된 해시:', stored);
console.log('올바른 비밀번호:', await verifyPassword('mySecret123', stored));
console.log('틀린 비밀번호:', await verifyPassword('wrongPassword', stored));
