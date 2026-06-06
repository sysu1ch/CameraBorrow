import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../views/user/HomeView.vue') },
  { path: '/detail/:id', component: () => import('../views/user/DeviceDetailView.vue') },
  { path: '/detail/:id/time', component: () => import('../views/user/BorrowTimeView.vue') },
  { path: '/detail/:id/confirm', component: () => import('../views/user/BorrowConfirmView.vue') },
  { path: '/success', component: () => import('../views/user/BorrowSuccessView.vue') },
  { path: '/login', component: () => import('../views/user/LoginView.vue') },
  { path: '/register', component: () => import('../views/user/RegisterView.vue') },
  { path: '/me', component: () => import('../views/user/ProfileView.vue') },
  { path: '/settings', component: () => import('../views/user/SettingsView.vue') },
  { path: '/admin', component: () => import('../views/admin/AdminHomeView.vue') },
  { path: '/admin/devices', component: () => import('../views/admin/AdminDeviceView.vue') },
  { path: '/admin/borrow-applications', component: () => import('../views/admin/AdminBorrowApplicationView.vue') },
  { path: '/admin/borrow-records', component: () => import('../views/admin/AdminBorrowRecordView.vue') },
  { path: '/admin/return-requests', component: () => import('../views/admin/AdminReturnRequestView.vue') },
  { path: '/admin/banners', component: () => import('../views/admin/AdminBannerView.vue') }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
