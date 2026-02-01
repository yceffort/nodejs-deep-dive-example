/**
 * 예제 3.6 객체 풀링 구현
 * 실행: node examples/part3/3-1/3-1-6-object-pool.js
 */

class VectorPool {
  constructor(size) {
    this.pool = [];
    for (let i = 0; i < size; i++) {
      this.pool.push({ x: 0, y: 0, z: 0, inUse: false });
    }
  }

  acquire() {
    for (const obj of this.pool) {
      if (!obj.inUse) {
        obj.inUse = true;
        obj.x = 0;
        obj.y = 0;
        obj.z = 0;
        return obj;
      }
    }
    const newObj = { x: 0, y: 0, z: 0, inUse: true };
    this.pool.push(newObj);
    return newObj;
  }

  release(obj) {
    obj.inUse = false;
  }
}

const pool = new VectorPool(1000);

function processVector() {
  const vec = pool.acquire();
  vec.x = Math.random() * 100;
  vec.y = Math.random() * 100;
  vec.z = Math.random() * 100;

  const result = vec.x + vec.y + vec.z;
  pool.release(vec);
  return result;
}
