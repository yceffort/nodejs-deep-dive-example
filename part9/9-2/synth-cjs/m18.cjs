const NAME = 'module-18'
const VALUE = 18
const TABLE = [18, 18*2, 18*3, 18*4, 18*5]

class Helper {
  constructor() { this.id = 18 }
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
