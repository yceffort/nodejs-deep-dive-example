#!/bin/bash

# Node.js 예제를 Alpine Linux 환경에서 실행하는 스크립트
# 사용법: ./examples/scripts/bench.sh [node-flags] <file.js>

set -e

IMAGE="node:24.16.0-alpine"
PLATFORM="linux/amd64"

# 프로젝트 루트 디렉토리 찾기
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

# TTY 여부에 따라 옵션 설정
if [ -t 0 ]; then
  TTY_FLAG="-it"
else
  TTY_FLAG="-i"
fi

docker run --rm $TTY_FLAG \
  --platform "$PLATFORM" \
  -v "$PROJECT_ROOT":/app \
  -w /app \
  "$IMAGE" \
  node "$@"
