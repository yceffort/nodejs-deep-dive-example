/**
 * JWT HS256 서명과 검증 (외부 라이브러리 없이 구현)
 *
 * 실행: node examples/part5/5-4/5-4-8-jwt-hs256.js
 */
import crypto from 'node:crypto';

function base64url(buf) {
  return buf.toString('base64url');
}

function signJwt(payload, secret) {
  const header = base64url(Buffer.from(
    JSON.stringify({ alg: 'HS256', typ: 'JWT' })
  ));
  const body = base64url(Buffer.from(JSON.stringify(payload)));
  const signingInput = header + '.' + body;
  const signature = base64url(
    crypto.createHmac('sha256', secret).update(signingInput).digest()
  );
  return signingInput + '.' + signature;
}

function verifyJwt(token, secret) {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts;

  let headerJson;
  try {
    headerJson = JSON.parse(Buffer.from(header, 'base64url').toString());
  } catch {
    return null;
  }
  if (headerJson.alg !== 'HS256' || headerJson.typ !== 'JWT') return null;

  const signingInput = header + '.' + body;
  const expected = base64url(
    crypto.createHmac('sha256', secret).update(signingInput).digest()
  );
  const sigBuf = Buffer.from(signature, 'base64url');
  const expBuf = Buffer.from(expected, 'base64url');
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    return JSON.parse(Buffer.from(body, 'base64url').toString());
  } catch {
    return null;
  }
}

// 서명 생성
const secret = crypto.randomBytes(32);
const token = signJwt(
  { sub: '1234567890', name: 'John Doe', iat: 1516239022 },
  secret,
);
console.log('JWT:', token);

// 검증
console.log('올바른 토큰:', verifyJwt(token, secret));

// 페이로드가 변조된 토큰
const [h, , s] = token.split('.');
const tampered = h + '.' + base64url(Buffer.from(
  JSON.stringify({ sub: 'hacker', admin: true })
)) + '.' + s;
console.log('변조된 토큰:', verifyJwt(tampered, secret));
