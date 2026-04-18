#!/usr/bin/env bash
# 함수를 호출하고 그 호출의 로그를 그대로 콘솔에 스트리밍한다.
#
# Usage:
#   bash scripts/invoke.sh                   # 기본: InitTraceFn
#   bash scripts/invoke.sh InitTraceFn
set -euo pipefail
cd "$(dirname "$0")/.."

FUNCTION="${1:-InitTraceFn}"
sam remote invoke "$FUNCTION" --stack-name nodejs-deep-dive-ch9-2 --region ap-northeast-2
