const NAME = 'module-27'
const VALUE = 27
const TABLE = [27, 27*2, 27*3, 27*4, 27*5]

class Helper {
  constructor() { this.id = 27 }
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
