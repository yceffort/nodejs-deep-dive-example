/**
 * 예제 2.2.19 Module Record 내용 (개념적 표현)
 * 실행: node examples/part2/2-2/2-2-19-module-record.js
 */
// examples/part2/2-2/2-2-19-module-record.js
// Module Record (개념적 표현)
{
  [[RequestedModules]]: ['node:fs/promises', './2-2-19-module-record-config.js', './2-2-19-module-record-utils.js'],

  [[ImportEntries]]: [
    { ModuleRequest: 'node:fs/promises', ImportName: 'readFile', LocalName: 'readFile' },
    { ModuleRequest: './2-2-19-module-record-config.js', ImportName: 'default', LocalName: 'config' }
  ],

  [[LocalExportEntries]]: [
    { ExportName: 'loadData', LocalName: 'loadData' }
  ],

  [[IndirectExportEntries]]: [
    { ModuleRequest: './2-2-19-module-record-config.js', ImportName: 'default', ExportName: 'appConfig' }
  ],

  [[StarExportEntries]]: [
    { ModuleRequest: './2-2-19-module-record-utils.js' }
  ]
}
