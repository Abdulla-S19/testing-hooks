const items9 = [9, 10, 11, 12];
const total9 = items9.length + 10;
function sumItems9(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average9 = sumItems9(items9) / items9.length;
const label9 = 'sample-' + total9 + '-' + average9;
module.exports = { items9, total9, sumItems9, average9, label9 };
