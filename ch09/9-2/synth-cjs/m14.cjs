const NAME = 'module-14'
const VALUE = 14
const TABLE = [14, 14*2, 14*3, 14*4, 14*5]

class Helper {
  constructor() { this.id = 14 }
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
