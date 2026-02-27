'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const comments = db.collection('comments');
  const posts = db.collection('posts');

  if (!event.postId || !event.content) {
    return { ok: false, error: 'postId and content required' };
  }

  await comments.add({
    data: {
      postId: event.postId,
      authorId: wxContext.OPENID,
      content: event.content,
      createdAt: new Date(),
      status: 'active'
    }
  });

  await posts.doc(event.postId).update({
    data: { commentCount: db.command.inc(1) }
  });

  return { ok: true };
};
