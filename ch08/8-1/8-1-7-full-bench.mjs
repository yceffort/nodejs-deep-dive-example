#!/usr/bin/env node
/**
 * @file 범용 벤치마크 스크립트 — 두 가지 구현을 동일 조건으로 비교 측정한다.
 *
 * 이 스크립트는 실제 프로덕션 WebSocket 패키지 벤치마크를 범용화한 것이다.
 * 원본은 baseline 브랜치(main)와 현재 브랜치의 빌드 산출물을 비교했지만,
 * 여기서는 독자가 바로 실행할 수 있도록 Node.js 표준 API 비교로 교체했다.
 *
 * 핵심 패턴:
 *   1. JIT 워밍업 (1,000회)
 *   2. Adaptive iteration (타이머 해상도 오차 방지)
 *   3. DCE 방지 (consume + sink)
 *   4. 통계 처리 (중앙값, p75, p95)
 *   5. 별도 프로세스 메모리 측정
 *
 * @example
 * node --expose-gc 8-1-7-full-bench.mjs
 * node 8-1-7-full-bench.mjs --samples 30 --min-ms 100
 * node 8-1-7-full-bench.mjs --json results.json
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import os from 'node:os';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';

/* ------------------------------------------------------------------ */
/*  CLI 인자 파싱                                                      */
/* ------------------------------------------------------------------ */

const args = parseArgs(process.argv.slice(2));

/** 각 벤치마크 항목당 반복 측정 횟수. 높을수록 노이즈가 줄지만 시간이 오래 걸린다. */
const samples = Number(args.samples ?? 20);

/**
 * 한 sample의 최소 실행 시간(ms).
 * 너무 짧으면 타이머 해상도 오차가 지배적이 되므로, 이 시간을 넘길 때까지
 * iteration 수를 자동으로 늘린다(adaptive iteration).
 */
const minMs = Number(args.minMs ?? 80);

const jsonOut = args.json ? String(args.json) : undefined;

/**
 * V8 Dead Code Elimination(DCE) 방지용 전역 변수.
 *
 * 벤치마크 함수의 반환값을 여기에 누적해서 "이 값은 사용된다"고 엔진에 알린다.
 * V8은 반환값이 사용되지 않는 함수 호출을 JIT 최적화 단계에서 제거할 수 있으므로,
 * 이 변수가 없으면 벤치마크가 "0ns"로 측정될 수 있다.
 *
 * @see consume
 */
let sink = 0;

/* ------------------------------------------------------------------ */
/*  컨텍스트 정보                                                       */
/* ------------------------------------------------------------------ */

const context = {
  generatedAt: new Date().toISOString(),
  node: process.version,
  platform: `${os.platform()} ${os.release()} ${os.arch()}`,
  cpu: os.cpus()[0]?.model ?? 'unknown',
  samples,
  minMs,
};

const results = [];

/* ------------------------------------------------------------------ */
/*  벤치마크 항목 등록                                                   */
/* ------------------------------------------------------------------ */

addJsonBenchmarks();
addBufferBenchmarks();
addLookupBenchmarks();
addSortBenchmarks();
addMemoryBenchmarks();

/* ------------------------------------------------------------------ */
/*  리포트 출력                                                        */
/* ------------------------------------------------------------------ */

const report = { context, results, sink };
printReport(report);

if (jsonOut) {
  writeFileSync(jsonOut, `${JSON.stringify(report, null, 2)}\n`);
  console.log(`\nJSON written to ${jsonOut}`);
}

/* ------------------------------------------------------------------ */
/*  벤치마크 항목 정의                                                   */
/* ------------------------------------------------------------------ */

/**
 * JSON 직렬화/역직렬화 비교.
 *
 * JSON.parse는 C++ 구현이고, structuredClone은 V8의 직렬화 프로토콜을
 * 사용한다. 동일한 "객체 복제"라는 목적이지만 내부 경로가 전혀 다르므로
 * 벤치마크 결과도 크게 달라진다.
 */
function addJsonBenchmarks() {
  const data = {
    name: 'benchmark-sample',
    values: Array.from({ length: 100 }, (_, i) => i),
    nested: { a: 1, b: 'hello', c: [1, 2, 3] },
  };
  const json = JSON.stringify(data);

  results.push(
    compareBench(
      'JSON.parse vs structuredClone',
      () => JSON.parse(json),
      () => structuredClone(data),
      { category: 'serialization' },
    ),
  );
}

/**
 * Buffer 병합 전략 비교.
 *
 * Buffer.concat은 내부적으로 총 길이 계산 → 단일 할당 → 복사를 수행한다.
 * 수동 복사(allocUnsafe + copy)는 같은 작업을 명시적으로 구현한다.
 * 차이가 거의 없거나, concat이 C++ 최적화 덕에 더 빠를 수 있다.
 */
