const { todayString } = require('../../utils');

Page({
  data: {
    today: null,
    streakDays: 0,
    weekCount: 0,
    loading: true
  },
  onShow() {
    this.loadData();
  },
  async loadData() {
    this.setData({ loading: true });
    try {
      const today = todayString();
      const [logsRes, statsRes] = await Promise.all([
        wx.cloud.callFunction({
          name: 'logList',
          data: { dateFrom: today, dateTo: today }
        }),
        wx.cloud.callFunction({
          name: 'logStats',
          data: { range: 'week' }
        })
      ]);
      const logs = logsRes.result?.data || [];
      const todayLog = logs[0] || null;
      const stats = statsRes.result || {};
      this.setData({
        today: todayLog,
        weekCount: stats.weekCount || 0,
        streakDays: stats.streakDays || 0,
        loading: false
      });
    } catch (err) {
      console.error(err);
      this.setData({ loading: false });
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },
  onAddLog() {
    wx.navigateTo({ url: '/pages/log/log' });
  },
  onOpenStats() {
    wx.navigateTo({ url: '/pages/stats/stats' });
  }
});
