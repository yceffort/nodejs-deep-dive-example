const NAME = 'module-24'
const VALUE = 24
const TABLE = [24, 24*2, 24*3, 24*4, 24*5]

class Helper {
  constructor() { this.id = 24 }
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
