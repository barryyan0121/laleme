'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const posts = db.collection('posts');
  const likes = db.collection('likes');

  if (!event.postId) {
    return { ok: false, error: 'postId required' };
  }

  const exist = await likes
    .where({ postId: event.postId, userId: wxContext.OPENID })
    .get();
  if (exist.data.length > 0) {
    return { ok: true, already: true };
  }

  await likes.add({
    data: {
      postId: event.postId,
      userId: wxContext.OPENID,
      createdAt: new Date()
    }
  });

  await posts.doc(event.postId).update({
    data: { likeCount: db.command.inc(1) }
  });

  return { ok: true };
};
