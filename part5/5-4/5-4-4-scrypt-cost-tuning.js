/**
 * scrypt 비용 매개변수별 벤치마크
 *
 * 실행: node examples/part5/5-4/5-4-4-scrypt-cost-tuning.js
 */
import crypto from 'node:crypto';

const maxmem = 256 * 1024 * 1024;
const salt = crypto.randomBytes(16);

for (const exp of [14, 15, 16, 17]) {
  const N = 2 ** exp;
  const mem = 128 * N * 8;
  const start = performance.now();
  crypto.scryptSync('password123', salt, 64, { cost: N, maxmem });
  const elapsed = performance.now() - start;
  console.log(
    `N=2^${exp} (${N}): ${elapsed.toFixed(1)}ms, ` +
    `메모리: ${(mem / 1024 / 1024).toFixed(0)}MiB`
  );
}
