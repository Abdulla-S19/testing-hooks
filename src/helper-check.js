// a small helper, not a test file
function check(name, fn) {
  console.log('running', name)
  return fn()
}
function double(n) {
  return n * 2
}
test('double works', () => check('double', () => double(2)))
module.exports = { check, double }
