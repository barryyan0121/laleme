'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const reports = db.collection('reports');
  const moderationQueue = db.collection('moderationQueue');

  if (!event.targetType || !event.targetId || !event.reason) {
    return { ok: false, error: 'targetType, targetId, reason required' };
  }

  const res = await reports.add({
    data: {
      targetType: event.targetType,
      targetId: event.targetId,
      reason: event.reason,
      reporterId: wxContext.OPENID,
      createdAt: new Date(),
      status: 'pending'
    }
  });

  await moderationQueue.add({
    data: {
      targetType: event.targetType,
      targetId: event.targetId,
      status: 'pending',
      reviewedBy: null,
      reviewedAt: null,
      action: null
    }
  });

  return { ok: true, id: res._id };
};
