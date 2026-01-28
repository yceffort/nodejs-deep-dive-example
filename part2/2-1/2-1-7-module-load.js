/**
 * 예제 2.1.7 Module._load()의 핵심 로직 (단순화)
 * 실행: node examples/part2/2-1/2-1-7-module-load.js
 */
// examples/part2/2-1/2-1-7-module-load.js
function Module(filename, parent) {
  this.filename = filename
  this.parent = parent
  this.exports = {}
}

Module._cache = {}
Module._resolveFilename = () => 'mock.js'

const BuiltinModule = {
  canBeRequiredByUsers: () => false,
  compileForPublicLoader: () => ({})
}

Module._load = function(request, parent, isMain) {
  // 1. 경로 해석
  const filename = Module._resolveFilename(request, parent, isMain);

  // 2. 캐시 확인
  const cachedModule = Module._cache[filename];
  if (cachedModule !== undefined) {
    return cachedModule.exports;
  }

  // 3. 내장 모듈 확인
  if (BuiltinModule.canBeRequiredByUsers(filename)) {
    return BuiltinModule.compileForPublicLoader(filename);
  }

  // 4. 새 모듈 인스턴스 생성
  const module = new Module(filename, parent);

  // 5. 캐시에 등록 (로드 전에!)
  Module._cache[filename] = module;

  // 6. 모듈 로드 실행
  let threw = true;
  try {
    module.load(filename);
    threw = false;
  } finally {
    if (threw) {
      delete Module._cache[filename];
    }
  }

  // 7. exports 반환
  return module.exports;
};
