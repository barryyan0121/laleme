'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const jsonFiles = [
  'project.config.json',
  'miniprogram/app.json',
  'miniprogram/pages/home/home.json',
  'miniprogram/pages/log/log.json',
  'miniprogram/pages/stats/stats.json',
  'miniprogram/pages/feed/feed.json',
  'miniprogram/pages/profile/profile.json'
].map((p) => path.join(root, p));

let ok = true;
jsonFiles.forEach((file) => {
  try {
    JSON.parse(fs.readFileSync(file, 'utf8'));
    console.log(`OK: ${path.relative(root, file)}`);
  } catch (err) {
    ok = false;
    console.error(`INVALID JSON: ${path.relative(root, file)}\n${err.message}`);
  }
});

if (!ok) {
  process.exit(1);
}
