const items4 = [4, 5, 6, 7];
const total4 = items4.length + 10;
function sumItems4(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average4 = sumItems4(items4) / items4.length;
const label4 = 'sample-' + total4 + '-' + average4;
module.exports = { items4, total4, sumItems4, average4, label4 };
