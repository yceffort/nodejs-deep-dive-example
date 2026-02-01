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

const pixels = new Uint8ClampedArray([100, 150, 200, 255]); // RGBA
adjustBrightness(pixels, 2);
console.log(pixels); // Uint8ClampedArray(4) [200, 255, 255, 255]
// 150*2=300 → 255로 클램핑, 200*2=400 → 255로 클램핑
