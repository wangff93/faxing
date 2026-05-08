<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const showPurchase = ref(false)

const memberPlans = [
  { id: 'single', name: '单次体验', price: 3.9, count: 1, desc: '立即体验' },
  { id: 'pack10', name: '10次套餐', price: 19.9, count: 10, desc: '平均2元/次' },
  { id: 'monthly', name: '月度会员', price: 29.9, count: Infinity, desc: '无限次使用', popular: true }
]

const menuItems = [
  { icon: 'vip', label: '会员中心', action: () => showPurchase.value = true },
  { icon: 'order', label: '我的订单' },
  { icon: 'favor', label: '我的收藏' },
  { icon: 'help', label: '帮助与反馈' },
  { icon: 'setting', label: '设置' }
]

function purchase(plan: any) {
  alert(`即将跳转到支付：${plan.name} - ¥${plan.price}`)
}

function getMemberStatus(type: string) {
  const map: Record<string, string> = {
    free: '免费用户',
    monthly: '月度会员',
    yearly: '年度会员'
  }
  return map[type] || '免费用户'
}
</script>

<template>
  <div class="user-page">
    <header class="header">
      <div class="header-bg"></div>
      <div class="user-profile">
        <img :src="store.userInfo.avatar" alt="avatar" class="avatar" />
        <div class="user-info">
          <h2 class="nickname">{{ store.userInfo.nickname }}</h2>
          <span class="member-badge" :class="store.userInfo.memberType">
            {{ getMemberStatus(store.userInfo.memberType) }}
          </span>
        </div>
      </div>

      <div class="credits-card">
        <div class="credit-item">
          <span class="credit-value">{{ store.userInfo.freeCount }}</span>
          <span class="credit-label">免费次数</span>
        </div>
        <div class="divider"></div>
        <div class="credit-item">
          <span class="credit-value">{{ store.userInfo.paidCount }}</span>
          <span class="credit-label">付费次数</span>
        </div>
        <button class="buy-btn" @click="showPurchase = true">
          充值
        </button>
      </div>
    </header>

    <main class="main-content">
      <section class="vip-section">
        <div class="vip-banner">
          <div class="vip-content">
            <span class="vip-tag">👑</span>
            <div class="vip-info">
              <h3>开通会员</h3>
              <p>无限次试戴，优先队列</p>
            </div>
          </div>
          <button class="vip-btn" @click="showPurchase = true">
            立即开通
          </button>
        </div>
      </section>

      <section class="menu-section">
        <div
          v-for="item in menuItems"
          :key="item.label"
          class="menu-item"
          @click="item.action?.()"
        >
          <div class="menu-left">
            <div class="menu-icon" :class="item.icon">
              <svg v-if="item.icon === 'vip'" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
              </svg>
              <svg v-else-if="item.icon === 'order'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              <svg v-else-if="item.icon === 'favor'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <svg v-else-if="item.icon === 'help'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              <svg v-else-if="item.icon === 'setting'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
            </div>
            <span class="menu-label">{{ item.label }}</span>
          </div>
          <svg class="arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </div>
      </section>
    </main>

    <Teleport to="body">
      <div v-if="showPurchase" class="purchase-modal">
        <div class="modal-overlay" @click="showPurchase = false"></div>
        <div class="modal-content">
          <div class="modal-header">
            <h3>选择套餐</h3>
            <button class="close-btn" @click="showPurchase = false">✕</button>
          </div>
          <div class="plan-list">
            <div
              v-for="plan in memberPlans"
              :key="plan.id"
              class="plan-card"
              :class="{ popular: plan.popular }"
              @click="purchase(plan)"
            >
              <div class="plan-info">
                <span class="plan-name">{{ plan.name }}</span>
                <span class="plan-desc">{{ plan.desc }}</span>
              </div>
              <div class="plan-price">
                <span class="currency">¥</span>
                <span class="amount">{{ plan.price }}</span>
              </div>
              <div v-if="plan.popular" class="popular-tag">推荐</div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.user-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #F8F9FA 0%, #E8E4FF 100%);
  padding-bottom: 20px;
}