function addBufferBenchmarks() {
  const chunks = Array.from({ length: 10 }, () => Buffer.alloc(1024, 0x41));
  const totalLength = chunks.reduce((sum, c) => sum + c.length, 0);

  results.push(
    compareBench(
      'Buffer.concat vs manual copy',
      () => Buffer.concat(chunks),
      () => {
        const result = Buffer.allocUnsafe(totalLength);
        let offset = 0;
        for (const chunk of chunks) {
          chunk.copy(result, offset);
          offset += chunk.length;
        }
        return result;
      },
      { category: 'buffer' },
    ),
  );
}

/**
 * 자료구조별 삽입/삭제(churn) 성능 비교.
 *
 * `Object.create(null)` 객체는 처음부터 dictionary(slow properties) 모드이며,
 * 이 상태에서 잦은 삽입과 삭제의 비용을 Map과 비교한다. 키 N개를 유지하는 슬라이딩 윈도우로,
 * 매 연산마다 가장 오래된 키를 지우고 새 키를 추가한다.
 */
function addLookupBenchmarks() {
  const N = 1000;

  function makeObjChurn() {
    const obj = Object.create(null);
    for (let i = 0; i < N; i++) obj['k' + i] = i;
    let next = N;
    return () => {
      delete obj['k' + (next - N)];
      obj['k' + next] = next;
      return next++;
    };
  }

  function makeMapChurn() {
    const map = new Map();
    for (let i = 0; i < N; i++) map.set('k' + i, i);
    let next = N;
    return () => {
      map.delete('k' + (next - N));
      map.set('k' + next, next);
      return next++;
    };
  }

  results.push(
    compareBench(
      'Object vs Map churn (set+delete, 1000 keys)',
      makeObjChurn(),
      makeMapChurn(),
      { category: 'churn' },
    ),
  );
}

/**
 * 정렬 알고리즘 비교.
 *
 * Array.prototype.sort는 Timsort를 쓰고, Float64Array.prototype.sort는
 * 비교 함수 없이 호출하면 숫자 순서(numeric order)로 정렬한다.
 * TypedArray는 박싱/언박싱이 없어서 대량 숫자 정렬에서 유리할 수 있다.
 */
function addSortBenchmarks() {
  const template = Array.from({ length: 10_000 }, () => Math.random() * 10_000);

  results.push(
    compareBench(
      'Array.sort vs Float64Array.sort (10k)',
      () => [...template].sort((a, b) => a - b),
      () => Float64Array.from(template).sort(),
      { category: 'sort' },
    ),
  );
}

/**
 * 메모리 보존량 비교.
 *
 * Uint8Array.prototype.slice()는 새 ArrayBuffer를 할당하여 데이터를 복사하고,
 * subarray()는 원본 ArrayBuffer에 대한 view만 생성한다.
 * subarray가 메모리를 덜 쓸 것 같지만, 원본 ArrayBuffer가 GC되지 못해
 * 오히려 총 보존량이 커질 수 있다.
 *
 * 주의: Buffer.prototype.slice()는 Node.js에서 subarray()의 alias로
 * 재정의되어 있으므로, 복사 동작을 확인하려면 Uint8Array를 사용해야 한다.
 */
function addMemoryBenchmarks() {
  results.push({
    label: 'Uint8Array slice vs subarray retained memory (10k)',
    category: 'memory',
    status: 'ok',
    baseline: memoryBench('slice'),
    current: memoryBench('subarray'),
    note: 'A=slice (독립 복사), B=subarray (원본 공유)',
  });
}

/* ------------------------------------------------------------------ */
/*  벤치마크 엔진                                                       */
/* ------------------------------------------------------------------ */

/**
 * 두 함수를 동일 조건으로 측정하고 비교 지표를 계산한다.
 *
 * @param {string} label - 벤치마크 항목 이름
 * @param {() => unknown} baselineFn - 구현 A
 * @param {() => unknown} currentFn - 구현 B
 * @param {{ category?: string }} [options]
 * @returns {{ speedup: number, timeReduction: number, ... }}
 *   - speedup: B가 A 대비 몇 배 빠른지 (2.0 = 2배)
 *   - timeReduction: 1건당 소요 시간이 몇 % 줄었는지 (0.6 = 60% 감소)
 */
function compareBench(label, baselineFn, currentFn, options = {}) {
  const baseline = bench(baselineFn);
  const current = bench(currentFn);
  const speedup = current.opsPerSec / baseline.opsPerSec;
  const timeReduction = 1 - current.nsPerOp / baseline.nsPerOp;

  return {
    label,
    category: options.category ?? 'runtime',
    status: 'ok',
    baseline,
    current,
    speedup,
    timeReduction,
  };
}

