'use strict';

const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const toCsv = (rows) => {
  const header = ['date', 'count', 'timeSlots', 'feeling', 'note'];
  const lines = rows.map((r) => [
    r.date,
    r.count,
    (r.timeSlots || []).join('|'),
    r.feeling,
    (r.note || '').replace(/\n/g, ' ')
  ].join(','));
  return [header.join(','), ...lines].join('\n');
};

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const logs = db.collection('logs');
  const res = await logs.where({ userId: wxContext.OPENID }).get();

  const format = event.format || 'csv';
  const content = format === 'json' ? JSON.stringify(res.data) : toCsv(res.data);

  const fileName = `export_${wxContext.OPENID}_${Date.now()}.${format === 'json' ? 'json' : 'csv'}`;
  const upload = await cloud.uploadFile({
    cloudPath: `exports/${fileName}`,
    fileContent: Buffer.from(content)
  });

  const fileUrlRes = await cloud.getTempFileURL({ fileList: [upload.fileID] });
  return { fileUrl: fileUrlRes.fileList[0].tempFileURL };
};
