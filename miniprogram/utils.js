const pad2 = (n) => (n < 10 ? `0${n}` : `${n}`);

const formatDate = (d) => {
  const y = d.getFullYear();
  const m = pad2(d.getMonth() + 1);
  const day = pad2(d.getDate());
  return `${y}-${m}-${day}`;
};

const todayString = () => formatDate(new Date());

module.exports = {
  formatDate,
  todayString
};
