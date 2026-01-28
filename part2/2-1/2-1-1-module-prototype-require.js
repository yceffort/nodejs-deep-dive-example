/**
 * 예제 2.1.1 Module.prototype.require의 실제 구현
 * 실행: node examples/part2/2-1/2-1-1-module-prototype-require.js
 */
// examples/part2/2-1/2-1-1-module-prototype-require.js
class ERR_INVALID_ARG_VALUE extends Error {}
const Module = function() {}
let requireDepth = 0
const validateString = () => {}
Module._load = () => ({})

Module.prototype.require = function(id) {
  validateString(id, 'id');
  if (id === '') {
    throw new ERR_INVALID_ARG_VALUE('id', id,
      'must be a non-empty string');
  }
  requireDepth++;
  try {
    return Module._load(id, this, /* isMain */ false);
  } finally {
    requireDepth--;
  }
};
