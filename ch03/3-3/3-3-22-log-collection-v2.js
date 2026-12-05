/**
 * 예제 3.3.22 로그 수집 V2(개선된 구현)
 * 실행: node examples/ch03/3-3/3-3-22-log-collection-v2.js
 */

import { createReadStream, createWriteStream } from 'node:fs'
import { createGzip } from 'node:zlib'
import { pipeline } from 'node:stream/promises'
import { PassThrough, Readable } from 'node:stream'

// 개선된 구현
async function collectLogsV2(logFiles, outputFile) {
  const concurrency = 3 // 동시에 3개 파일만 처리
  const mergeStream = new PassThrough({ highWaterMark: 128 * 1024 }) // 128KB 버퍼

  // 순차/병렬 하이브리드 처리
  async function processFiles() {
    for (let i = 0; i < logFiles.length; i += concurrency) {
      if (mergeStream.destroyed) return

      const batch = logFiles.slice(i, i + concurrency)

      await Promise.all(
        batch.map(async (file) => {
          try {
            const reader = createReadStream(file, { highWaterMark: 64 * 1024 })

            for await (const chunk of reader) {
              // consumer 실패로 mergeStream이 destroy되면 즉시 중단
              if (mergeStream.destroyed) return

              if (!mergeStream.write(chunk)) {
                // drain 대기 중 스트림이 닫히면 Promise가 영구 대기하지 않도록 close도 감시
                await new Promise((resolve) => {
                  // 먼저 온 이벤트에서 두 리스너를 모두 해제해 리스너 누적을 막는다
                  const done = () => {
                    mergeStream.off('drain', done)
                    mergeStream.off('close', done)
                    resolve()
                  }
                  mergeStream.once('drain', done)
                  mergeStream.once('close', done)
                })
                if (mergeStream.destroyed) return
              }
            }
          } catch (err) {
            console.error(`Failed to read ${file}:`, err.message)
            // 개별 파일 실패는 무시하고 계속 진행
          }
        }),
      )
    }

    if (!mergeStream.destroyed) mergeStream.end()
  }

  const producer = processFiles()

  // 압축 및 쓰기
  const gzip = createGzip({ level: 6 }) // 압축 레벨 조정
  const writer = createWriteStream(outputFile, { highWaterMark: 256 * 1024 })

  try {
    await pipeline(mergeStream, gzip, writer)
  } finally {
    // pipeline 실패 시 mergeStream이 destroy되므로 producer도 자연스럽게 종료된다
    await producer
  }
}

// 성능 측정
const start = performance.now()
const startMem = process.memoryUsage().rss

await collectLogsV2(['log1.txt', 'log2.txt', 'log3.txt', 'log4.txt', 'log5.txt'], 'logs.gz')

const duration = performance.now() - start
const rssDelta = (process.memoryUsage().rss - startMem) / 1024 / 1024

console.log(`Duration: ${duration.toFixed(2)}ms`)
console.log(`RSS 증가량: ${rssDelta.toFixed(2)}MB`)
