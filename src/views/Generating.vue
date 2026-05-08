<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const store = useAppStore()
const progress = ref(0)
const statusText = ref('正在上传照片...')
const isComplete = ref(false)
let timer: number | null = null

const statusMessages = [
  '正在上传照片...',
  'AI 正在分析面部特征...',
  '正在匹配最佳发型...',
  '正在生成效果图...',
  '即将完成...'
]

onMounted(() => {
  const canUse = store.useCount()
  if (!canUse) {
    alert('次数不足，请先购买')
    router.push('/')
    return
  }

  const demoResults = [
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=600&fit=crop',
    'https://images.unsplash.com/photo-1506634572416-48cdfe530110?w=500&h=600&fit=crop',
    'https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=500&h=600&fit=crop',
    'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=500&h=600&fit=crop',
    'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&h=600&fit=crop'
  ]
  const randomResult = demoResults[Math.floor(Math.random() * demoResults.length)]

  let step = 0
  timer = window.setInterval(() => {
    step++
    progress.value = Math.min(step * 10, 95)
    statusText.value = statusMessages[Math.min(step, statusMessages.length - 1)]

    if (step >= 10) {
      clearInterval(timer!)
      progress.value = 100
      statusText.value = '生成完成！'
      isComplete.value = true

      const taskId = Date.now().toString()
      store.setTaskId(taskId)
      store.setGeneratedResult(randomResult)

      setTimeout(() => {
        router.push('/result')
      }, 500)
    }
  }, 600)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})

function cancel() {
  if (timer) {
    clearInterval(timer)
  }
  router.back()
}
</script>

<template>
  <div class="generating-page">
    <header class="header">
      <h1 class="title">AI 发型试戴</h1>
    </header>

    <main class="main-content">
      <div class="preview-section">
        <div class="photo-stack">
          <div class="photo-card original">
            <img :src="store.selectedPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'" alt="original" />
            <span class="photo-label">原图</span>
          </div>
          <div class="photo-card target">
            <img :src="store.selectedHairstyle?.thumbnail" :alt="store.selectedHairstyle?.name" />
            <span class="photo-label">{{ store.selectedHairstyle?.name }}</span>
          </div>
        </div>
      </div>

      <div class="progress-section">
        <div class="progress-circle">
          <svg class="progress-ring" viewBox="0 0 120 120">
            <circle
              class="progress-bg"
              cx="60"
              cy="60"
              r="54"
            />
            <circle
              class="progress-bar"
              cx="60"
              cy="60"
              r="54"
              :stroke-dasharray="339.3"
              :stroke-dashoffset="339.3 - (339.3 * progress) / 100"
            />
          </svg>
          <div class="progress-text">
            <span class="percent">{{ progress }}%</span>
          </div>
        </div>

        <div class="status-container">
          <div class="status-text" :class="{ complete: isComplete }">
            {{ statusText }}
          </div>
          <div class="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <p class="hint-text">
          AI 正在为您生成专属发型效果<br />
          预计需要 10-15 秒，请稍候
        </p>
      </div>

      <div class="cancel-section">
        <button class="cancel-btn" @click="cancel" :disabled="isComplete">
          取消
        </button>
      </div>
    </main>

    <div v-if="isComplete" class="complete-overlay">
      <div class="complete-icon">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.generating-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #F8F9FA 0%, #E8E4FF 100%);
  display: flex;
  flex-direction: column;
  position: relative;
}

.header {
  padding: 20px 16px;
  text-align: center;
}

.title {
  font-size: 20px;
  font-weight: 700;
  color: #2D3436;
  margin: 0;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.preview-section {
  margin-bottom: 40px;
}

.photo-stack {
  display: flex;
  gap: -20px;
  position: relative;
}

.photo-card {
  width: 120px;
  height: 160px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  position: relative;
}

.photo-card.original {
  transform: rotate(-8deg);
  z-index: 1;
}

.photo-card.target {
  transform: rotate(8deg) translateX(-40px);
  z-index: 2;
  border: 3px solid #6C5CE7;
}

.photo-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-label {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 4px 12px;
  border-radius: 10px;
  font-size: 11px;
  white-space: nowrap;
}

.progress-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.progress-circle {
  position: relative;
  width: 140px;
  height: 140px;
}

.progress-ring {
  transform: rotate(-90deg);
  width: 100%;
  height: 100%;
}

.progress-bg {
  fill: none;
  stroke: #E8E4FF;
  stroke-width: 8;
}

.progress-bar {
  fill: none;
  stroke: url(#progressGradient);
  stroke-width: 8;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.5s ease;
}

.progress-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.percent {
  font-size: 32px;
  font-weight: 800;
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.status-container {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-text {
  font-size: 16px;
  font-weight: 600;
  color: #2D3436;
}

.status-text.complete {
  color: #00B894;
}

.loading-dots {
  display: flex;
  gap: 4px;
}

.loading-dots span {
  width: 6px;
  height: 6px;
  background: #6C5CE7;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out both;
}

.loading-dots span:nth-child(1) { animation-delay: -0.32s; }
.loading-dots span:nth-child(2) { animation-delay: -0.16s; }

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.hint-text {
  font-size: 13px;
  color: #636E72;
  text-align: center;
  line-height: 1.6;
  margin: 0;
}

.cancel-section {
  margin-top: 40px;
}

.cancel-btn {
  padding: 12px 32px;
  background: white;
  border: 1px solid #E8E4FF;
  border-radius: 24px;
  font-size: 14px;
  color: #636E72;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cancel-btn:hover:not(:disabled) {
  background: #F5F5F5;
}

.cancel-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.complete-overlay {
  position: fixed;
  inset: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fade-in 0.3s ease;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.complete-icon {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #00B894 0%, #00CEC9 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  animation: pop-in 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 8px 32px rgba(0, 184, 148, 0.4);
}

@keyframes pop-in {
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); opacity: 1; }
}
</style>
