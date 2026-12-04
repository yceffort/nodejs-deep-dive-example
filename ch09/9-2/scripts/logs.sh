#!/usr/bin/env bash
# 함수의 CloudWatch 로그를 실시간으로 따라 본다.
# 새 호출이 들어올 때마다 REPORT 줄이 함께 출력된다.
#
# Usage:
#   bash scripts/logs.sh                   # 기본: InitTraceFn
#   bash scripts/logs.sh InitTraceFn
set -euo pipefail
cd "$(dirname "$0")/.."

FUNCTION="${1:-InitTraceFn}"
sam logs --name "$FUNCTION" --stack-name nodejs-deep-dive-ch9-2 --region ap-northeast-2 --tail
