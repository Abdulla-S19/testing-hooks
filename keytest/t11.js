const items11 = [11, 12, 13, 14];
const total11 = items11.length + 10;
function sumItems11(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average11 = sumItems11(items11) / items11.length;
const label11 = 'sample-' + total11 + '-' + average11;
module.exports = { items11, total11, sumItems11, average11, label11 };
