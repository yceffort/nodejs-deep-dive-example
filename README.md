# 예제 실행 가이드

이 디렉토리에는 책에서 다루는 모든 예제 코드가 포함되어 있다. 벤치마크 결과의 신뢰성과 재현성을 확보하기 위해 일관된 실행 환경을 사용하는 것이 중요하다. 로컬 환경은 운영체제, CPU 아키텍처, 백그라운드 프로세스 등 다양한 요인에 의해 측정 결과가 달라질 수 있기 때문이다.

이 책에서는 GitHub Codespaces를 표준 실행 환경으로 사용한다. Codespaces는 GitHub에서 제공하는 클라우드 기반 개발 환경으로, 브라우저나 VSCode에서 접속하여 일관된 Linux 환경에서 코드를 실행할 수 있다. 무료 계정 기준 월 60시간의 사용 시간이 제공되므로 예제 실행에 충분하다.

## 측정 환경

책에 수록된 모든 벤치마크 결과는 다음 환경에서 측정되었다.

| 항목    | 값                                           |
| ------- | -------------------------------------------- |
| Node.js | v24.16.0                                     |
| V8      | 13.6.233.17-node.49                          |
| OS      | Linux 6.8.0-1030-azure (x64)                 |
| CPU     | AMD EPYC 7763 64-Core Processor (2코어 할당) |
| RAM     | 8GB                                          |
| 플랫폼  | GitHub Codespaces (basicLinux32gb)           |

독자의 환경에서 동일한 코드를 실행하면 절대적인 실행 시간은 다르게 나올 수 있다. 하지만 상대적인 비율(예: "Polymorphic이 Monomorphic보다 70% 느림")은 유사하게 나타날 수 있을 것이다. 벤치마크의 목적은 절대적인 수치보다 패턴 간의 상대적 성능 차이를 이해하는 것이므로, 환경이 다르더라도 학습에는 지장이 없다.

## 사전 준비

### GitHub CLI 설치

GitHub Codespaces를 CLI에서 사용하려면 GitHub CLI(gh)가 필요하다. macOS 사용자는 Homebrew로 설치할 수 있다.

```bash
brew install gh
```

Windows 사용자는 다음 명령어를 사용한다.

```bash
winget install --id GitHub.cli
```

### GitHub 로그인 및 권한 부여

GitHub CLI를 처음 사용한다면 로그인이 필요하다.

```bash
gh auth login
```

브라우저가 열리면 GitHub 계정으로 로그인하고 권한을 승인한다. Codespaces 기능을 사용하려면 추가 권한이 필요할 수 있다. 다음 명령어로 codespace 스코프를 추가한다.

```bash
gh auth refresh -h github.com -s codespace
```

## Codespace 생성 및 접속

### Codespace 생성

다음 명령어로 새로운 Codespace를 생성한다. `basicLinux32gb` 머신 타입은 2코어 CPU와 8GB RAM을 제공한다.

```bash
gh codespace create --repo yceffort/nodejs-deep-dive-example --machine basicLinux32gb
```

명령어가 성공하면 `laughing-yodel-xv6r949rwqfp7pv`와 같은 형태의 Codespace 이름이 출력된다. 이 이름은 이후 SSH 접속과 삭제에 사용되므로 기억해두어야 한다.

### SSH 접속

생성된 Codespace에 SSH로 접속한다. `<codespace-name>` 부분을 실제 Codespace 이름으로 교체한다.

```bash
gh codespace ssh -c <codespace-name>
```

접속에 성공하면 Linux 터미널이 열린다. 기본 작업 디렉토리는 `/workspaces/nodejs-deep-dive-example`이다.

### Node.js 24 설치

Codespaces의 기본 Node.js 버전은 22.x이다. 이 책은 Node.js 24.16.0을 기준으로 작성되었으므로 nvm을 사용하여 해당 버전을 설치한다.

```bash
source /usr/local/share/nvm/nvm.sh
nvm install 24.16.0
nvm use 24.16.0
```

설치가 완료되면 버전을 확인한다.

```bash
node --version
# v24.16.0
```

## 예제 실행 방법

### 기본 실행

Codespace 내부에서 예제 파일을 실행한다. 책과 예제 파일의 실행 경로는 모두 `examples/chNN/...` 형태이므로, 이 저장소가 `examples`라는 이름으로 보이도록 링크를 만들고 그 상위 디렉토리에서 실행한다.

```bash
cd /workspaces
ln -s nodejs-deep-dive-example examples
node examples/ch01/1-1/1-1-16-mono-vs-poly-perf.js
```

실행 결과는 다음과 같이 출력된다.

