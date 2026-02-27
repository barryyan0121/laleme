'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const db = cloud.database();
  const posts = db.collection('posts');
  const limit = event.limit || 20;

  const res = await posts
    .where({ status: 'active' })
    .orderBy('createdAt', 'desc')
    .limit(limit)
    .get();

  return { data: res.data };
};
