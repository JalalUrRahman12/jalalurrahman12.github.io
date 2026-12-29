import test from 'node:test'
import assert from 'node:assert/strict'
import { compile, schedule, winner } from '../src/engine.js'

test('compiler preserves precedence, strings, grouping and memory', () => {
  const [tokens, tree, code, trace] = compile('a = 2 + 3 * 4\nprint(a)\nprint(-(a+1))\nprint("ok")')
  assert.match(tokens, /print/)
  assert.match(tree, /STORE/)
  assert.ok(code.indexOf('MUL') < code.indexOf('ADD'))
  assert.ok(trace.endsWith('14\n-15\nok'))
  assert.ok(compile('print(8/2/2)')[3].endsWith('2'))
})
test('invalid syntax and unbounded output are rejected', () => {
  for (const source of [
    '',
    'bad()',
    'print(1/0)',
    'print(a)',
    'x = 1 @ 3',
    'print("oops)',
    'x = "a"\n' + 'x=x+x\n'.repeat(20),
  ]) {
    assert.throws(() => compile(source))
  }
})
test('each process receives its entire burst for every allowed quantum', () => {
  for (let q = 1; q <= 6; q++) {
    const slices = schedule(q)
    assert.equal(slices.at(-1).time, 15)
    assert.deepEqual(slices.at(-1).queue, [])
    assert.deepEqual(
      slices.slice(0, 3).map((f) => f.id),
      [0, 1, 2],
    )
    assert.ok(slices.every((f) => f.duration <= q))
    assert.deepEqual(
      [0, 1, 2].map((id) => slices.reduce((n, f) => (f.id === id ? n + f.duration : n), 0)),
      [5, 3, 7],
    )
  }
  assert.throws(() => schedule(0))
})
test('game detects rows, columns, diagonals and draws', () => {
  for (const line of [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]) {
    assert.deepEqual(
      winner(Array.from({ length: 9 }, (_, i) => (line.includes(i) ? 'X' : null))),
      line,
    )
  }
  assert.equal(winner([...'XOXXOOOXX']), undefined)
})
