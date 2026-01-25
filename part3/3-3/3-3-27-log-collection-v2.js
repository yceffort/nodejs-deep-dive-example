/**
 * 개선된 로그 수집 구현
 *
 * 실행: node 3-3-27-log-collection-v2.js
 */
import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { PassThrough } from 'node:stream';
import { performance } from 'node:perf_hooks';

// 개선된 구현
async function collectLogsV2(logFiles, outputFile) {
  const concurrency = 3; // 동시에 3개 파일만 처리
  const mergeStream = new PassThrough({ highWaterMark: 128 * 1024 }); // 128KB 버퍼

  // 순차/병렬 하이브리드 처리
  async function processFiles() {
    for (let i = 0; i < logFiles.length; i += concurrency) {
      const batch = logFiles.slice(i, i + concurrency);

      await Promise.all(batch.map(async (file) => {
        try {
          const reader = createReadStream(file, { highWaterMark: 64 * 1024 });

          for await (const chunk of reader) {
            // 배압 존중
            if (!mergeStream.write(chunk)) {
              await new Promise(resolve => mergeStream.once('drain', resolve));
            }
          }
        } catch (err) {
          console.error(`Failed to read ${file}:`, err.message);
          // 개별 파일 실패는 무시하고 계속 진행
        }
      }));
    }

    mergeStream.end();
  }

  // 병렬로 파일 처리 시작
  processFiles();

  // 압축 및 쓰기
  const gzip = createGzip({ level: 6 }); // 압축 레벨 조정
  const writer = createWriteStream(outputFile, { highWaterMark: 256 * 1024 });

  await pipeline(mergeStream, gzip, writer);
}

// 성능 측정
const start = performance.now();
const startMem = process.memoryUsage().heapUsed;

await collectLogsV2(
  ['log1.txt', 'log2.txt', 'log3.txt', 'log4.txt', 'log5.txt'],
  'logs.gz'
);

const duration = performance.now() - start;
const peakMem = (process.memoryUsage().heapUsed - startMem) / 1024 / 1024;

console.log(`Duration: ${duration.toFixed(2)}ms`);
console.log(`Peak memory: ${peakMem.toFixed(2)}MB`);
