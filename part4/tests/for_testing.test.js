const { test, describe } = require('node:test')
const assert = require('node:assert/strict')
const { reverse, average } = require('../utils/for_testing')
describe('reverse', () => {
  test('single character', () => assert.equal(reverse('a'), 'a'))
  test('word', () => assert.equal(reverse('react'), 'tcaer'))
  test('palindrome', () => assert.equal(reverse('saippuakauppias'), 'saippuakauppias'))
})
describe('average', () => {
  test('one value', () => assert.equal(average([1]), 1))
  test('many values', () => assert.equal(average([1, 2, 3, 4, 5, 6]), 3.5))
  test('empty array is zero', () => assert.equal(average([]), 0))
})
