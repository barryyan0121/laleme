# 部署与配置

## 云开发
1. 在微信开发者工具中开启云开发环境
2. 云数据库创建集合: users, logs, posts, comments, likes, reports, moderationQueue
3. 上传云函数 `cloudfunctions/*`
4. 在小程序端调用 `wx.cloud` 接口即可

## 提醒
- 需要申请订阅消息模板
- 在 `pages/profile/profile.js` 中替换 `REMINDER_TEMPLATE_ID`
- 需要云函数定时触发发送订阅消息（可后续新增）

## 导出
- `exportData` 会上传文件到云存储并返回临时下载链接
