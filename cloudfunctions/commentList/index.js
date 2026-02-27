'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const db = cloud.database();
  const comments = db.collection('comments');
  const limit = event.limit || 50;

  if (!event.postId) {
    return { ok: false, error: 'postId required' };
  }

  const res = await comments
    .where({ postId: event.postId, status: 'active' })
    .orderBy('createdAt', 'asc')
    .limit(limit)
    .get();

  return { data: res.data };
};
