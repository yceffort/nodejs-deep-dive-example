const NAME = 'module-33'
const VALUE = 33
const TABLE = [33, 33*2, 33*3, 33*4, 33*5]

class Helper {
  constructor() { this.id = 33 }
  doSomething(input) { return `${NAME}:${input}` }
  combine(a, b) { return a + b + VALUE }
  describe() { return { name: NAME, value: VALUE, table: TABLE } }
}

function compute(x) {
  let r = x
  for (let k = 0; k < 5; k++) r = r * VALUE + k
  return r
}

module.exports = { NAME, VALUE, TABLE, Helper, compute, default: new Helper() }
