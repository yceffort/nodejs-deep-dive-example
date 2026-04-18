# Ch9.2 Lambda 검증 프로젝트

이 디렉토리는 _Node.js Deep Dive_ 9.2 "서버리스 환경의 Node.js" 챕터 본문에서 측정·인용하는 동작들(Init Duration, `callbackWaitsForEmptyEventLoop`, Warm Start의 컨텍스트 재사용 등)을 실제 AWS Lambda에 배포해 검증하기 위한 SAM 프로젝트다.

> **이 프로젝트를 배포하지 않아도 책 본문은 그대로 읽을 수 있다.** AWS 환경을 직접 만져 보고 싶거나, 본문에 인용된 CloudWatch 로그·숫자를 자기 환경에서 재현하고 싶을 때만 따라가면 된다.

---

## 1. 프로젝트가 정의하는 함수

`template.yaml`이 정의하는 Lambda 함수와 본문 매핑은 다음과 같다.

| 함수 ID            | 함수 이름                                       | 본문 절               | 런타임          | 검증 내용                                                       |
| ---------------- | ------------------------------------------- | ------------------ | ------------ | ----------------------------------------------------------- |
| `InitTraceFn`    | `nodejs-deep-dive-ch9-2-init-trace`          | 9.2.2 Cold Start    | `nodejs24.x` | `Init Duration`과 단계별 import 비용 측정                     |
| `HandleProbeFn`  | `nodejs-deep-dive-ch9-2-handle-probe`        | 9.2.3.4 활성 핸들 진단 | `nodejs24.x` | `getActiveResourcesInfo()` 출력으로 frozen handle 관찰     |
| `LeakCallbackFn` | `nodejs-deep-dive-ch9-2-leak-callback`       | 9.2.3.2 callback timeout | `nodejs22.x`* | callback 핸들러 + leak로 인한 timeout 시연                   |

> \* `LeakCallbackFn`만 `nodejs22.x`로 강제. AWS Lambda Node.js 24.x 런타임은 callback 스타일 핸들러를 제거했기 때문이다.

---

## 2. 사전 준비

### 2.1 AWS 계정과 IAM 사용자 만들기

1. **AWS 계정**이 없다면 <https://aws.amazon.com/ko/> 에서 가입한다. 신용카드 등록이 필요하지만, 이 프로젝트는 프리 티어 한도 안에서 끝난다(자세한 내용은 §6 비용 안내 참고).
2. AWS Management Console에 로그인 → 검색창에 **IAM** 입력 → IAM 콘솔 진입.
3. 좌측 메뉴 **Users** → **Create user** 버튼 클릭.
   - User name 예: `nodejs-deep-dive-deployer`
   - **"Provide user access to the AWS Management Console"** 체크는 해제 (CLI 전용)
   - **Next** 클릭.
4. **Permissions options**에서 **"Attach policies directly"** 선택 → 정책 목록에서 **`AdministratorAccess`** 체크.
   - 학습용이므로 단순화를 위해 Administrator를 부여한다. 운영 환경에서는 필요한 권한만 좁혀 부여해야 한다.
   - **Next** → **Create user**.
5. 생성된 사용자를 클릭 → **Security credentials** 탭 → **Access keys** 섹션의 **Create access key**.
   - Use case: **"Command Line Interface (CLI)"** 선택 → 확인 체크 → **Next** → **Create access key**.
   - 표시되는 **Access key ID**와 **Secret access key**를 안전한 곳에 메모. 이후에는 다시 표시되지 않으며, 잃어버리면 재발급해야 한다.

> ⚠️ 루트 계정으로 직접 배포하지 말 것. 키 유출 시 피해 범위가 크다. 위 절차로 만든 IAM 사용자 키를 사용한다.

### 2.2 도구 설치 (macOS 기준)

```bash
brew install awscli aws-sam-cli node
```

설치 확인:

```bash
aws --version       # aws-cli/2.x ...
sam --version       # SAM CLI, version 1.x
node --version      # v24.x 이상이면 OK (로컬에서 npm install용)
```

### 2.3 자격 증명 등록

```bash
aws configure
```

대화형으로 다음을 입력한다.

```
AWS Access Key ID [None]:     <2.1에서 메모한 Access Key ID>
AWS Secret Access Key [None]: <2.1에서 메모한 Secret access key>
Default region name [None]:   ap-northeast-2     # 서울
Default output format [None]: json
```

검증:

```bash
aws sts get-caller-identity
```

`Account` 필드에 자기 계정 번호, `Arn` 필드에 `arn:aws:iam::.../nodejs-deep-dive-deployer` 형태가 출력되면 성공.

---

## 3. 배포

```bash
cd examples/part9/9-2
npm install
bash scripts/deploy.sh
```

내부적으로 `sam build`(번들링과 의존성 설치)와 `sam deploy`(CloudFormation 스택 배포)가 차례로 실행된다. 첫 배포 시 `samconfig.toml`에 정의된 기본값(스택 이름 `nodejs-deep-dive-ch9-2`, 리전 `ap-northeast-2`(서울))이 사용된다.

다른 리전에 배포하고 싶다면 `samconfig.toml`의 `region` 값을 바꾸거나 한 번만 다음과 같이 실행한다.

```bash
bash scripts/deploy.sh --guided
```

