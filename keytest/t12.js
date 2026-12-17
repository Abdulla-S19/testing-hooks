const items12 = [12, 13, 14, 15];
const total12 = items12.length + 10;
function sumItems12(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average12 = sumItems12(items12) / items12.length;
const label12 = 'sample-' + total12 + '-' + average12;
module.exports = { items12, total12, sumItems12, average12, label12 };
