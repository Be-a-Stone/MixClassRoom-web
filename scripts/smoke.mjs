// 无头 Edge 冒烟检查：启动 vite preview，逐个路由打开并检查关键文本、控制台错误。
// 用法：node scripts/smoke.mjs
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const EDGE_CANDIDATES = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
]
const edge = EDGE_CANDIDATES.find((p) => existsSync(p))
if (!edge) {
  console.log('未找到 Edge/Chrome，跳过浏览器冒烟检查')
  process.exit(0)
}
if (!existsSync(join(root, 'dist/index.html'))) {
  console.error('未找到 dist/index.html，请先执行 npm run build')
  process.exit(1)
}

const port = 4173 + Math.floor(process.pid % 500)
const preview = spawn(
  process.execPath,
  [join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1'],
  { cwd: root, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env } },
)
const base = `http://127.0.0.1:${port}`

async function waitServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(base + '/')
      if (r.ok) return true
    } catch {
      /* 尚未就绪 */
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  return false
}

const profile = mkdtempSync(join(tmpdir(), 'mix-smoke-'))
let failures = 0
let passed = 0

function runEdge(url, extra = []) {
  return new Promise((resolve) => {
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--hide-scrollbars',
      '--disable-extensions',
      `--user-data-dir=${profile}`,
      '--virtual-time-budget=6000',
      '--dump-dom',
      ...extra,
      url,
    ]
    const p = spawn(edge, args, { stdio: ['ignore', 'pipe', 'pipe'] })
    let out = ''
    let err = ''
    p.stdout.on('data', (d) => (out += d))
    p.stderr.on('data', (d) => (err += d))
    const timer = setTimeout(() => {
      p.kill()
      resolve({ out, err, timeout: true })
    }, 30000)
    p.on('close', () => {
      clearTimeout(timer)
      resolve({ out, err, timeout: false })
    })
  })
}

// 用 CSS 选择器/文本做断言：DOM 字符串中必须包含的全部文本片段
const routes = [
  { path: '#/', name: '首页', needles: ['MixClassRoom', '四条路线', '十类图谱', '十章'] },
  { path: '#/features', name: '功能总览', needles: ['F01', 'F10', 'N01', '产品约束'] },
  { path: '#/demo', name: '功能演示', needles: ['全流程', '教师', '学生跟课', '完全自学', '知识共建'] },
  { path: '#/demo?chapter=6', name: '功能演示第6章', needles: ['课堂联动'] },
  { path: '#/gallery', name: '界面图册', needles: ['全部章节', '共'] },
  { path: '#/gallery?chapter=2', name: '界面图册第2章', needles: ['学情'] },
  { path: '#/classroom', name: '课堂控屏', needles: ['人物视线', '轴线规则', '教室大屏'] },
  { path: '#/graphs', name: '课程图谱', needles: ['十类图谱', '关系'] },
  { path: '#/about', name: '关于项目', needles: ['ben6byte/MixClassRoom', 'Vue 3'] },
]

const serverOk = await waitServer()
if (!serverOk) {
  console.error('vite preview 启动超时')
  preview.kill()
  process.exit(1)
}

for (const r of routes) {
  const url = `${base}/${r.path}`
  const { out, err, timeout } = await runEdge(url)
  const miss = r.needles.filter((n) => !out.includes(n))
  const errLines = err
    .split(/\r?\n/)
    .filter(
      (l) =>
        /error|uncaught|failed/i.test(l) &&
        !/DevTools|GPU|gpu|Blocked|Fontconfig|dbus|ssl|SSL/i.test(l) &&
        !/ERROR:components|ERROR:chrome\\browser|QQBrowser|named_mojo|pipe name|edge_china_browsers/i.test(l),
    )
    .slice(0, 3)
  if (timeout || miss.length || errLines.length) {
    failures++
    console.error(` FAIL ${r.name} (${r.path})${timeout ? ' [超时]' : ''}`)
    if (miss.length) console.error(`      缺少文本：${miss.join('、')}`)
    if (errLines.length) console.error(`      stderr: ${errLines.join(' | ')}`)
  } else {
    passed++
    console.log(`  ok  ${r.name} (${r.path})`)
  }
}

preview.kill()
try {
  rmSync(profile, { recursive: true, force: true })
} catch {
  /* 忽略临时目录清理失败 */
}
console.log(`\n冒烟检查：通过 ${passed} / ${passed + failures}`)
process.exit(failures ? 1 : 0)
