'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const posts = db.collection('posts');

  if (!event.logId || !event.content) {
    return { ok: false, error: 'logId and content required' };
  }

  const existing = await posts
    .where({ logId: event.logId, authorId: wxContext.OPENID })
    .get();
  if (existing.data.length > 0) {
    return { ok: true, id: existing.data[0]._id, already: true };
  }

  const res = await posts.add({
    data: {
      logId: event.logId,
      authorId: wxContext.OPENID,
      content: event.content,
      createdAt: new Date(),
      likeCount: 0,
      commentCount: 0,
      status: 'active'
    }
  });

  return { ok: true, id: res._id };
};
