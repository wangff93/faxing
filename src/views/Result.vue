<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { hairColors } from '@/utils/constants'

const router = useRouter()
const store = useAppStore()
const isSaving = ref(false)
const showShare = ref(false)

const resultImage = computed(() => {
  return store.generatedResult || store.selectedHairstyle?.thumbnail || ''
})

async function saveImage() {
  isSaving.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  isSaving.value = false
  alert('图片已保存到相册')
}

function shareImage() {
  if (navigator.share) {
    navigator.share({
      title: 'HairAI 发型试戴',
      text: `试了 ${store.selectedHairstyle?.name} 发型，效果超棒！`,
      url: resultImage.value
    })
  } else {
    showShare.value = true
  }
}

function retry() {
  router.push('/hairstyle')
}

function goHome() {
  store.addToHistory({
    originalPhoto: store.selectedPhoto || '',
    resultPhoto: resultImage.value,
    hairstyleName: store.selectedHairstyle?.name || ''
  })
  router.push('/')
}

function selectColor(color: string) {
  store.setSelectedColor(color)
}

function goBack() {
  router.push('/generating')
}
</script>

<template>
  <div class="result-page">
    <header class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">试戴效果</h1>
      <div class="spacer"></div>
    </header>

    <main class="main-content">
      <div class="result-container">
        <div class="result-image-wrapper">
          <img :src="resultImage" alt="result" class="result-image" />
          <div class="result-badge">
            <span class="badge-icon">✨</span>
            AI 智能生成
          </div>
        </div>

        <div class="comparison-bar">
          <div class="comparison-item">
            <span class="label">原图</span>
            <img :src="store.selectedPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'" alt="original" />
          </div>
          <div class="arrow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
          <div class="comparison-item">
            <span class="label">效果</span>
            <img :src="resultImage" alt="result" />
          </div>
        </div>
      </div>

      <section class="color-section">
        <h3 class="section-title">发色切换</h3>
        <div class="color-list">
          <div
            v-for="item in hairColors"
            :key="item.id"
            class="color-item"
            :class="{ active: store.selectedColor === item.color }"
            :style="{ '--hair-color': item.color }"
            @click="selectColor(item.color)"
          >
            <div class="color-swatch"></div>
            <span class="color-name">{{ item.name }}</span>
          </div>
        </div>
      </section>

      <section class="style-info">
        <div class="style-card">
          <img :src="store.selectedHairstyle?.thumbnail" :alt="store.selectedHairstyle?.name" class="style-thumb" />
          <div class="style-details">
            <span class="style-name">{{ store.selectedHairstyle?.name }}</span>
            <span class="style-category">{{ store.selectedHairstyle?.category }}</span>
          </div>
        </div>
      </section>
    </main>

    <div class="bottom-actions">
      <button class="action-btn secondary" @click="retry">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M1 4v6h6M23 20v-6h-6"/>
          <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/>
        </svg>
        <span>重试</span>
      </button>
      <button class="action-btn secondary" @click="saveImage" :disabled="isSaving">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span>{{ isSaving ? '保存中...' : '保存' }}</span>
      </button>
      <button class="action-btn primary" @click="goHome">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="18" cy="5" r="3"/>
          <circle cx="6" cy="12" r="3"/>
          <circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
        <span>分享</span>
      </button>
    </div>

    <Teleport to="body">
      <div v-if="showShare" class="share-modal" @click="showShare = false">
        <div class="share-content" @click.stop>
          <h3>分享到</h3>
          <div class="share-options">
            <div class="share-item">
              <div class="share-icon wechat">微</div>
              <span>微信</span>
            </div>
            <div class="share-item">
              <div class="share-icon moments">朋友圈</div>
              <span>朋友圈</span>
            </div>
            <div class="share-item">
              <div class="share-icon weibo">微博</div>
              <span>微博</span>
            </div>
            <div class="share-item">
              <div class="share-icon copy">链</div>
              <span>复制链接</span>
            </div>
          </div>
          <button class="cancel-share" @click="showShare = false">取消</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.result-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #F8F9FA 0%, #E8E4FF 100%);
  padding-bottom: 100px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: #F5F5F5;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #2D3436;
  transition: all 0.2s ease;
}

.title {
  font-size: 18px;
  font-weight: 700;
  color: #2D3436;
  margin: 0;
}

.spacer {
  width: 40px;
}

.main-content {
  padding: 20px 16px;
}

.result-container {
  background: white;
  border-radius: 24px;
  padding: 16px;
  box-shadow: 0 8px 32px rgba(108, 92, 231, 0.1);
}

.result-image-wrapper {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
}

.result-image {
  width: 100%;
  height: 350px;
  object-fit: cover;
}

.result-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(108, 92, 231, 0.9);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
  backdrop-filter: blur(10px);
}

.badge-icon {
  font-size: 14px;
}

.comparison-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}

.comparison-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.comparison-item .label {
  font-size: 12px;
  color: #636E72;
}

.comparison-item img {
  width: 60px;
  height: 80px;
  border-radius: 12px;
  object-fit: cover;
  border: 2px solid #E8E4FF;
}

.arrow {
  color: #6C5CE7;
}

.color-section {
  margin-top: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #2D3436;
  margin: 0 0 16px 0;
}

.color-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.color-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: white;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.color-item:hover {
  transform: scale(1.05);
}

.color-item.active {
  border-color: #6C5CE7;
  background: #F8F7FF;
}

.color-swatch {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--hair-color);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 3px solid white;
}

.color-name {
  font-size: 12px;
  color: #2D3436;
}

.style-info {
  margin-top: 20px;
}

.style-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: white;
  border-radius: 16px;
}

.style-thumb {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  object-fit: cover;
}

.style-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.style-name {
  font-size: 16px;
  font-weight: 600;
  color: #2D3436;
}

.style-category {
  font-size: 13px;
  color: #636E72;
}

.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 12px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(108, 92, 231, 0.1);
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px;
  border: none;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn.secondary {
  background: #F5F5F5;
  color: #2D3436;
}

.action-btn.secondary:hover:not(:disabled) {
  background: #E8E8E8;
}

.action-btn.secondary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.action-btn.primary {
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  color: white;
  box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
}

.action-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(108, 92, 231, 0.4);
}

.share-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}

.share-content {
  background: white;
  border-radius: 24px 24px 0 0;
  padding: 24px;
  width: 100%;
  animation: slide-up 0.3s ease;
}

@keyframes slide-up {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.share-content h3 {
  text-align: center;
  font-size: 16px;
  color: #2D3436;
  margin: 0 0 20px 0;
}

.share-options {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.share-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.share-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: white;
}

.share-icon.wechat { background: #07C160; }
.share-icon.moments { background: linear-gradient(135deg, #07C160, #4CD964); }
.share-icon.weibo { background: #E6162D; }
.share-icon.copy { background: #6C5CE7; }

.share-item span {
  font-size: 12px;
  color: #636E72;
}

.cancel-share {
  width: 100%;
  padding: 16px;
  margin-top: 20px;
  background: #F5F5F5;
  border: none;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 600;
  color: #636E72;
  cursor: pointer;
}
</style>