이 모드는 대화형으로 모든 옵션을 다시 묻고 답변을 `samconfig.toml`에 저장한다.

---

## 4. 실행과 관찰

### 4.1 함수 한 번 호출하고 그 호출의 로그 보기

```bash
bash scripts/invoke.sh InitTraceFn
```

`sam remote invoke`가 실행되어 함수 호출 결과와 함께 그 invocation의 CloudWatch 로그가 콘솔로 스트리밍된다. 출력 끝부분에 다음과 같은 REPORT 줄이 보이면 성공이다.

```
REPORT RequestId: ...   Duration: 35.42 ms  Billed Duration: 36 ms  Memory Size: 512 MB  Max Memory Used: 95 MB  Init Duration: 287.13 ms
```

`Init Duration` 필드가 본문 9.2.2.1에서 설명한 Init phase 전체 소요 시간이다. 또한 함수 본문이 찍는 `init-trace` JSON 한 줄도 함께 보인다. 어느 import가 가장 무거웠는지 그 줄에서 확인할 수 있다.

### 4.2 Cold Start를 강제로 만들기

같은 함수를 연속 호출하면 두 번째부터는 Warm Start이므로 `Init Duration`이 찍히지 않는다. Cold Start를 다시 보고 싶으면 다음 스크립트로 환경 변수를 한 번 갱신한다. 환경 변수가 바뀌면 Lambda는 새 execution environment를 띄우므로, 그 직후의 첫 호출이 Cold Start가 된다.

```bash
bash scripts/refresh-cold.sh
```

그 후 다시 `bash scripts/invoke.sh InitTraceFn`을 실행하면 `Init Duration`이 다시 찍힌다.

### 4.3 로그를 계속 따라 보기 (콘솔 또는 CLI)

```bash
bash scripts/logs.sh InitTraceFn
```

`sam logs --tail`이 실행되어 새 호출이 들어올 때마다 로그가 콘솔로 흘러나온다. AWS 콘솔에서도 동일한 로그를 볼 수 있다.

- AWS Console → Lambda → Functions → `nodejs-deep-dive-ch9-2-init-trace` → Monitor → **View CloudWatch logs**
- 또는 CloudWatch → Log groups → `/aws/lambda/nodejs-deep-dive-ch9-2-init-trace`

---

## 5. 정리

테스트가 끝나면 **반드시** 다음을 실행한다. 안 그러면 함수와 로그 그룹이 그대로 남고, 이후 누군가 또는 무언가가 호출할 때마다 비용이 누적될 수 있다.

```bash
bash scripts/cleanup.sh
```

내부적으로 `sam delete`가 실행되어 CloudFormation 스택과 그 안의 함수, IAM 역할, 로그 그룹, S3에 올라간 배포 아티팩트까지 모두 제거된다. 콘솔에서도 CloudFormation → Stacks → `nodejs-deep-dive-ch9-2` → Delete로 같은 작업을 할 수 있다.

---

## 6. 비용 안내

이 프로젝트의 모든 검증은 AWS 프리 티어 한도 안에서 끝난다.

- **Lambda**: 월 1,000,000 invocation, 400,000 GB-초 무료. 본문 검증은 수백 회 호출에 그친다.
- **CloudWatch Logs**: 월 5GB 수집 무료. 검증 로그는 KB 단위.
- **S3**: SAM 배포 아티팩트가 잠시 올라가지만 GB 미만이며, `sam delete` 시 함께 삭제된다.

실질 비용은 0이지만, **§5 정리 단계를 반드시 실행**해 잠재적 누적 호출을 차단할 것.

---

## 7. Lambda 런타임 버전 안내

이 프로젝트는 `nodejs24.x` 관리형 런타임을 사용한다. 책 본문이 기준으로 삼는 Node.js 24.13.0과 동일한 메이저 라인이라 검증 결과를 본문에 그대로 인용할 수 있다. AWS Lambda가 `nodejs24.x`를 정식 지원함은 [Lambda 런타임 공식 문서](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html)에서 확인할 수 있다.

만약 더 이전 LTS(`nodejs22.x` 등)에서 동작 차이를 비교하고 싶다면 `template.yaml`의 `Runtime` 한 줄만 바꿔서 다시 배포하면 된다.

---

## 8. 디렉토리 구조

```
examples/part9/9-2/
├── README.md                  # 이 파일
├── template.yaml              # SAM 템플릿: 함수 정의
├── samconfig.toml             # 배포 기본값 (스택명, 리전)
├── package.json               # 핸들러 의존성
├── .gitignore
├── .npmignore                 # 패키지 슬림화 (scripts/, README 등 제외)
├── 9-2-2-init-trace.js        # 9.2.2 Cold Start 단계 측정
├── 9-2-3-handle-probe.js      # 9.2.3.4 활성 핸들 진단
├── 9-2-3-leak-callback.js     # 9.2.3.2 callback timeout 시연
└── scripts/
    ├── deploy.sh              # sam build && sam deploy
    ├── invoke.sh              # sam remote invoke
    ├── logs.sh                # sam logs --tail
    ├── refresh-cold.sh        # 환경 변수 갱신으로 Cold Start 강제
    └── cleanup.sh             # sam delete
```

9.2.4 등 다음 절을 작성하면서 핸들러 파일과 `template.yaml`의 함수 정의가 점진적으로 추가된다.
