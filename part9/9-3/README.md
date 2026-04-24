# Ch9.3 Edge Runtime 검증 프로젝트

이 디렉토리는 _Node.js Deep Dive_ 9.3 "Edge Runtime" 챕터 본문에서 인용하는 수치들(V8 Isolate 생성 비용 등)을 로컬 Node.js에서 실제로 재현하기 위한 프로젝트다.

> **이 프로젝트를 실행하지 않아도 책 본문은 그대로 읽을 수 있다.** 본문에 인용된 숫자가 자기 환경에서 어떻게 나오는지 직접 확인하고 싶을 때만 따라가면 된다.

## 설치

`isolated-vm`은 V8 Isolate API를 Node.js에서 직접 사용할 수 있게 해 주는 네이티브 모듈이다. 빌드에 C++20이 필요하므로 `CXXFLAGS` 지정이 필요할 수 있다.

```bash
cd examples/part9/9-3
CXXFLAGS="-std=c++20" npm install
```

## 9-3-1-isolate-startup.js — Isolate 생성 비용 측정

본문 9.3.1.1의 "V8 Isolate는 약 5ms에 시작된다"(Cloudflare)는 수치가 *workerd가 이미 떠 있는 프로세스에서 추가 Isolate를 만드는 비용*을 가리킨다는 점을 로컬에서 확인하는 스크립트다. Node.js 프로세스 안에서 `isolated-vm`으로 V8 Isolate를 반복 생성해 p50/p95/p99 분포를 출력한다.

```bash
node 9-3-1-isolate-startup.js
```

세 가지 구간을 각각 1000회씩 측정한다.

| 구간                                     | 의미                             |
| ---------------------------------------- | -------------------------------- |
| Isolate 생성만                           | `new ivm.Isolate()`만 호출        |
| Isolate + Context 생성                   | 스크립트를 돌릴 수 있는 상태까지   |
| Isolate + Context + `"1 + 1"` 실행       | 가장 단순한 코드를 실제로 실행    |

측정 환경과 그 결과는 책 9.3.1.1 본문 표에 인용되어 있다.
