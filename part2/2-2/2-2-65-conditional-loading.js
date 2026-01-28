/**
 * 예제 2.2.65 조건부 로딩 패턴
 * 실행: node examples/part2/2-2/2-2-65-conditional-loading.js
 */
// examples/part2/2-2/2-2-65-conditional-loading.js
// 환경에 따른 로거 선택
async function getLogger() {
  if (process.env.NODE_ENV === 'production') {
    const { Logger } = await import('./2-2-65-conditional-loading-prod-logger.mjs')
    return new Logger({ level: 'error' })
  } else {
    const { Logger } = await import('./2-2-65-conditional-loading-dev-logger.mjs')
    return new Logger({ level: 'debug', colorize: true })
  }
}

// 기능 플래그에 따른 로딩
async function loadFeature(featureName) {
  const features = await import('./2-2-65-conditional-loading-feature-flags.mjs')

  if (features.isEnabled(featureName)) {
    const feature = await import(`./features/${featureName}.js`)
    return feature.default
  }
  return null
}
