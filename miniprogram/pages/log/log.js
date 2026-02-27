const { todayString } = require('../../utils');

Page({
  data: {
    date: todayString(),
    count: 1,
    timeSlots: ['上午'],
    feeling: '舒服',
    note: '',
    isPublic: false,
    saving: false
  },
  onDateChange(e) {
    this.setData({ date: e.detail.value });
  },
  onCountChange(e) {
    this.setData({ count: Number(e.detail.value) || 0 });
  },
  onTimeSlotsChange(e) {
    const { value } = e.detail;
    this.setData({ timeSlots: value });
  },
  onFeelingChange(e) {
    this.setData({ feeling: e.detail.value });
  },
  onNoteInput(e) {
    this.setData({ note: e.detail.value });
  },
  onTogglePublic() {
    this.setData({ isPublic: !this.data.isPublic });
  },
  async onSave() {
    if (this.data.count <= 0) {
      wx.showToast({ title: '次数需大于 0', icon: 'none' });
      return;
    }
    this.setData({ saving: true });
    try {
      await wx.cloud.callFunction({
        name: 'logUpsert',
        data: {
          date: this.data.date,
          count: this.data.count,
          timeSlots: this.data.timeSlots,
          feeling: this.data.feeling,
          note: this.data.note,
          isPublic: this.data.isPublic
        }
      });
      wx.showToast({ title: '已保存', icon: 'success' });
      wx.navigateBack();
    } catch (err) {
      console.error(err);
      wx.showToast({ title: '保存失败', icon: 'none' });
    } finally {
      this.setData({ saving: false });
    }
  }
});