.header {
  position: relative;
  padding: 20px 16px 30px;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 160px;
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  border-radius: 0 0 40px 40px;
}

.user-profile {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 20px;
}

.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  border: 3px solid white;
  object-fit: cover;
  box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nickname {
  font-size: 22px;
  font-weight: 700;
  color: white;
  margin: 0;
}

.member-badge {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 12px;
  color: white;
  backdrop-filter: blur(10px);
}

.member-badge.monthly,
.member-badge.yearly {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: #2D3436;
}

.credits-card {
  position: relative;
  margin-top: 24px;
  background: white;
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 8px 32px rgba(108, 92, 231, 0.15);
}

.credit-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.credit-value {
  font-size: 28px;
  font-weight: 800;
  color: #6C5CE7;
}

.credit-label {
  font-size: 12px;
  color: #636E72;
}

.divider {
  width: 1px;
  height: 40px;
  background: #E8E4FF;
}

.buy-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%);
  border: none;
  border-radius: 20px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
  transition: all 0.2s ease;
}

.buy-btn:hover {
  transform: scale(1.05);
}

.main-content {
  padding: 0 16px;
  margin-top: -10px;
}

.vip-section {
  margin-bottom: 20px;
}

.vip-banner {
  background: linear-gradient(135deg, #2D3436 0%, #636E72 100%);
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.vip-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.vip-tag {
  font-size: 32px;
}

.vip-info h3 {
  font-size: 16px;
  font-weight: 700;
  color: white;
  margin: 0 0 4px 0;
}

.vip-info p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.vip-btn {
  padding: 10px 20px;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  border: none;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: #2D3436;
  cursor: pointer;
  transition: all 0.2s ease;
}

.vip-btn:hover {
  transform: scale(1.05);
}

.menu-section {
  background: white;
  border-radius: 20px;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.menu-item:hover {
  background: #F8F7FF;
}

.menu-item:not(:last-child) {
  border-bottom: 1px solid #F0F0F0;
}

.menu-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.menu-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-icon.vip { background: linear-gradient(135deg, #FFD700, #FFA500); color: white; }
.menu-icon.order { background: linear-gradient(135deg, #6C5CE7, #A29BFE); color: white; }
.menu-icon.favor { background: linear-gradient(135deg, #FD79A8, #E84393); color: white; }
.menu-icon.help { background: linear-gradient(135deg, #74B9FF, #0984E3); color: white; }
.menu-icon.setting { background: linear-gradient(135deg, #636E72, #2D3436); color: white; }

.menu-label {
  font-size: 15px;
  color: #2D3436;
}

.arrow-icon {
  color: #C0C0C0;
}

.purchase-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.modal-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
}

.modal-content {
  position: relative;
  background: white;
  border-radius: 24px 24px 0 0;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  animation: slide-up 0.3s ease;
}

@keyframes slide-up {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #F0F0F0;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 700;
  color: #2D3436;
  margin: 0;
}

.close-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #F5F5F5;
  border-radius: 50%;
  font-size: 16px;
  cursor: pointer;
  color: #636E72;
}

.plan-list {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.plan-card {
  display: flex;
  align-items: center;
  padding: 16px;
  background: #F8F9FA;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  border: 2px solid transparent;
}

.plan-card:hover {
  background: #F0F0F0;
}

.plan-card.popular {
  border-color: #6C5CE7;
  background: #F8F7FF;
}

.plan-info {
  flex: 1;
}

.plan-name {
  display: block;
  font-size: 15px;
  font-weight: 600;
  color: #2D3436;
  margin-bottom: 4px;
}

.plan-desc {
  font-size: 12px;
  color: #636E72;
}

.plan-price {
  display: flex;
  align-items: baseline;
}

.currency {
  font-size: 14px;
  color: #E17055;
}

.amount {
  font-size: 24px;
  font-weight: 800;
  color: #E17055;
}

.popular-tag {
  position: absolute;
  top: -8px;
  right: 16px;
  padding: 4px 12px;
  background: linear-gradient(135deg, #6C5CE7, #A29BFE);
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
  color: white;
}
</style>
