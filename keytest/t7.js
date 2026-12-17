const items7 = [7, 8, 9, 10];
const total7 = items7.length + 10;
function sumItems7(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average7 = sumItems7(items7) / items7.length;
const label7 = 'sample-' + total7 + '-' + average7;
module.exports = { items7, total7, sumItems7, average7, label7 };
