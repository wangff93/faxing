<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore, type Hairstyle } from '@/stores/app'

const router = useRouter()
const store = useAppStore()
const activeCategory = ref('all')

const categories = [
  { id: 'all', name: '全部' },
  { id: 'short', name: '短发' },
  { id: 'long', name: '长发' },
  { id: 'curly', name: '卷发' },
  { id: 'color', name: '染发' }
]

const filteredHairstyles = computed(() => {
  if (activeCategory.value === 'all') {
    return store.hairstyles
  }
  return store.hairstyles.filter(h => h.category === activeCategory.value)
})

const displayPhoto = computed(() => {
  return store.selectedPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop'
})

function selectCategory(id: string) {
  activeCategory.value = id
}

function selectHairstyle(hairstyle: Hairstyle) {
  store.setSelectedHairstyle(hairstyle)
}

function confirmSelection() {
  if (!store.selectedHairstyle) {
    alert('请先选择一个发型')
    return
  }
  router.push('/generating')
}

function goBack() {
  router.back()
}
</script>

<template>
  <div class="hairstyle-page">
    <header class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">选择发型</h1>
      <div class="spacer"></div>
    </header>

    <div class="photo-preview">
      <div class="preview-container">
        <img :src="displayPhoto" alt="preview" class="preview-img" />
        <div v-if="store.selectedHairstyle" class="selected-badge">
          <span>{{ store.selectedHairstyle.name }}</span>
        </div>
      </div>
    </div>

    <div class="category-tabs">
      <div
        v-for="cat in categories"
        :key="cat.id"
        class="tab-item"
        :class="{ active: activeCategory === cat.id }"
        @click="selectCategory(cat.id)"
      >
        {{ cat.name }}
      </div>
    </div>

    <div class="hairstyle-grid">
      <div
        v-for="item in filteredHairstyles"
        :key="item.id"
        class="hairstyle-card"
        :class="{ selected: store.selectedHairstyle?.id === item.id }"
        @click="selectHairstyle(item)"
      >
        <div class="card-image">
          <img :src="item.thumbnail" :alt="item.name" />
          <div v-if="item.isHot" class="hot-tag">热门</div>
          <div v-if="store.selectedHairstyle?.id === item.id" class="check-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
        </div>
        <span class="card-name">{{ item.name }}</span>
      </div>
    </div>

    <div class="bottom-action">
      <button
        class="confirm-btn"
        :class="{ disabled: !store.selectedHairstyle }"
        @click="confirmSelection"
      >
        <span>开始 AI 试戴</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.hairstyle-page {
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

.back-btn:hover {
  background: #E8E8E8;
  transform: translateX(-2px);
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

.photo-preview {
  padding: 20px 16px;
  display: flex;
  justify-content: center;
}

.preview-container {
  position: relative;
  width: 200px;
  height: 260px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(108, 92, 231, 0.2);
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.selected-badge {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(108, 92, 231, 0.95);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  backdrop-filter: blur(10px);
}

.category-tabs {
  display: flex;
  gap: 8px;
  padding: 0 16px 16px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.tab-item {
  flex-shrink: 0;
  padding: 10px 20px;
  background: white;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  color: #636E72;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid transparent;
}

.tab-item:hover {
  background: #F8F7FF;
}

.tab-item.active {
  background: #6C5CE7;
  color: white;
  box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
}

.hairstyle-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 0 16px;
}

.hairstyle-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hairstyle-card:hover {
  transform: scale(1.05);
}

.hairstyle-card.selected .card-image {
  border-color: #6C5CE7;
  box-shadow: 0 8px 24px rgba(108, 92, 231, 0.4);
}

.card-image {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 16px;
  overflow: hidden;
  border: 3px solid transparent;
  transition: all 0.3s ease;
  background: white;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hot-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  background: linear-gradient(135deg, #FF6B6B, #FF8E53);
  color: white;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 600;
}

.check-badge {
  position: absolute;
  inset: 0;
  background: rgba(108, 92, 231, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  animation: check-pop 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes check-pop {
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); opacity: 1; }
}

.card-name {
  font-size: 13px;
  font-weight: 500;
  color: #2D3436;
  text-align: center;
}

.bottom-action {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(108, 92, 231, 0.1);
}

.confirm-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  border: none;
  border-radius: 16px;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 8px 24px rgba(108, 92, 231, 0.4);
}

.confirm-btn:hover:not(.disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(108, 92, 231, 0.5);
}

.confirm-btn.disabled {
  background: #D0D0D0;
  box-shadow: none;
  cursor: not-allowed;
}
</style>
