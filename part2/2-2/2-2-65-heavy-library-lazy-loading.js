/**
 * 예제 2.2.65 무거운 라이브러리 지연 로딩
 * 실행: node examples/part2/2-2/2-2-65-heavy-library-lazy-loading.js
 */
// examples/part2/2-2/2-2-65-heavy-library-lazy-loading.js
// 무거운 라이브러리 지연 로딩
async function processImage(imagePath) {
  // sharp는 네이티브 바인딩을 포함한 무거운 라이브러리
  // 이미지 처리가 필요할 때만 로드
  const sharp = (await import('sharp')).default

  return sharp(imagePath)
    .resize(800, 600)
    .toBuffer()
}

// 서버 시작은 빠르게, 이미지 처리 요청이 올 때 sharp 로드
