#!/usr/bin/env bash
# Lambda 함수의 환경 변수를 한 번 갱신해 다음 호출이 강제로 Cold Start가 되도록 한다.
# 환경 변수 변경은 새 execution environment를 띄우게 만들기 때문이다.
#
# Usage:
#   bash scripts/refresh-cold.sh nodejs-deep-dive-ch9-2-init-trace
set -euo pipefail

FUNCTION_NAME="${1:-nodejs-deep-dive-ch9-2-init-trace}"

aws lambda update-function-configuration \
  --function-name "$FUNCTION_NAME" \
  --region ap-northeast-2 \
  --environment "Variables={REFRESH=$(date +%s)}" \
  --output text \
  --query 'LastUpdateStatus'

echo "Configuration update triggered. The next invocation will be a Cold Start."
