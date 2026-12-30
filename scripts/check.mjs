// 静态自检：数据完整性、素材文件存在性、路由页面文件与关键文案检查。
// 用法：node scripts/check.mjs
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const warnings = []
const ok = (msg) => console.log('  ok  ' + msg)
const fail = (msg) => {
  errors.push(msg)
  console.error(' FAIL ' + msg)
}

function mustExist(rel, label = rel) {
  const p = join(root, rel)
  if (!existsSync(p)) {
    fail(`缺少文件：${label}`)
    return false
  }
  return true
}

function readJson(rel) {
  try {
    return JSON.parse(readFileSync(join(root, rel), 'utf8'))
  } catch (e) {
    fail(`无法读取 JSON ${rel}: ${e.message}`)
    return null
  }
}

console.log('\n[1] 核心文件')
for (const f of [
  'index.html',
  'package.json',
  'vite.config.js',
  'src/main.js',
  'src/App.vue',
  'src/router.js',
  'src/styles/base.css',
  'src/services/contentApi.js',
  'src/services/storage.js',
  'src/data/upstream.json',
  'src/data/features.js',
  'src/data/graphs.js',
  'src/components/SiteHeader.vue',
  'src/components/SiteFooter.vue',
]) {
  if (mustExist(f)) ok(f)
}

console.log('\n[2] 路由与页面')
if (mustExist('src/router.js')) {
  const router = readFileSync(join(root, 'src/router.js'), 'utf8')
  const pages = [...router.matchAll(/import\('\.\/pages\/([^']+)\.vue'\)/g)].map((m) => m[1])
  if (pages.length < 7) fail(`路由页面数异常：${pages.length}`)
  for (const name of pages) {
    const rel = `src/pages/${name}.vue`
    if (mustExist(rel, rel)) {
      const size = statSync(join(root, rel)).size
      if (size < 400) warnings.push(`${rel} 内容过少（${size} 字节），请确认已实现`)
      else ok(rel)
    }
  }
}

console.log('\n[3] 数据完整性')
const up = readJson('src/data/upstream.json')
if (up) {
  if (up.gallery?.length !== 78) fail(`图册数量应为 78，实际 ${up.gallery?.length}`)
  else ok('gallery 78 项')
  if (up.chapters?.length !== 10) fail(`章节数量应为 10，实际 ${up.chapters?.length}`)
  else ok('chapters 10 章')
  if (up.relations?.length !== 49) fail(`关系数量应为 49，实际 ${up.relations?.length}`)
  else ok('relations 49 条')

  const missingImg = []
  for (const g of up.gallery || []) {
    const isNew = /^N0\d$/.test(g.code)
    const dir = isNew ? 'public/assets/ui/demo-v2' : 'public/assets/ui/lesson-043'
    const filename = decodeURIComponent(g.file)
    if (!existsSync(join(root, dir, filename))) missingImg.push(`${dir}/${filename}`)
  }
  if (missingImg.length) fail(`缺少界面图 ${missingImg.length} 张：${missingImg.slice(0, 3).join(', ')}…`)
  else ok('78 张界面图全部存在')

  for (const g of up.gallery || []) {
    if (!g.code || !g.device || !g.title || !g.desc || !g.chapter) {
      warnings.push(`gallery 项字段不全：${JSON.stringify(g).slice(0, 60)}`)
    }
  }
}

console.log('\n[4] 公开素材')
for (const f of [
  'public/assets/graphs/fig1.png',
  'public/assets/graphs/fig2.png',
  'public/assets/review/demo-v2.pdf',
  'public/assets/review/review-043.pdf',
  'public/assets/kickoff-home.png',
]) {
  if (mustExist(f)) ok(f)
}

console.log('\n[5] 页面关键内容检查')
const pageChecks = [
  ['src/pages/HomePage.vue', ['src/components/home', ['MixClassRoom', '四条路线', '十类图谱', '十章']]],
  ['src/pages/AboutPage.vue', [null, ['ben6byte/MixClassRoom', 'Vue 3', '尚未覆盖']]],
  ['src/pages/FeaturesPage.vue', ['src/components/features', ['F01', 'F10', 'N01', '产品约束']]],
  ['src/pages/DemoPage.vue', ['src/components/demo', ['全流程', '总览', '复位']]],
  ['src/pages/GalleryPage.vue', ['src/components/gallery', ['全部章节', '78']]],
  ['src/pages/ClassroomPage.vue', ['src/components/classroom', ['人物视线', '轴线规则', '教室大屏']]],
  ['src/pages/GraphsPage.vue', ['src/components/graphs', ['十类图谱', '关系清单', '课程分工']]],
]
import { readdirSync } from 'node:fs'
function collectText(rel, compDir) {
  let text = readFileSync(join(root, rel), 'utf8')
  if (compDir && existsSync(join(root, compDir))) {
    for (const name of readdirSync(join(root, compDir))) {
      if (/\.(vue|js)$/.test(name)) text += '\n' + readFileSync(join(root, compDir, name), 'utf8')
    }
  }
  return text
}
for (const [rel, [compDir, needles]] of pageChecks) {
  if (!existsSync(join(root, rel))) {
    fail(`缺少页面：${rel}`)
    continue
  }
  const text = collectText(rel, compDir)
  const miss = needles.filter((n) => !text.includes(n))
  if (miss.length) fail(`${rel} 缺少关键内容：${miss.join('、')}`)
  else ok(`${rel} 关键内容齐全`)
}

console.log('\n[6] 演示组件数量')
for (const [dir, minFiles] of [
  ['src/components/demo', 2],
  ['src/components/gallery', 1],
  ['src/components/classroom', 2],
  ['src/components/graphs', 1],
  ['src/components/home', 1],
]) {
  const p = join(root, dir)
  if (!existsSync(p)) {
    warnings.push(`目录不存在：${dir}（若页面为单文件实现可忽略）`)
    continue
  }
  const files = readdirSync(p).filter((f) => /\.(vue|js|css)$/.test(f))
  if (files.length < minFiles) warnings.push(`${dir} 仅 ${files.length} 个文件（期望 ≥${minFiles}）`)
  else ok(`${dir}: ${files.length} 个文件`)
}

console.log('\n[7] 禁止项检查')
const forbidden = [/https?:\/\/(?!github\.com\/(ben6byte\/MixClassRoom|Be-a-Stone\/MixClassRoom-web))/, /TODO/, /FIXME/]
const scanDirs = ['src/pages', 'src/components', 'src/services', 'src/data']
function walk(dir) {
  const out = []
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name)
    if (name.isDirectory()) out.push(...walk(p))
    else if (/\.(vue|js|mjs)$/.test(name.name)) out.push(p)
  }
  return out
}
let todoHits = 0
for (const d of scanDirs) {
  const p = join(root, d)
  if (!existsSync(p)) continue
  for (const f of walk(p)) {
    const text = readFileSync(f, 'utf8')
    if (/TODO|FIXME/.test(text)) {
      todoHits++
      warnings.push(`发现 TODO/FIXME：${f.replace(root, '.')}`)
    }
  }
}
ok(todoHits ? `发现 ${todoHits} 处 TODO/FIXME（见警告）` : '无 TODO/FIXME 残留')

console.log('\n===== 汇总 =====')
if (warnings.length) {
  console.log(`警告 ${warnings.length} 条：`)
  for (const w of warnings) console.log('  warn  ' + w)
}
if (errors.length) {
  console.error(`失败 ${errors.length} 项`)
  process.exit(1)
}
console.log('全部检查通过 ✓')
