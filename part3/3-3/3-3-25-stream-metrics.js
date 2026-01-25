/**
 * 운영 환경용 메트릭 수집
 *
 * 실행: node 3-3-25-stream-metrics.js
 */
import { EventEmitter } from 'node:events';
import { createWriteStream } from 'node:fs';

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
const writerMetrics = new StreamMetrics(
  createWriteStream('output.txt'),
  'Writer'
);

writerMetrics.on('metrics', (metrics) => {
  // Prometheus, Datadog, CloudWatch 등으로 전송
  console.log('Metrics:', metrics);
});

writerMetrics.on('backpressure', (metrics) => {
  console.warn('Backpressure detected!', metrics);
  // 알림 전송 또는 로깅
});
