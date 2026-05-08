<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { formatDate } from '@/utils/constants'

const router = useRouter()
const store = useAppStore()

function viewDetail(item: any) {
  store.setGeneratedResult(item.resultPhoto)
  router.push('/result')
}

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="history-page">
    <header class="header">
      <h1 class="title">试戴历史</h1>
    </header>

    <main class="main-content">
      <div v-if="store.history.length === 0" class="empty-state">
        <div class="empty-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <h3 class="empty-title">暂无试戴记录</h3>
        <p class="empty-desc">快去尝试不同的发型吧</p>
        <button class="start-btn" @click="goHome">
          开始试戴
        </button>
      </div>

      <div v-else class="history-list">
        <div
          v-for="item in store.history"
          :key="item.id"
          class="history-card"
          @click="viewDetail(item)"
        >
          <div class="card-images">
            <img :src="item.originalPhoto" alt="original" class="img-original" />
            <div class="arrow">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
            <img :src="item.resultPhoto" alt="result" class="img-result" />
          </div>
          <div class="card-info">
            <span class="hairstyle-name">{{ item.hairstyleName }}</span>
            <span class="history-date">{{ formatDate(new Date(item.createdAt)) }}</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.history-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #F8F9FA 0%, #E8E4FF 100%);
}

.header {
  padding: 20px 16px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  text-align: center;
  position: sticky;
  top: 0;
  z-index: 10;
}

.title {
  font-size: 20px;
  font-weight: 700;
  color: #2D3436;
  margin: 0;
}

.main-content {
  padding: 20px 16px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.empty-icon {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #E8E4FF, #F8F7FF);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6C5CE7;
  margin-bottom: 24px;
}

.empty-title {
  font-size: 18px;
  font-weight: 700;
  color: #2D3436;
  margin: 0 0 8px 0;
}

.empty-desc {
  font-size: 14px;
  color: #636E72;
  margin: 0 0 24px 0;
}

.start-btn {
  padding: 14px 32px;
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  border: none;
  border-radius: 24px;
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(108, 92, 231, 0.3);
  transition: all 0.3s ease;
}

.start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(108, 92, 231, 0.4);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.history-card {
  background: white;
  border-radius: 20px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
}

.history-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(108, 92, 231, 0.15);
}

.card-images {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.img-original,
.img-result {
  width: 100px;
  height: 130px;
  border-radius: 16px;
  object-fit: cover;
  border: 2px solid #E8E4FF;
}

.img-result {
  border-color: #6C5CE7;
}

.arrow {
  color: #6C5CE7;
}

.card-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #F0F0F0;
}

.hairstyle-name {
  font-size: 15px;
  font-weight: 600;
  color: #2D3436;
}

.history-date {
  font-size: 13px;
  color: #636E72;
}
</style>
