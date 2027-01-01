const Module = require('node:module')
const { dirname } = require('node:path')

if (process.env.OMGITHUB_CAPTURE_WEB_DIR || process.env.OPENCODE_WEB_DIR) {
  const daemon = process.argv[1]?.endsWith('cliDaemon.js')
  function attach(core) {
    try {
      require('./wip-screenshots.cjs').instrument(core, {
        ...process.env, OMGITHUB_BROWSER_SESSION: daemon ? process.argv[2] || '' : process.env.OMGITHUB_BROWSER_SESSION || ''
      })
    } catch (error) { console.error('WIP screenshot instrumentation unavailable:', error.message) }
  }

  if (daemon) {
    // The CLI daemon imports its internal bundle directly, bypassing index.js.
    try { attach(require(require.resolve('playwright-core', { paths: [dirname(process.argv[1]), __dirname] }))) }
    catch (error) { console.error('WIP screenshot instrumentation unavailable:', error.message) }
  } else {
    // Both ESM and require() enter playwright-core through its CommonJS index.
    // Instrument the copy actually used, without loading Playwright in every Node tool.
    const load = Module._extensions['.js']
    Module._extensions['.js'] = function (mod, filename) {
      load(mod, filename)
      if (filename.endsWith('/playwright-core/index.js')) attach(mod.exports)
    }
  }
}
