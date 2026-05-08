import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Hairstyle {
  id: string
  name: string
  category: 'short' | 'long' | 'curly' | 'color'
  thumbnail: string
  isHot?: boolean
}

export interface HistoryItem {
  id: string
  originalPhoto: string
  resultPhoto: string
  hairstyleName: string
  createdAt: Date
}

export const useAppStore = defineStore('app', () => {
  const userInfo = ref({
    nickname: '用户1234',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    freeCount: 1,
    paidCount: 0,
    memberType: 'free' as 'free' | 'monthly' | 'yearly'
  })

  const selectedPhoto = ref<string>('')
  const selectedHairstyle = ref<Hairstyle | null>(null)
  const selectedColor = ref('#2D3436')
  const hairstyles = ref<Hairstyle[]>([
    { id: '1', name: '韩式短发', category: 'short', thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200&h=200&fit=crop', isHot: true },
    { id: '2', name: '齐肩短发', category: 'short', thumbnail: 'https://images.unsplash.com/photo-1506634572416-48cdfe530110?w=200&h=200&fit=crop', isHot: true },
    { id: '3', name: '清爽平头', category: 'short', thumbnail: 'https://images.unsplash.com/photo-1493478223062-Autonomy-for-college-students?w=200&h=200&fit=crop' },
    { id: '4', name: '优雅长发', category: 'long', thumbnail: 'https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=200&h=200&fit=crop', isHot: true },
    { id: '5', name: '波浪长发', category: 'long', thumbnail: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=200&h=200&fit=crop' },
    { id: '6', name: '气质中分', category: 'long', thumbnail: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=200&h=200&fit=crop' },
    { id: '7', name: '法式卷发', category: 'curly', thumbnail: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=200&h=200&fit=crop', isHot: true },
    { id: '8', name: '空气卷', category: 'curly', thumbnail: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=200&h=200&fit=crop' },
    { id: '9', name: '复古大波浪', category: 'curly', thumbnail: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&h=200&fit=crop' },
    { id: '10', name: '渐变染', category: 'color', thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop', isHot: true },
    { id: '11', name: '挑染设计', category: 'color', thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop' },
    { id: '12', name: '奶奶灰', category: 'color', thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
  ])

  const history = ref<HistoryItem[]>([
    {
      id: '1',
      originalPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
      resultPhoto: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300',
      hairstyleName: '韩式短发',
      createdAt: new Date(Date.now() - 86400000)
    },
    {
      id: '2',
      originalPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
      resultPhoto: 'https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=300',
      hairstyleName: '优雅长发',
      createdAt: new Date(Date.now() - 172800000)
    }
  ])

  const taskId = ref<string>('')
  const generatedResult = ref<string>('')

  const remainingCount = computed(() => {
    if (userInfo.value.memberType !== 'free') return '无限'
    return userInfo.value.freeCount + userInfo.value.paidCount
  })

  function setSelectedPhoto(photo: string) {
    selectedPhoto.value = photo
  }

  function setSelectedHairstyle(hairstyle: Hairstyle) {
    selectedHairstyle.value = hairstyle
  }

  function setSelectedColor(color: string) {
    selectedColor.value = color
  }

  function setTaskId(id: string) {
    taskId.value = id
  }

  function setGeneratedResult(result: string) {
    generatedResult.value = result
  }

  function useCount() {
    if (userInfo.value.memberType === 'free') {
      if (userInfo.value.freeCount > 0) {
        userInfo.value.freeCount--
      } else if (userInfo.value.paidCount > 0) {
        userInfo.value.paidCount--
      } else {
        return false
      }
    }
    return true
  }

  function addToHistory(item: Omit<HistoryItem, 'id' | 'createdAt'>) {
    history.value.unshift({
      ...item,
      id: Date.now().toString(),
      createdAt: new Date()
    })
  }

  return {
    userInfo,
    selectedPhoto,
    selectedHairstyle,
    selectedColor,
    hairstyles,
    history,
    taskId,
    generatedResult,
    remainingCount,
    setSelectedPhoto,
    setSelectedHairstyle,
    setSelectedColor,
    setTaskId,
    setGeneratedResult,
    useCount,
    addToHistory
  }
})
