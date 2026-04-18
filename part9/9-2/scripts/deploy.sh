#!/usr/bin/env bash
# 9-2 SAM 프로젝트 빌드 및 배포
#
# 첫 실행 시: bash scripts/deploy.sh --guided
# 이후:      bash scripts/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."

sam build
sam deploy "$@"
