'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const db = cloud.database();
  const moderationQueue = db.collection('moderationQueue');
  const posts = db.collection('posts');
  const comments = db.collection('comments');

  if (!event.targetType || !event.targetId || !event.action) {
    return { ok: false, error: 'targetType, targetId, action required' };
  }

  if (event.targetType === 'post') {
    await posts.doc(event.targetId).update({
      data: { status: event.action === 'hide' ? 'hidden' : 'active' }
    });
  }
  if (event.targetType === 'comment') {
    await comments.doc(event.targetId).update({
      data: { status: event.action === 'hide' ? 'hidden' : 'active' }
    });
  }

  const res = await moderationQueue
    .where({ targetType: event.targetType, targetId: event.targetId })
    .get();
  if (res.data.length > 0) {
    await moderationQueue.doc(res.data[0]._id).update({
      data: {
        status: 'done',
        reviewedBy: 'admin',
        reviewedAt: new Date(),
        action: event.action
      }
    });
  }

  return { ok: true };
};
