export const NAME = 'module-19'
export const VALUE = 19
export const TABLE = [19, 19*2, 19*3, 19*4, 19*5]

export class Helper {
  constructor() { this.id = 19 }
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
