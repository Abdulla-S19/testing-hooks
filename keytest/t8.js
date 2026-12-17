const items8 = [8, 9, 10, 11];
const total8 = items8.length + 10;
function sumItems8(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average8 = sumItems8(items8) / items8.length;
const label8 = 'sample-' + total8 + '-' + average8;
module.exports = { items8, total8, sumItems8, average8, label8 };
