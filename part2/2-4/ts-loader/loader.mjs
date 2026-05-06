// loader.mjs
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import { transform } from 'esbuild'

const tsExtensions = ['.ts', '.tsx', '.mts', '.cts']

export async function resolve(specifier, context, nextResolve) {
  if (tsExtensions.some(ext => specifier.endsWith(ext))) {
    return nextResolve(specifier, context)
  }

  if (!specifier.startsWith('.') && !specifier.startsWith('/')) {
    return nextResolve(specifier, context)
  }

  if (!context.parentURL) {
    return nextResolve(specifier, context)
  }

  const parentPath = fileURLToPath(context.parentURL)
  const parentDir = path.dirname(parentPath)
  const absolutePath = path.resolve(parentDir, specifier)

  for (const ext of tsExtensions) {
    const fullPath = absolutePath + ext
    if (existsSync(fullPath)) {
      return {
        url: pathToFileURL(fullPath).href,
        shortCircuit: true
      }
    }
  }

  for (const ext of tsExtensions) {
    const indexPath = path.join(absolutePath, 'index' + ext)
    if (existsSync(indexPath)) {
      return {
        url: pathToFileURL(indexPath).href,
        shortCircuit: true
      }
    }
  }

  return nextResolve(specifier, context)
}

export async function load(url, context, nextLoad) {
  if (!tsExtensions.some(ext => url.endsWith(ext))) {
    return nextLoad(url, context)
  }

  if (!url.startsWith('file://')) {
    return nextLoad(url, context)
  }

  const filePath = fileURLToPath(url)
  const source = await readFile(filePath, 'utf8')

  let loader = 'ts'
  let format = 'esm'
  let nodeFormat = 'module'

  if (url.endsWith('.tsx')) {
    loader = 'tsx'
  } else if (url.endsWith('.cts')) {
    format = 'cjs'
    nodeFormat = 'commonjs'
  }

  const result = await transform(source, {
    loader,
    format,
    sourcemap: 'inline',
    sourcefile: filePath,
    target: 'node20'
  })

  return {
    format: nodeFormat,
    source: result.code,
    shortCircuit: true
  }
}
