export const NAME = 'module-40'
export const VALUE = 40
export const TABLE = [40, 40*2, 40*3, 40*4, 40*5]

export class Helper {
  constructor() { this.id = 40 }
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
