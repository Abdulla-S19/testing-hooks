const items6 = [6, 7, 8, 9];
const total6 = items6.length + 10;
function sumItems6(list) {
  let result = 0;
  for (const value of list) result += value;
  return result;
}
const average6 = sumItems6(items6) / items6.length;
const label6 = 'sample-' + total6 + '-' + average6;
module.exports = { items6, total6, sumItems6, average6, label6 };
