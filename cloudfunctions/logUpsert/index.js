'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const logs = db.collection('logs');

  const date = event.date;
  if (!date) {
    return { ok: false, error: 'date required' };
  }

  const existing = await logs
    .where({ userId: wxContext.OPENID, date })
    .get();

  const payload = {
    userId: wxContext.OPENID,
    date,
    count: Number(event.count) || 0,
    timeSlots: event.timeSlots || [],
    feeling: event.feeling || '一般',
    note: event.note || '',
    isPublic: !!event.isPublic,
    createdAt: new Date()
  };

  if (existing.data.length > 0) {
    const docId = existing.data[0]._id;
    await logs.doc(docId).update({ data: payload });
    return { ok: true, id: docId };
  }

  const res = await logs.add({ data: payload });
  return { ok: true, id: res._id };
};
