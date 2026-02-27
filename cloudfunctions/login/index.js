'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async () => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const users = db.collection('users');

  const existing = await users.doc(wxContext.OPENID).get().catch(() => null);
  if (!existing || !existing.data) {
    await users.doc(wxContext.OPENID).set({
      data: {
        _id: wxContext.OPENID,
        createdAt: new Date(),
        nickname: `匿名${wxContext.OPENID.slice(0, 4)}`,
        settings: {
          reminderTime: '20:30',
          privacyDefault: 'private'
        }
      }
    });
  }

  return {
    openid: wxContext.OPENID
  };
};
