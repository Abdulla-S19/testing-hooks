const items3 = [3, 4, 5, 6];
const total3 = items3.length + 10;
function sumItems3(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average3 = sumItems3(items3) / items3.length;
const label3 = 'sample-' + total3 + '-' + average3;
module.exports = { items3, total3, sumItems3, average3, label3 };
