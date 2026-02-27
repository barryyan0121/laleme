Page({
  data: {
    posts: [],
    loading: true
  },
  onShow() {
    this.loadPosts();
  },
  async loadPosts() {
    this.setData({ loading: true });
    try {
      const res = await wx.cloud.callFunction({
        name: 'postList',
        data: { limit: 20 }
      });
      this.setData({ posts: res.result?.data || [], loading: false });
    } catch (err) {
      console.error(err);
      this.setData({ loading: false });
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },
  async onLike(e) {
    const postId = e.currentTarget.dataset.id;
    try {
      await wx.cloud.callFunction({ name: 'postLike', data: { postId } });
      this.loadPosts();
    } catch (err) {
      console.error(err);
      wx.showToast({ title: '点赞失败', icon: 'none' });
    }
  },
  async onReport(e) {
    const postId = e.currentTarget.dataset.id;
    try {
      await wx.cloud.callFunction({
        name: 'reportCreate',
        data: { targetType: 'post', targetId: postId, reason: '不适内容' }
      });
      wx.showToast({ title: '已举报', icon: 'none' });
    } catch (err) {
      console.error(err);
      wx.showToast({ title: '举报失败', icon: 'none' });
    }
  }
});
