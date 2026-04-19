export const NAME = 'module-22'
export const VALUE = 22
export const TABLE = [22, 22*2, 22*3, 22*4, 22*5]

export class Helper {
  constructor() { this.id = 22 }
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
