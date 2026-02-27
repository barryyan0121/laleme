const { todayString } = require('../../utils');

const buildPostContent = (data) => {
  const parts = [];
  parts.push(`次数 ${data.count}`);
  if (data.timeSlots.length) {
    parts.push(`时间 ${data.timeSlots.join('、')}`);
  }
  if (data.feeling) {
    parts.push(`感受 ${data.feeling}`);
  }
  if (data.note) {
    parts.push(`备注 ${data.note}`);
  }
  return parts.join('，');
};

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
      const res = await wx.cloud.callFunction({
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

      if (this.data.isPublic) {
        await wx.cloud.callFunction({
          name: 'postCreate',
          data: {
            logId: res.result?.id,
            content: buildPostContent(this.data)
          }
        });
      }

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
