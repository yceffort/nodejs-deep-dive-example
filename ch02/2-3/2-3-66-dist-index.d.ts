// dist/index.d.ts
export function getInstance(): Instance
export class ValidationError extends Error {
  field: string
  constructor(message: string, field: string)
}

interface Instance {
  id: number
  createdAt: Date
}