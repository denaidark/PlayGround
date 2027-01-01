import { readFileSync, writeFileSync, renameSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
// V2 emits timestamped session.* events. The CLI independently projects
// completed parts to JSONL even if the lifecycle event stream disconnects.
export function activityRecorder(dir, source, now = Date.now) {
  const cli = source === 'cli'
  const file = join(dir, cli ? 'cli-activity.json' : 'runner-activity.json')
  let last = 0
  return (row, sessionID) => {
    if (!sessionID || (cli ? row.sessionID : row.data?.sessionID) !== sessionID) return
    if (cli) {
      if (!/^(step_start|step_finish|tool_use|text|reasoning)$/.test(row.type) || row.part?.sessionID !== sessionID) return
    } else if (!/^session\.(execution\.(started|succeeded)|step\.(started|first-token|streamed|ended)|(?:reasoning|text|tool\.input)\.(started|delta|ended)|tool\.(called|progress|success|failed))$/.test(row.type)) return
    const at = cli ? row.timestamp : row.created
    if (!Number.isSafeInteger(at) || at <= last || at > now()) return
    const tmp = file + '.tmp'
    writeFileSync(tmp, JSON.stringify({ at, sessionID }))
    renameSync(tmp, file)
    last = at
  }
}

export function lastRunnerWork(dir, last, now) {
  let main
  try { main = readFileSync(join(dir, 'checkpoint-session-id'), 'utf8').trim() } catch {}
  for (const file of ['runner-activity.json', 'cli-activity.json', 'delivery-activity.json']) {
    try {
      const { at, sessionID } = JSON.parse(readFileSync(join(dir, file), 'utf8'))
      if ((!sessionID || sessionID === main) && Number.isSafeInteger(at) && at <= now) last = Math.max(last, at)
    } catch {}
  }
  return last
}

export function runnerDeadline({ started, lastActivity, now, idleMs = 3600000, maxMs = 18000000 }) {
  return now - started >= maxMs ? 'Reached five-hour runner limit.' : now - lastActivity >= idleMs ? 'Stopped after one hour without OpenCode activity.' : null
}
export async function watchRunner(mode, { env = process.env, now = Date.now, pause = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  const dir = env.OPENCODE_WEB_DIR
  const start = Number(env.JOB_STARTED_AT) * 1000 || now()
  let last = start, delivery = ''
  while (true) {
    last = lastRunnerWork(dir, last, now())
    // Publication starts the preview hour, once per completed generation.
    if (mode === 'preview') try {
      const status = JSON.parse(readFileSync(join(dir, 'deployment-status.json'), 'utf8'))
      const key = `${status.generation}:${status.state}`
      if (status.state === 'ready' && key !== delivery) {
        const at = Date.parse(status.updated_at)
        if (at <= now()) last = Math.max(last, at)
        delivery = key
      }
    } catch {}
    try {
      const stopped = JSON.parse(readFileSync(join(dir, 'runner-stop.json'), 'utf8'))
      if (mode === 'build') throw new Error(stopped.reason)
      return stopped.reason
    } catch (error) { if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error }
    const reason = runnerDeadline({ started: start, lastActivity: last, now: now() })
    if (reason) {
      writeFileSync(join(dir, 'runner-stop.json'), JSON.stringify({ reason, at: new Date(now()).toISOString() }))
      console.log(reason)
      if (mode === 'build') {
        for (const file of ['opencode-run.pid', 'lifecycle.pid']) try {
          const pid = Number(readFileSync(join(dir, file), 'utf8').trim())
          if (Number.isSafeInteger(pid) && pid > 1) process.kill(pid, 'SIGTERM')
        } catch {}
        throw new Error(reason)
      }
      return reason
    }
    if (mode === 'build') try { readFileSync(join(dir, 'opencode-run.exit')); return } catch {}
    await pause(10000)
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await watchRunner(process.argv[2] || 'build')
