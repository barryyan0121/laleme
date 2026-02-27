Page({
  data: {
    monthCount: 0,
    weekCount: 0,
    streakDays: 0,
    timeDistribution: []
  },
  onShow() {
    this.loadStats();
  },
  async loadStats() {
    try {
      const res = await wx.cloud.callFunction({
        name: 'logStats',
        data: { range: 'month' }
      });
      const stats = res.result || {};
      this.setData({
        monthCount: stats.monthCount || 0,
        weekCount: stats.weekCount || 0,
        streakDays: stats.streakDays || 0,
        timeDistribution: stats.timeDistribution || []
      });
    } catch (err) {
      console.error(err);
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  }
});
