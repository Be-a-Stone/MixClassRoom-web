// 宣传端内容接口：读取随项目打包的静态内容（上游公开设计资料），
// 以与 mockApi 一致的 { ok, data } / { ok, error } 结构返回。
import upstream from '../data/upstream.json'
import features from '../data/features.js'
import graphs from '../data/graphs.js'
import { mockRequest, ok } from './storage.js'

const IMG_BASE = './assets/ui/'

export function galleryImageUrl(entry) {
  const isNew = /^N0\d$/.test(entry.code)
  const dir = isNew ? 'demo-v2' : 'lesson-043'
  return `${IMG_BASE}${dir}/${entry.file}`
}

export function getGallery() {
  return mockRequest(() =>
    ok(
      upstream.gallery.map((g) => ({
        ...g,
        src: galleryImageUrl(g),
        chapterName: chapterName(g.chapter),
      })),
    ),
  )
}

export function getChapters() {
  return mockRequest(() => ok(upstream.chapters))
}

export function getRelations() {
  return mockRequest(() => ok(upstream.relations))
}

export function getFeatures() {
  return mockRequest(() => ok(features))
}

export function getGraphs() {
  return mockRequest(() => ok(graphs))
}

export function chapterName(n) {
  return upstream.chapters[n - 1]?.name || ''
}

export const CHAPTERS = upstream.chapters
export const GALLERY = upstream.gallery
