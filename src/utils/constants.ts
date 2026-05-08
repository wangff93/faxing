export const hairColors = [
  { id: 'black', name: '自然黑', color: '#2D3436' },
  { id: 'brown', name: '棕色', color: '#6D4C41' },
  { id: 'golden', name: '金色', color: '#D4A574' },
  { id: 'blonde', name: '浅金', color: '#E8D5B7' },
  { id: 'red', name: '酒红', color: '#8B0000' },
  { id: 'purple', name: '紫色', color: '#6C5CE7' },
  { id: 'blue', name: '蓝灰', color: '#74B9FF' },
  { id: 'pink', name: '粉色', color: '#FD79A8' },
]

export function formatDate(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return '今天'
  if (days === 1) return '昨天'
  if (days < 7) return `${days}天前`
  return date.toLocaleDateString('zh-CN')
}
