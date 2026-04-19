const NAME = 'module-26'
const VALUE = 26
const TABLE = [26, 26*2, 26*3, 26*4, 26*5]

class Helper {
  constructor() { this.id = 26 }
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
