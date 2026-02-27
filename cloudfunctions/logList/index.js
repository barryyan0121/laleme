'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const _ = db.command;
  const logs = db.collection('logs');

  const dateFrom = event.dateFrom;
  const dateTo = event.dateTo;

  const query = { userId: wxContext.OPENID };
  if (dateFrom && dateTo) {
    query.date = _.gte(dateFrom).and(_.lte(dateTo));
  }

  const res = await logs.where(query).orderBy('date', 'desc').get();
  return { data: res.data };
};
