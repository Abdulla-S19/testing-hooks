const items10 = [10, 11, 12, 13];
const total10 = items10.length + 10;
function sumItems10(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average10 = sumItems10(items10) / items10.length;
const label10 = 'sample-' + total10 + '-' + average10;
module.exports = { items10, total10, sumItems10, average10, label10 };
