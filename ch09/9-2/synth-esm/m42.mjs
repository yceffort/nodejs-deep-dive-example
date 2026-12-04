export const NAME = 'module-42'
export const VALUE = 42
export const TABLE = [42, 42*2, 42*3, 42*4, 42*5]

export class Helper {
  constructor() { this.id = 42 }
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
