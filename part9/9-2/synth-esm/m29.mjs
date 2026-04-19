export const NAME = 'module-29'
export const VALUE = 29
export const TABLE = [29, 29*2, 29*3, 29*4, 29*5]

export class Helper {
  constructor() { this.id = 29 }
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