/**
 * 단일 함수의 처리량(ops/s)과 지연시간(ns/op)을 측정한다.
 *
 * 측정은 3단계로 진행된다:
 *
 * 1. **워밍업** (1,000회)
 *    V8 JIT 컴파일을 유도한다. JIT 없이 측정하면 인터프리터 모드의
 *    느린 수치가 섞여 결과가 왜곡된다.
 *
 * 2. **Adaptive iteration**
 *    1회부터 시작해서 2배씩 늘리며 minMs(기본 80ms)를 넘길 때까지
 *    반복한다. 너무 적은 iteration으로 측정하면 performance.now()의
 *    해상도(~1us) 대비 실행 시간이 작아서 오차가 지배적이 된다.
 *
 * 3. **Sampling** (N회, 기본 20회)
 *    결정된 iteration 수로 반복 측정하여 중앙값(median)을 대표값으로 사용한다.
 *    평균 대신 중앙값을 쓰는 이유: GC pause나 OS 스케줄링 같은
 *    일시적 스파이크가 평균을 크게 왜곡하지만, 중앙값은 영향을 덜 받는다.
 *
 * @param {() => unknown} fn - 측정할 함수
 */
function bench(fn) {
  // 1단계: 워밍업
  for (let i = 0; i < 1000; i++) consume(fn());

  // 2단계: adaptive iteration — minMs를 넘길 때까지 iteration 수를 2배씩 늘림
  let iterations = 1;
  while (true) {
    const elapsed = timeIterations(fn, iterations);
    if (elapsed >= minMs || iterations >= 10_000_000) break;
    iterations *= 2;
  }

  // 3단계: sampling
  const durations = [];
  for (let i = 0; i < samples; i++) {
    durations.push(timeIterations(fn, iterations));
  }

  const medianMs = percentile(durations, 0.5);
  const p75Ms = percentile(durations, 0.75);
  const p95Ms = percentile(durations, 0.95);
  const opsPerSec = iterations / (medianMs / 1000);
  const nsPerOp = (medianMs * 1_000_000) / iterations;

  return { iterations, medianMs, p75Ms, p95Ms, opsPerSec, nsPerOp };
}

/**
 * fn을 iterations회 실행하고 경과 시간(ms)을 반환한다.
 *
 * @param {() => unknown} fn
 * @param {number} iterations
 * @returns {number}
 */
function timeIterations(fn, iterations) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) consume(fn());
  return performance.now() - start;
}

/* ------------------------------------------------------------------ */
/*  메모리 벤치마크 (별도 프로세스)                                       */
/* ------------------------------------------------------------------ */

/**
 * 메모리 측정을 별도 Node 프로세스에서 실행한다.
 *
 * 같은 프로세스에서 측정하면 이전 벤치마크가 할당한 객체, V8 JIT 코드 캐시,
 * hidden class 등이 힙에 남아 있어 정확한 before/after 비교가 불가능하다.
 * 별도 프로세스는 깨끗한 힙에서 시작하므로 측정 대상의 메모리만 격리 측정된다.
 *
 * --expose-gc 플래그로 수동 GC를 활성화하고, 할당 전후로 gc()를 호출해서
 * 이전 단계의 garbage가 수치에 영향주지 않도록 한다.
 *
 * @param {'slice' | 'subarray'} kind
 */
function memoryBench(kind) {
  const script = `
    if (!globalThis.gc) throw new Error('Run with --expose-gc');
    const source = new Uint8Array(10240).fill(0x42);
    globalThis.gc();
    const before = process.memoryUsage();
    const retained = [];
    for (let i = 0; i < 10000; i++) {
      retained.push(
        ${JSON.stringify(kind)} === 'slice'
          ? source.slice(0, 1024)
          : source.subarray(0, 1024)
      );
    }
    globalThis.gc();
    const after = process.memoryUsage();
    console.log(JSON.stringify({
      heapUsed: after.heapUsed - before.heapUsed,
      arrayBuffers: after.arrayBuffers - before.arrayBuffers,
      external: after.external - before.external,
      rss: after.rss - before.rss,
    }));
  `;

  return JSON.parse(
    execFileSync(process.execPath, ['--expose-gc', '-e', script], { encoding: 'utf8' }),
  );
}

/* ------------------------------------------------------------------ */
/*  DCE 방지                                                          */
/* ------------------------------------------------------------------ */

/**
 * V8 Dead Code Elimination(DCE) 방지를 위해 반환값을 "사용"한다.
 *
 * V8은 반환값이 사용되지 않는 함수 호출을 JIT 최적화 단계에서 제거할 수 있다.
 * 반환값의 일부를 전역 변수 sink에 누적함으로써 "이 값은 관측된다"고
 * 엔진에 알려 최적화를 억제한다. sink 값은 리포트 끝에 출력되어
 * 실제로 관측됨을 보장한다.
 *
 * 타입별로 분기하는 이유: V8은 monomorphic 호출을 선호한다.
 * 단일 typeof 분기로 처리하면 consume 자체가 megamorphic이 되어
 * 측정에 불필요한 오버헤드를 추가할 수 있다. 빠르게 분기해서
 * 최소한의 연산만 수행한다.
 *
 * @param {unknown} value
 */
