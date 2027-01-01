// Runs inside the page before its scripts. A heavy 3D game can freeze a page on two CPUs without a
// graphics card. After a slow animation frame, the next one waits twice as long as the frame took
// (at most 30 s). Drawing starts once the page has loaded: a first frame can take longer than the whole
// page load and would block it. __omgithubHoldFrames(true) stops drawing and waits for the queued graphics work,
// so a screenshot has nothing to wait for. Pages that draw quickly are not slowed down.
export function paceFrames() {
  const request = window.requestAnimationFrame.bind(window), cancel = window.cancelAnimationFrame.bind(window)
  const pending = new Map(), contexts = new Set(), held = new Set()
  let count = 0, gap = 0, holding = document.readyState !== 'complete'
  const getContext = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (...args) {
    const webgl = /webgl/.test(String(args[0]))
    // Smoothing edges multiplies the work of every software-drawn frame.
    if (webgl) args[1] = { ...args[1], antialias: false }
    const context = getContext.apply(this, args)
    if (context && webgl) contexts.add(context)
    return context
  }
  const gpu = navigator.gpu, requestAdapter = gpu?.requestAdapter
  if (requestAdapter) gpu.requestAdapter = (...args) => { window.__omgithubWebGpu = true; return requestAdapter.apply(gpu, args) }
  // Reading one pixel returns only after everything drawn before it is finished.
  const settle = () => { for (const gl of contexts) try { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)) } catch { contexts.delete(gl) } }
  window.__omgithubHoldFrames = on => {
    holding = on
    if (on) return settle()
    for (const draw of held) draw()
    held.clear()
  }
  if (holding) window.addEventListener('load', () => setTimeout(() => window.__omgithubHoldFrames(false), 0), { once: true })
  window.requestAnimationFrame = callback => {
    const id = ++count
    const draw = () => holding ? (held.add(draw), pending.set(id, { draw })) : pending.set(id, { frame: request(time => {
      if (holding) return draw()
      pending.delete(id)
      const started = performance.now()
      try { callback(time) } finally {
        // Graphics work runs in another process: without waiting for it, slow frames look fast and pile up.
        settle()
        const took = performance.now() - started
        gap = took > 100 ? Math.min(30000, took * 2) : 0
      }
    }) })
    if (gap) pending.set(id, { timer: setTimeout(draw, gap) })
    else draw()
    return id
  }
  window.cancelAnimationFrame = id => {
    const entry = pending.get(id)
    if (!entry) return
    clearTimeout(entry.timer)
    if (entry.frame) cancel(entry.frame)
    if (entry.draw) held.delete(entry.draw)
    pending.delete(id)
  }
}
