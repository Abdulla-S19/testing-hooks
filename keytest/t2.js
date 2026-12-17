const items2 = [2, 3, 4, 5];
const total2 = items2.length + 10;
function sumItems2(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average2 = sumItems2(items2) / items2.length;
const label2 = 'sample-' + total2 + '-' + average2;
module.exports = { items2, total2, sumItems2, average2, label2 };
