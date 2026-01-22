/**
 * 예제 3.34 Uint8ClampedArray로 픽셀 처리
 * 실행: node examples/part3/3-2/3-2-34-uint8clampedarray-pixel.js
 */

// 이미지 밝기 조절 (간단한 예시)
function adjustBrightness(pixelData, factor) {
  // pixelData는 Uint8ClampedArray (RGBA 형식)
  for (let i = 0; i < pixelData.length; i += 4) {
    pixelData[i] = pixelData[i] * factor;     // R
    pixelData[i + 1] = pixelData[i + 1] * factor; // G
    pixelData[i + 2] = pixelData[i + 2] * factor; // B
    // A(알파)는 변경하지 않음
  }
  // Uint8ClampedArray이므로 255 초과 시 자동으로 255로 클램핑됨
}

// 테스트
const pixels = new Uint8ClampedArray([100, 150, 200, 255]); // RGBA
console.log('원본 픽셀:', pixels);

adjustBrightness(pixels, 2);
console.log('밝기 2배 후:', pixels);
// 100*2=200 (정상)
// 150*2=300 → 255로 클램핑
// 200*2=400 → 255로 클램핑
// 255 (알파, 변경 안 됨)

// 일반 Uint8Array와 비교
const regularPixels = new Uint8Array([100, 150, 200, 255]);
console.log('\n일반 Uint8Array (오버플로우 발생):');
console.log('원본:', [...regularPixels]);
for (let i = 0; i < regularPixels.length - 1; i++) {
  regularPixels[i] = regularPixels[i] * 2;
}
console.log('2배 후:', [...regularPixels]);
// 300 % 256 = 44, 400 % 256 = 144 (잘못된 값!)
