const NAME = 'module-22'
const VALUE = 22
const TABLE = [22, 22*2, 22*3, 22*4, 22*5]

class Helper {
  constructor() { this.id = 22 }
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
