// 图号首字母 → 设备色系 / 卡片宽度，沿用 043 图号约定：
// D 电脑，M 手机，P 平板，S 多端对照，B 教室大屏，N 新增交互状态。

const KINDS = {
  D: { key: 'd', label: '电脑' },
  M: { key: 'm', label: '手机' },
  P: { key: 'p', label: '平板' },
  S: { key: 's', label: '三端对照' },
  B: { key: 'b', label: '教室大屏' },
  N: { key: 'n', label: '新增' },
}

export function pad2(n) {
  return String(n).padStart(2, '0')
}

export function kindOf(code = '') {
  return KINDS[code[0]]?.key || 'x'
}

export function kindLabel(code = '') {
  return KINDS[code[0]]?.label || '界面'
}

export function isNewCode(code = '') {
  return code[0] === 'N'
}

// 横屏截图（电脑、平板、大屏、三端对照）占两列宽度，手机竖屏占一列
export function isWide(code = '') {
  return !['M', 'N'].includes(code[0])
}
