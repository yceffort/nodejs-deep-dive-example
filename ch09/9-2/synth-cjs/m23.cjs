const NAME = 'module-23'
const VALUE = 23
const TABLE = [23, 23*2, 23*3, 23*4, 23*5]

class Helper {
  constructor() { this.id = 23 }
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
