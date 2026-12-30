// index.ts
// 获取应用实例
const app = getApp<IAppOption>()
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

const categories = [
  { label: '全部', value: 'all' },
  { label: '服务', value: 'service' },
  { label: '出行', value: 'travel'},
  { label: '饮料', value: 'drink' },
  { label: '食物', value: 'food' },
]

const products = [
  { id: 1, icon: '☎️', name: '微信语音', desc: '进行一个语音的打', price: 18, category: 'service' },
  { id: 2, icon: '📷', name: '微信视频', desc: '让我们进行线上会面', price: 18, category: 'service' },
  { id: 3, icon: '🪁', name: '出门玩', desc: '一起出门遛弯逛街叭', price: 18, category: 'travel' },
  { id: 4, icon: '🍚', name: '来吃饭叭', desc: '并不孤独的美食家们', price: 18, category: 'food' },
  { id: 5, icon: '🏨', name: "洗浴let's go", desc: '但是真的是洗浴么(?', price: 18, category: 'travel' },
  { id: 6, icon: '☕️', name: "我要喝小甜水", desc: '给我买(伸手.jpg)', price: 18, category: 'drink' },
]

const bottomTabs = [
  { label: '商品', value: 'products', icon: '🛍️' },
  { label: '心情', value: 'mood', icon: '💜' },
  { label: '纪念日', value: 'anniversary', icon: '💌' },
]

const windowInfo = wx.getSystemInfoSync()
const heartSizePx = 76

Component({
  data: {
    motto: 'Hello World',
    userInfo: {
      avatarUrl: defaultAvatarUrl,
      nickName: '',
    },
    hasUserInfo: false,
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNicknameComp: wx.canIUse('input.type.nickname'),
    scrollThumbTopPx: 0,
    showBackTop: false,
    categories,
    activeCategory: 'all',
    filteredProducts: products,
    bottomTabs,
    activePage: 'products',
    anniversaryText: '还没有设置日期',
    activeEmoji: '🛍️',
    navCollapsed: false,
    heartLeftPx: Math.max(windowInfo.windowWidth - heartSizePx - 16, 8),
    heartTopPx: Math.max(windowInfo.windowHeight - 220, 120),
    heartStartX: 0,
    heartStartY: 0,
    heartStartLeft: 0,
    heartStartTop: 0,
    heartMoved: false,
  },
  methods: {
    onPageTouchMove() {
      if (!this.data.navCollapsed) {
        this.setData({ navCollapsed: true })
      }
    },
    switchPage(e: any) {
      const page = e.currentTarget.dataset.page
      this.setData({
        activePage: page,
        activeEmoji: bottomTabs.find((tab) => tab.value === page)?.icon || '🛍️',
      })
      wx.pageScrollTo({
        scrollTop: 0,
        duration: 0,
      })
    },
    onPageScroll(e: { scrollTop: number }) {
      const windowInfo = wx.getSystemInfoSync()
      const scale = windowInfo.windowWidth / 750
      const trackHeight = 180 * scale
      const thumbHeight = 48 * scale

      this.createSelectorQuery().select('.page').boundingClientRect((rect) => {
        if (!rect || !rect.height) return

        const maxScrollTop = Math.max(rect.height - windowInfo.windowHeight, 1)
        const scrollRatio = Math.min(e.scrollTop / maxScrollTop, 1)
        const thumbTop = (trackHeight - thumbHeight) * scrollRatio

        this.setData({
          scrollThumbTopPx: thumbTop,
          showBackTop: e.scrollTop > 300,
          navCollapsed: e.scrollTop > 80,
        })
      }).exec()
    },
    toggleNav() {
      if (this.data.heartMoved) {
        this.setData({ heartMoved: false })
        return
      }

      this.setData({ navCollapsed: false })
    },
    onHeartTouchStart(e: any) {
      const touch = e.touches[0]
      this.setData({
        heartStartX: touch.clientX,
        heartStartY: touch.clientY,
        heartStartLeft: this.data.heartLeftPx,
        heartStartTop: this.data.heartTopPx,
        heartMoved: false,
      })
    },
    onHeartTouchMove(e: any) {
      const touch = e.touches[0]
      const windowSize = wx.getSystemInfoSync()
      const nextLeft = this.data.heartStartLeft + touch.clientX - this.data.heartStartX
      const nextTop = this.data.heartStartTop + touch.clientY - this.data.heartStartY
      const maxLeft = windowSize.windowWidth - heartSizePx
      const maxTop = windowSize.windowHeight - heartSizePx

      this.setData({
        heartLeftPx: Math.max(8, Math.min(nextLeft, maxLeft - 8)),
        heartTopPx: Math.max(8, Math.min(nextTop, maxTop - 8)),
        heartMoved: true,
      })
    },
    onHeartTouchEnd() {
      // 保留当前位置，点击时由 toggleNav 负责展开底部栏。
    },
    selectCategory(e: any) {
      const category = e.currentTarget.dataset.category
      const filteredProducts = category === 'all'
        ? products
        : products.filter((product) => product.category === category)

      this.setData({
        activeCategory: category,
        filteredProducts,
      })
    },
    backToTop() {
      wx.pageScrollTo({
        scrollTop: 0,
        duration: 300,
      })
    },
    // 事件处理函数
    bindViewTap() {
      wx.navigateTo({
        url: '../logs/logs',
      })
    },
    onChooseAvatar(e: any) {
      const { avatarUrl } = e.detail
      const { nickName } = this.data.userInfo
      this.setData({
        "userInfo.avatarUrl": avatarUrl,
        hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
      })
    },
    onInputChange(e: any) {
      const nickName = e.detail.value
      const { avatarUrl } = this.data.userInfo
      this.setData({
        "userInfo.nickName": nickName,
        hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
      })
    },
    getUserProfile() {
      // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
      wx.getUserProfile({
        desc: '展示用户信息', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
        success: (res) => {
          console.log(res)
          this.setData({
            userInfo: res.userInfo,
            hasUserInfo: true
          })
        }
      })
    },
  },
})
