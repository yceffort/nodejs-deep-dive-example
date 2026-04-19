const NAME = 'module-46'
const VALUE = 46
const TABLE = [46, 46*2, 46*3, 46*4, 46*5]

class Helper {
  constructor() { this.id = 46 }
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