function consume(value) {
  if (value == null) return;
  if (typeof value === 'number') {
    sink = (sink + value) | 0;
    return;
  }
  if (typeof value === 'string') {
    sink = (sink + value.length) | 0;
    return;
  }
  if (typeof value.length === 'number') {
    sink = (sink + value.length) | 0;
    return;
  }
  sink = (sink + Object.keys(value).length) | 0;
}

/* ------------------------------------------------------------------ */
/*  통계 유틸리티                                                       */
/* ------------------------------------------------------------------ */

/**
 * 선형 보간 방식의 백분위수를 계산한다.
 *
 * @param {number[]} values - 측정값 배열
 * @param {number} p - 백분위 (0.5 = 중앙값, 0.95 = 95th percentile)
 * @returns {number}
 */
function percentile(values, p) {
  const sorted = [...values].sort((a, b) => a - b);
  const index = (sorted.length - 1) * p;
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return sorted[lower];
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (index - lower);
}

/* ------------------------------------------------------------------ */
/*  CLI 유틸리티                                                       */
/* ------------------------------------------------------------------ */

function parseArgs(argv) {
  const parsed = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) continue;
    const [key, inlineValue] = arg.slice(2).split('=');
    parsed[key.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = inlineValue ?? argv[++i] ?? true;
  }
  return parsed;
}

/* ------------------------------------------------------------------ */
/*  출력 포맷터                                                        */
/* ------------------------------------------------------------------ */

function fmtOps(value) {
  return Math.round(value).toLocaleString('en-US');
}

function fmtNs(value) {
  return value < 1000 ? `${value.toFixed(1)} ns` : `${(value / 1000).toFixed(2)} us`;
}

function fmtPct(value) {
  return `${(value * 100).toFixed(1)}%`;
}

function fmtBytes(value) {
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);
  if (abs >= 1024 * 1024) return `${sign}${(abs / 1024 / 1024).toFixed(2)} MB`;
  if (abs >= 1024) return `${sign}${(abs / 1024).toFixed(1)} KB`;
  return `${value} B`;
}

/* ------------------------------------------------------------------ */
/*  리포트 출력                                                        */
/* ------------------------------------------------------------------ */

function printReport(report) {
  console.log('\nBenchmark Report');
  console.log('='.repeat(60));
  console.log(`  Node:     ${report.context.node}`);
  console.log(`  Platform: ${report.context.platform}`);
  console.log(`  CPU:      ${report.context.cpu}`);
  console.log(`  Samples:  ${report.context.samples}, min sample time: ${report.context.minMs}ms`);
  console.log(`  DCE sink: ${report.sink}`);

  const benchRows = report.results.filter(r => r.status === 'ok' && r.baseline?.opsPerSec);
  if (benchRows.length > 0) {
    console.log('\nPerformance');
    console.log('-'.repeat(60));
    console.table(
      benchRows.map(r => ({
        case: r.label,
        'A ops/s': fmtOps(r.baseline.opsPerSec),
        'B ops/s': fmtOps(r.current.opsPerSec),
        speedup: `${r.speedup.toFixed(2)}x`,
        'time delta': fmtPct(r.timeReduction),
      })),
    );

    console.log('Timing details');
    console.log('-'.repeat(60));
    console.table(
      benchRows.map(r => ({
        case: r.label,
        'A ns/op': fmtNs(r.baseline.nsPerOp),
        'B ns/op': fmtNs(r.current.nsPerOp),
        'A p95': `${r.baseline.p95Ms.toFixed(2)}ms`,
        'B p95': `${r.current.p95Ms.toFixed(2)}ms`,
        'iters/sample': r.current.iterations.toLocaleString('en-US'),
      })),
    );
  }

  const memRows = report.results.filter(r => r.category === 'memory');
  if (memRows.length > 0) {
    console.log('Memory');
    console.log('-'.repeat(60));
    console.table(
      memRows.map(r => ({
        case: r.label,
        'A heapUsed': fmtBytes(r.baseline?.heapUsed ?? 0),
        'B heapUsed': fmtBytes(r.current?.heapUsed ?? 0),
        'A arrayBuffers': fmtBytes(r.baseline?.arrayBuffers ?? 0),
        'B arrayBuffers': fmtBytes(r.current?.arrayBuffers ?? 0),
        note: r.note ?? '',
      })),
    );
  }
}
