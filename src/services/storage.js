// 本机存储与接口约定：仅保存虚构演示状态，刷新或失败时回退内存态。
// 约定：请求成功返回 { ok: true, data }，失败返回 { ok: false, error: { type, message } }。
// 与上游 prototype/js/services/mockApi.js 的返回结构一致。

const PREFIX = 'mixclass-web:'

export function loadLocal(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveLocal(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeLocal(key) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    /* 忽略存储限制 */
  }
}

export function ok(data) {
  return { ok: true, data }
}

export function fail(type, message, details) {
  return { ok: false, error: { type, message, details } }
}

// 模拟异步接口，保持与上游一致的 Promise 调用方式
export function mockRequest(handler) {
  return new Promise((resolve) => {
    setTimeout(() => {
      try {
        resolve(handler())
      } catch (e) {
        resolve(fail('INTERNAL', '暂时无法完成操作。', String(e?.message || e)))
      }
    }, 0)
  })
}
