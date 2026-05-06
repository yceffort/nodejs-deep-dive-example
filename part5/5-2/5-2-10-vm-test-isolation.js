/**
 * vm 모듈을 이용한 테스트 격리 패턴
 *
 * 실행: node examples/part5/5-2/5-2-10-vm-test-isolation.js
 */
import vm from 'node:vm'

// Jest가 사용하는 패턴의 단순화 버전
// 각 테스트 파일마다 독립적인 전역 환경을 제공한다
function createTestEnvironment() {
  const context = vm.createContext({
    console,
    setTimeout,
    clearTimeout,
    // 테스트 도구를 주입한다
    describe: (name, fn) => {
      console.log(`  Suite: ${name}`)
      fn()
    },
    it: (name, fn) => {
      try {
        fn()
        console.log(`    PASS ${name}`)
      } catch (e) {
        console.log(`    FAIL ${name}: ${e.message}`)
      }
    },
    expect: (val) => ({
      toBe: (expected) => {
        if (val !== expected) throw new Error(`Expected ${expected}, got ${val}`)
      },
    }),
  })
  return context
}

// 테스트 파일 A와 B가 같은 이름의 전역 변수를 선언해도 충돌하지 않는다
const testA = `
  var config = { timeout: 1000 };
  describe('테스트 A', () => {
    it('config.timeout이 1000이다', () => {
      expect(config.timeout).toBe(1000);
    });
  });
`

const testB = `
  var config = { timeout: 5000 };
  describe('테스트 B', () => {
    it('config.timeout이 5000이다', () => {
      expect(config.timeout).toBe(5000);
    });
  });
`

vm.runInContext(testA, createTestEnvironment())
vm.runInContext(testB, createTestEnvironment())

// 두 테스트 모두 통과한다: 각자의 config가 서로 간섭하지 않는다
