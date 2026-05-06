/**
 * 예제 2.2.19 Module Record 내용 (개념적 표현)
 * 실행: node examples/part2/2-2/2-2-19-module-record.js
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo Module Record의 내부 슬롯 표기를 보여주는 의사코드
 */
// examples/part2/2-2/2-2-19-module-record.js
// Module Record (개념적 표현)
{
  [[RequestedModules]]: ['node:fs/promises', './2-2-19-module-record-config.cjs', './2-2-19-module-record-utils.cjs'],

  [[ImportEntries]]: [
    { ModuleRequest: 'node:fs/promises', ImportName: 'readFile', LocalName: 'readFile' },
    { ModuleRequest: './2-2-19-module-record-config.cjs', ImportName: 'default', LocalName: 'config' }
  ],

  [[LocalExportEntries]]: [
    { ExportName: 'loadData', LocalName: 'loadData' }
  ],

  [[IndirectExportEntries]]: [
    { ModuleRequest: './2-2-19-module-record-config.cjs', ImportName: 'default', ExportName: 'appConfig' }
  ],

  [[StarExportEntries]]: [
    { ModuleRequest: './2-2-19-module-record-utils.cjs' }
  ]
}
