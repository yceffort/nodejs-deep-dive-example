export const NAME = 'module-20'
export const VALUE = 20
export const TABLE = [20, 20*2, 20*3, 20*4, 20*5]

export class Helper {
  constructor() { this.id = 20 }
  doSomething(input) { return `${NAME}:${input}` }
  combine(a, b) { return a + b + VALUE }
  describe() { return { name: NAME, value: VALUE, table: TABLE } }
}

export function compute(x) {
  let r = x
  for (let k = 0; k < 5; k++) r = r * VALUE + k
  return r
}

export default new Helper()
