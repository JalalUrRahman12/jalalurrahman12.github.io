// A tiny expression language. The browser never executes visitor input as JS.
export function compile(source) {
  if (!source.trim()) throw Error('Type an assignment or print expression first.')
  if (source.length > 500) throw Error('Use a sample of up to 500 characters.')
  const tokens = source.match(/"[^"\n]*"|[a-zA-Z_]\w*|\d+(?:\.\d+)?|\n|[^\s]/g)
  let pos = 0
  const peek = () => tokens[pos]
  function take(expected) {
    const token = tokens[pos++]
    if (expected && token !== expected) throw Error('Expected ' + expected + '.')
    return token
  }
  // Recursive descent with precedence. A node holds an operator and children.
  function atom() {
    const token = take()
    if (token === '(') {
      const inside = expression()
      take(')')
      return inside
    }
    if (token === '-') return ['SUB', ['PUSH', 0], atom()]
    if (token?.startsWith('"') && token.length > 1) return ['PUSH', token.slice(1, -1)]
    if (/^\d/.test(token)) return ['PUSH', Number(token)]
    if (token && /^[a-zA-Z_]/.test(token)) return ['LOAD', token]
    throw Error('Expected a number, quoted string or variable.')
  }
  const ops = new Map([
    ['+', 'ADD'],
    ['-', 'SUB'],
    ['*', 'MUL'],
    ['/', 'DIV'],
  ])
  const priority = (token) => (['*', '/'].includes(token) ? 2 : ops.has(token) ? 1 : 0)
  function expression(min = 1) {
    let left = atom()
    while (priority(peek()) >= min) {
      const op = take()
      left = [ops.get(op), left, expression(priority(op) + 1)]
    }
    return left
  }
  const tree = []
  while (pos < tokens.length) {
    if (['\n', ';'].includes(peek())) {
      take()
      continue
    }
    const name = take()
    if (name === 'print') tree.push(['PRINT', expression()])
    else {
      if (!/^[a-zA-Z_]/.test(name)) throw Error('Start with a variable name or print.')
      take('=')
      tree.push(['STORE', expression(), name])
    }
    if (peek() && !['\n', ';'].includes(peek()))
      throw Error('Unexpected token “' + peek() + '”. Use one statement per line.')
  }
  if (!tree.length) throw Error('Add a statement to run.')
  const code = []
  function emit([op, ...args]) {
    // Postorder means both operands reach the stack before their operator.
    args.filter(Array.isArray).forEach(emit)
    code.push([op, ...args.filter((a) => !Array.isArray(a))])
  }
  tree.forEach(emit)
  const stack = [],
    memory = new Map(),
    output = []
  const trace = code.map(([op, arg]) => {
    if (op === 'PUSH') stack.push(arg)
    else if (op === 'STORE') memory.set(arg, stack.pop())
    else if (op === 'LOAD') {
      if (!memory.has(arg)) throw Error('Assign ' + arg + ' before using it.')
      stack.push(memory.get(arg))
    } else if (op === 'PRINT') output.push(stack.pop())
    else {
      const b = stack.pop(),
        a = stack.pop()
      if (op === 'DIV' && b === 0) throw Error('Division by zero.')
      if (op !== 'ADD' && [a, b].some((v) => typeof v !== 'number'))
        throw Error('Only + works with text.')
      const result = op === 'ADD' ? a + b : op === 'SUB' ? a - b : op === 'MUL' ? a * b : a / b
      if (String(result).length > 1000 || (typeof result === 'number' && !Number.isFinite(result)))
        throw Error('The result is too large for this demo.')
      stack.push(result)
    }
    return [op, arg].join(' ').trim() + '   →   ' + JSON.stringify(stack)
  })
  return [
    tokens.map((t) => (t === '\n' ? '↵' : t)).join('  '),
    tree.map((node) => JSON.stringify(node)).join('\n'),
    code.map(([op, arg], i) => [i, op, JSON.stringify(arg)].join('  ')).join('\n'),
    trace.join('\n') +
      '\n\nOutput  ' +
      (output.length ? output.join('\n') : 'Use print to display a value.'),
  ]
}

// Jobs arrive together. Unfinished jobs return to the tail of the queue.
export function schedule(quantum, bursts = [5, 3, 7]) {
  if (!Number.isInteger(quantum) || quantum < 1) throw Error('Invalid quantum')
  const queue = bursts.map((remaining, id) => ({ remaining, id }))
  const frames = []
  let time = 0
  while (queue.length) {
    const job = queue.shift()
    const duration = Math.min(quantum, job.remaining)
    job.remaining -= duration
    if (job.remaining) queue.push(job)
    time += duration
    frames.push({ id: job.id, duration, time, queue: queue.map((p) => ({ ...p })) })
  }
  return frames
}
export function winner(board) {
  return [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ].find(([i, j, k]) => board[i] && board[i] === board[j] && board[i] === board[k])
}
