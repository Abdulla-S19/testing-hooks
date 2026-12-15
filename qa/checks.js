const { login } = require('../testscript/login')
test('login returns ok', () => {
  expect(login()).toBe('ok')
})
test('login is a function', () => {
  expect(typeof login).toBe('function')
})
