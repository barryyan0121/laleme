Page({
  data: {
    reminderTime: '20:30',
    privacyDefault: '仅自己可见'
  },
  onReminderChange(e) {
    this.setData({ reminderTime: e.detail.value });
  },
  async onSubscribeReminder() {
    try {
      await wx.requestSubscribeMessage({
        tmplIds: ['REMINDER_TEMPLATE_ID']
      });
      wx.showToast({ title: '已订阅提醒', icon: 'success' });
    } catch (err) {
      console.error(err);
      wx.showToast({ title: '订阅失败', icon: 'none' });
    }
  },
  async onExport() {
    try {
      const res = await wx.cloud.callFunction({
        name: 'exportData',
        data: { format: 'csv' }
      });
      const fileUrl = res.result?.fileUrl || '';
      if (fileUrl) {
        wx.setClipboardData({ data: fileUrl });
        wx.showToast({ title: '导出链接已复制', icon: 'none' });
      } else {
        wx.showToast({ title: '导出失败', icon: 'none' });
      }
    } catch (err) {
      console.error(err);
      wx.showToast({ title: '导出失败', icon: 'none' });
    }
  }
});
