/**
 * 예제 3.3.20 스트림 메트릭 수집
 * 실행: node examples/part3/3-3/3-3-20-stream-metrics.js
 */

import { EventEmitter } from 'node:events';
import { createWriteStream, unlinkSync } from 'node:fs';

class StreamMetrics extends EventEmitter {
  constructor(stream, name) {
    super();
    this.stream = stream;
    this.name = name;
    this.metrics = {
      readableLength: 0,
      writableLength: 0,
      isPaused: false,
      backpressureCount: 0
    };

    // 주기적 수집
    this.interval = setInterval(() => this.collect(), 1000);

    // 배압 이벤트 추적
    if (stream.write) {
      const originalWrite = stream.write.bind(stream);
      stream.write = (...args) => {
        const result = originalWrite(...args);
        if (!result) {
          this.metrics.backpressureCount++;
          this.emit('backpressure', this.metrics);
        }
        return result;
      };
    }

    stream.on('close', () => this.stop());
  }

  collect() {
    this.metrics.readableLength = this.stream.readableLength || 0;
    this.metrics.writableLength = this.stream.writableLength || 0;
    this.metrics.isPaused = this.stream.isPaused?.() || false;

    this.emit('metrics', this.metrics);
  }

  stop() {
    clearInterval(this.interval);
  }
}

// 사용 예제
const outputUrl = new URL('./output.txt', import.meta.url);
const writer = createWriteStream(outputUrl);

const writerMetrics = new StreamMetrics(writer, 'Writer');

writerMetrics.on('metrics', (metrics) => {
  // Prometheus, Datadog, CloudWatch 등으로 전송
  console.log('Metrics:', metrics);
});

writerMetrics.on('backpressure', (metrics) => {
  console.warn('Backpressure detected!', metrics);
  // 알림 전송 또는 로깅
});

const payload = Buffer.alloc(64 * 1024, 1);
let writes = 0;

function writeLoop() {
  while (writes < 20) {
    writes += 1;
    if (!writer.write(payload)) {
      writer.once('drain', writeLoop);
      return;
    }
  }
  writer.end();
}

writer.on('close', () => {
  unlinkSync(outputUrl);
});

writeLoop();
