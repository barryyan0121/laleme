App({
  async onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        traceUser: true
      });
      try {
        const res = await wx.cloud.callFunction({ name: 'login' });
        this.globalData.user = { openid: res.result?.openid };
      } catch (err) {
        console.error('login failed', err);
      }
    }
  },
  globalData: {
    user: null
  }
});
