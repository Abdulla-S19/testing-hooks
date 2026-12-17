const items1 = [1, 2, 3, 4];
const total1 = items1.length + 10;
function sumItems1(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average1 = sumItems1(items1) / items1.length;
const label1 = 'sample-' + total1 + '-' + average1;
module.exports = { items1, total1, sumItems1, average1, label1 };
