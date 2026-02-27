'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const pad2 = (n) => (n < 10 ? `0${n}` : `${n}`);
const formatDate = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const _ = db.command;
  const logs = db.collection('logs');

  const now = new Date();
  const start = new Date(now);
  const range = event.range || 'week';

  if (range === 'month') {
    start.setDate(1);
  } else {
    start.setDate(now.getDate() - 6);
  }

  const res = await logs
    .where({
      userId: wxContext.OPENID,
      date: _.gte(formatDate(start))
    })
    .get();

  const data = res.data || [];
  const weekCount = data.reduce((sum, it) => sum + (it.count || 0), 0);

  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthRes = await logs
    .where({
      userId: wxContext.OPENID,
      date: _.gte(formatDate(monthStart))
    })
    .get();

  const monthCount = (monthRes.data || []).reduce((sum, it) => sum + (it.count || 0), 0);

  const timeDistribution = [
    { label: '上午', value: 0 },
    { label: '下午', value: 0 },
    { label: '晚上', value: 0 }
  ];
  data.forEach((log) => {
    (log.timeSlots || []).forEach((slot) => {
      const item = timeDistribution.find((t) => t.label === slot);
      if (item) item.value += 1;
    });
  });

  // streak calculation
  const allRes = await logs.where({ userId: wxContext.OPENID }).orderBy('date', 'desc').get();
  const dates = new Set((allRes.data || []).map((d) => d.date));
  let streakDays = 0;
  const cursor = new Date(now);
  while (dates.has(formatDate(cursor))) {
    streakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    weekCount,
    monthCount,
    streakDays,
    timeDistribution
  };
};
