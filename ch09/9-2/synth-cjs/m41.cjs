const NAME = 'module-41'
const VALUE = 41
const TABLE = [41, 41*2, 41*3, 41*4, 41*5]

class Helper {
  constructor() { this.id = 41 }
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
