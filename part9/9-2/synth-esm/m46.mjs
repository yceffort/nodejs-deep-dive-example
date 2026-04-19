export const NAME = 'module-46'
export const VALUE = 46
export const TABLE = [46, 46*2, 46*3, 46*4, 46*5]

export class Helper {
  constructor() { this.id = 46 }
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