```
=== Monomorphic vs Polymorphic 성능 비교 ===
Monomorphic (같은 히든 클래스): 117.14ms
Polymorphic (다른 히든 클래스): 199.89ms
성능 차이: Polymorphic이 71% 느림
```

### 외부 패키지가 필요한 예제

4.5절의 WebSocket 예제는 `ws` 패키지를 사용한다. 저장소 루트에서 한 번 설치한다.

```bash
cd /workspaces/nodejs-deep-dive-example
npm install
```

### V8 플래그와 함께 실행

V8 엔진의 내부 동작을 확인하려면 다양한 플래그를 사용한다.

**바이트코드 출력**

Ignition 인터프리터가 생성하는 바이트코드를 확인한다.

```bash
node --print-bytecode examples/ch01/1-1/1-1-15-bytecode-example.js
```

**최적화 및 디옵티마이제이션 추적**

TurboFan의 최적화 과정과 디옵티마이제이션 발생을 추적한다.

```bash
node --trace-opt --trace-deopt examples/ch01/1-1/1-1-12-lazy-deopt.js
```

**인라인 캐시 추적**

IC(Inline Cache)의 상태 변화를 추적한다.

```bash
node --log-ic examples/ch01/1-1/1-1-18-ic-invalidation.js
```

**V8 네이티브 문법 사용**

일부 예제는 `%HaveSameMap()`과 같은 V8 내부 함수를 사용한다. 이러한 예제를 실행하려면 `--allow-natives-syntax` 플래그가 필요하다.

```bash
node --allow-natives-syntax examples/ch01/1-1/1-1-18-ic-invalidation.js
```

## Codespace 관리

### 사용 중인 Codespace 목록 확인

```bash
gh codespace list
```

### Codespace 삭제

사용이 끝난 Codespace는 삭제하여 불필요한 리소스 사용을 방지한다.

```bash
gh codespace delete -c <codespace-name>
```

삭제 확인 메시지가 나타나면 `y`를 입력한다.

## 디렉토리 구조

```
examples/
├── README.md
├── scripts/
│   └── bench.sh              # 로컬 Docker 실행용 스크립트
├── ch01/
│   └── 1-1/
│       ├── 1-1-1-dynamic-typing.js
│       ├── 1-1-2-ast-simple-function.js
│       ├── 1-1-3-lazy-parsing.js
│       ├── 1-1-4-inlining-constant-folding.js
│       ├── 1-1-5-escape-analysis.js
│       ├── 1-1-6-rest-parameters.js
│       ├── 1-1-7-range-analysis.js
│       ├── 1-1-8-speculative-optimization.js
│       ├── 1-1-9-feedback-vector.js
│       ├── 1-1-10-deopt-trigger.js
│       ├── 1-1-11-eager-deopt.js
│       ├── 1-1-12-lazy-deopt.js
│       ├── 1-1-13-hidden-class-sharing.js
│       ├── 1-1-14-transition-chain.js
│       ├── 1-1-15-bytecode-example.js
│       ├── 1-1-16-mono-vs-poly-perf.js
│       ├── 1-1-17-ic-states.js
│       ├── 1-1-18-ic-invalidation.js
│       └── 1-1-19-map-vs-object.js
├── ch02/
│   └── ...
└── ...
```

## 파일명 규칙

예제 파일명은 `{파트번호}-{장번호}-{순번}-{설명}.js` 형식을 따른다.

- `1-1-1-dynamic-typing.js`: 파트1, 1장, 1번 예제, 동적 타입 소개
- `1-1-11-eager-deopt.js`: 파트1, 1장, 11번 예제, eager 디옵티마이제이션 관련
- `1-1-16-mono-vs-poly-perf.js`: 파트1, 1장, 16번 예제, Monomorphic vs Polymorphic 성능 비교

파일명만으로 어떤 장의 어떤 주제를 다루는 예제인지 파악할 수 있도록 구성했다.

## 로컬 실행 (참고)

GitHub Codespaces 대신 로컬 환경에서 실행하고 싶다면 Docker를 사용할 수 있다. `scripts/bench.sh` 스크립트는 Rancher Desktop이나 Docker Desktop 환경에서 Alpine Linux 컨테이너를 통해 예제를 실행한다. 저장소를 `examples`라는 이름으로 받은 뒤 그 상위 디렉토리에서 실행한다.

```bash
git clone https://github.com/yceffort/nodejs-deep-dive-example.git examples
./examples/scripts/bench.sh examples/ch01/1-1/1-1-16-mono-vs-poly-perf.js
```

단, Apple Silicon(M1/M2/M3) Mac에서는 x86_64 에뮬레이션으로 인해 벤치마크 수치가 불안정하게 나올 수 있다. 정확한 성능 측정이 필요하다면 GitHub Codespaces 사용을 권장한다.
