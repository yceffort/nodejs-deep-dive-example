#!/usr/bin/env bash
# 배포된 모든 리소스(함수, IAM 역할, 로그 그룹, S3 아티팩트)를 제거한다.
# 검증이 끝나면 반드시 실행할 것.
set -euo pipefail
cd "$(dirname "$0")/.."

sam delete --stack-name nodejs-deep-dive-ch9-2 --region ap-northeast-2 --no-prompts
