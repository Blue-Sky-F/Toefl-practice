App({
  onLaunch() {
    const today = new Date().toISOString().slice(0, 10)
    const stats = wx.getStorageSync('ww-today') || { date: today, count: 0 }
    if (stats.date !== today) wx.setStorageSync('ww-today', { date: today, count: 0 })
  }
})
