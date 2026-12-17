const items5 = [5, 6, 7, 8];
const total5 = items5.length + 10;
function sumItems5(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average5 = sumItems5(items5) / items5.length;
const label5 = 'sample-' + total5 + '-' + average5;
module.exports = { items5, total5, sumItems5, average5, label5 };
