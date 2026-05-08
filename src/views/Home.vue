<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const store = useAppStore()
const isDragging = ref(false)
const previewImage = ref<string | null>(null)
const showPreview = ref(false)

function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    handleFile(input.files[0])
  }
}

function handleFile(file: File) {
  if (!file.type.startsWith('image/')) {
    alert('请选择图片文件')
    return
  }

  const reader = new FileReader()
  reader.onload = (e) => {
    previewImage.value = e.target?.result as string
    showPreview.value = true
  }
  reader.readAsDataURL(file)
}

function handleDrop(event: DragEvent) {
  event.preventDefault()
  isDragging.value = false
  const files = event.dataTransfer?.files
  if (files && files[0]) {
    handleFile(files[0])
  }
}

function handleDragOver(event: DragEvent) {
  event.preventDefault()
  isDragging.value = true
}

function handleDragLeave() {
  isDragging.value = false
}

function confirmPhoto() {
  if (previewImage.value) {
    store.setSelectedPhoto(previewImage.value)
    router.push('/hairstyle')
  }
}

function goToHairstyle() {
  router.push('/hairstyle')
}
</script>

<template>
  <div class="home-page">
    <header class="header">
      <div class="user-info">
        <img :src="store.userInfo.avatar" alt="avatar" class="avatar" />
        <div class="user-details">
          <span class="nickname">{{ store.userInfo.nickname }}</span>
          <span class="credits">
            <span class="credit-icon">✨</span>
            剩余 {{ store.remainingCount }} 次
          </span>
        </div>
      </div>
    </header>

    <main class="main-content">
      <div class="hero-section">
        <h1 class="title">
          <span class="gradient-text">AI 发型试戴</span>
        </h1>
        <p class="subtitle">一键预览，遇见最美的自己</p>
      </div>

      <div
        class="upload-zone"
        :class="{ dragging: isDragging }"
        @drop="handleDrop"
        @dragover="handleDragOver"
        @dragleave="handleDragLeave"
      >
        <input
          type="file"
          accept="image/*"
          class="file-input"
          id="fileInput"
          @change="handleFileSelect"
        />
        <label for="fileInput" class="upload-content">
          <div class="upload-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <p class="upload-text">点击或拖拽上传照片</p>
          <p class="upload-hint">支持 JPG、PNG 格式</p>
        </label>
      </div>

      <div class="quick-actions">
        <button class="demo-btn" @click="goToHairstyle">
          <span class="demo-icon">💇</span>
          使用示例照片
        </button>
      </div>

      <section class="hot-section">
        <div class="section-header">
          <h2 class="section-title">🔥 热门发型</h2>
          <span class="see-all" @click="goToHairstyle">查看全部</span>
        </div>
        <div class="hot-grid">
          <div
            v-for="item in store.hairstyles.filter(h => h.isHot).slice(0, 4)"
            :key="item.id"
            class="hot-card"
            @click="goToHairstyle"
          >
            <img :src="item.thumbnail" :alt="item.name" class="hot-img" />
            <span class="hot-name">{{ item.name }}</span>
          </div>
        </div>
      </section>
    </main>

    <Teleport to="body">
      <div v-if="showPreview" class="preview-modal">
        <div class="preview-overlay" @click="showPreview = false"></div>
        <div class="preview-content">
          <div class="preview-header">
            <h3>照片预览</h3>
            <button class="close-btn" @click="showPreview = false">✕</button>
          </div>
          <div class="preview-body">
            <img :src="previewImage" alt="preview" class="preview-img" />
          </div>
          <div class="preview-actions">
            <button class="action-btn cancel" @click="showPreview = false">取消</button>
            <button class="action-btn confirm" @click="confirmPhoto">开始试戴</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  padding: 16px;
  padding-top: env(safe-area-inset-top, 16px);
}

.header {
  padding: 12px 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 2px solid #6C5CE7;
  object-fit: cover;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nickname {
  font-size: 16px;
  font-weight: 600;
  color: #2D3436;
}

.credits {
  font-size: 13px;
  color: #6C5CE7;
  display: flex;
  align-items: center;
  gap: 4px;
}

.credit-icon {
  font-size: 14px;
}

.main-content {
  padding-top: 24px;
}

.hero-section {
  text-align: center;
  margin-bottom: 32px;
}

.title {
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 8px 0;
}

.gradient-text {
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 50%, #6C5CE7 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.subtitle {
  font-size: 14px;
  color: #636E72;
  margin: 0;
}

.upload-zone {
  background: linear-gradient(145deg, #ffffff 0%, #f8f7ff 100%);
  border: 2px dashed #6C5CE7;
  border-radius: 24px;
  padding: 48px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.upload-zone::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(108, 92, 231, 0.1) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.upload-zone:hover::before,
.upload-zone.dragging::before {
  opacity: 1;
}

.upload-zone.dragging {
  border-color: #A29BFE;
  transform: scale(1.02);
  box-shadow: 0 8px 32px rgba(108, 92, 231, 0.2);
}

.file-input {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  pointer-events: none;
}

.upload-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 8px 24px rgba(108, 92, 231, 0.3);
}

.upload-text {
  font-size: 16px;
  font-weight: 600;
  color: #2D3436;
  margin: 0;
}

.upload-hint {
  font-size: 13px;
  color: #636E72;
  margin: 0;
}

.quick-actions {
  margin-top: 20px;
  text-align: center;
}

.demo-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: white;
  border: 1px solid #E8E4FF;
  border-radius: 24px;
  font-size: 14px;
  color: #6C5CE7;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 12px rgba(108, 92, 231, 0.1);
}

.demo-btn:hover {
  background: #F8F7FF;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(108, 92, 231, 0.2);
}

.demo-icon {
  font-size: 18px;
}

.hot-section {
  margin-top: 32px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: #2D3436;
  margin: 0;
}

.see-all {
  font-size: 13px;
  color: #6C5CE7;
  cursor: pointer;
}

.hot-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.hot-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.hot-card:hover {
  transform: scale(1.05);
}

.hot-img {
  width: 72px;
  height: 72px;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 2px solid white;
}

.hot-name {
  font-size: 12px;
  color: #2D3436;
  text-align: center;
}

.preview-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
}

.preview-content {
  position: relative;
  background: white;
  border-radius: 24px;
  width: 90%;
  max-width: 360px;
  overflow: hidden;
  animation: modal-enter 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes modal-enter {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #F0F0F0;
}

.preview-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #2D3436;
}

.close-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: #F5F5F5;
  border-radius: 50%;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #636E72;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #E8E8E8;
}

.preview-body {
  padding: 20px;
}

.preview-img {
  width: 100%;
  max-height: 300px;
  object-fit: contain;
  border-radius: 16px;
}

.preview-actions {
  display: flex;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid #F0F0F0;
}

.action-btn {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn.cancel {
  background: #F5F5F5;
  color: #636E72;
}

.action-btn.cancel:hover {
  background: #E8E8E8;
}

.action-btn.confirm {
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  color: white;
  box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
}

.action-btn.confirm:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(108, 92, 231, 0.4);
}
</style>
