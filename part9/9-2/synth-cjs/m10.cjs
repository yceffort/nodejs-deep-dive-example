const NAME = 'module-10'
const VALUE = 10
const TABLE = [10, 10*2, 10*3, 10*4, 10*5]

class Helper {
  constructor() { this.id = 10 }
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
