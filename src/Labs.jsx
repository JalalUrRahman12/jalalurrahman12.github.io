import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { compile, schedule, winner } from './engine'
import './labs.css'

const sample = 'x = 5 + 2 * 3\nprint(x)'
function Compiler() {
  const [source, edit] = useState(sample)
  const [result, setResult] = useState(() => compile(sample))
  const [error, setError] = useState('')
  const [stage, select] = useState(0)
  const [running, run] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!running) return
    if (stage === 3) {
      run(false)
      return
    }
    const timer = setTimeout(() => select(stage + 1), 950)
    return () => clearTimeout(timer)
  }, [running, stage])
  function start() {
    try {
      setResult(compile(source))
      setError('')
      select(reduced ? 3 : 0)
      run(!reduced)
    } catch (e) {
      setError(e.message)
      run(false)
    }
  }
  return (
    <div className="demo">
      <h3>Tiny compiler</h3>
      <p>
        Browser recreation of my Python project. Try variables, arithmetic, double-quoted strings
        and print.
      </p>
      <textarea
        aria-label="Source program"
        maxLength={500}
        spellCheck={false}
        value={source}
        onChange={(e) => {
          edit(e.target.value)
          setResult(null)
          setError('')
          run(false)
        }}
      />
      <div className="flex gap-3 items-center">
        <button className="button primary small" onClick={start}>
          Run program
        </button>
        <button
          className="text-action"
          onClick={() => {
            edit(sample)
            setResult(compile(sample))
            select(0)
            run(false)
            setError('')
          }}
        >
          Reset
        </button>
      </div>
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        result && (
          <>
            <div className="stage-tabs">
              {['Tokens', 'AST', 'Bytecode', 'Stack VM'].map((name, i) => (
                <button
                  aria-pressed={stage === i}
                  key={name}
                  onClick={() => {
                    select(i)
                    run(false)
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
            <motion.pre
              aria-live="polite"
              key={stage}
              initial={reduced ? false : { opacity: 0.3 }}
              animate={{ opacity: 1 }}
            >
              {result[stage]}
            </motion.pre>
          </>
        )
      )}
    </div>
  )
}
const jobs = [5, 3, 7]
function Scheduler() {
  const [quantum, setQuantum] = useState(2)
  const [count, seek] = useState(0)
  const [running, run] = useState(false)
  const frames = schedule(quantum, jobs)
  const done = count === frames.length
  const current = frames[count - 1]
  const queue = current?.queue ?? jobs.map((remaining, id) => ({ id, remaining }))
  useEffect(() => {
    if (!running) return
    if (done) {
      run(false)
      return
    }
    const timer = setTimeout(() => seek(count + 1), 680)
    return () => clearTimeout(timer)
  }, [running, count, done])
  function reset() {
    seek(0)
    run(false)
  }
  return (
    <div className="demo scheduler">
      <h3>Round Robin</h3>
      <p>
        Three processes arrive together. Each gets up to one time slice before it rejoins the queue.
      </p>
      <label>
        Time slice (quantum) · {quantum} units
        <input
          type="range"
          min="1"
          max="6"
          value={quantum}
          onChange={(e) => {
            reset()
            setQuantum(Number(e.target.value))
          }}
        />
      </label>
      <div className="mono">Ready queue · time {current?.time ?? 0}</div>
      <div className="queue">
        {queue.map(({ id, remaining }) => (
          <motion.span layout key={id} className={'p' + id}>
            P{id + 1} · {remaining}
          </motion.span>
        ))}
        {done && 'All processes complete'}
      </div>
      <div className="mono">Gantt chart</div>
      <div className="gantt">
        {frames.slice(0, count).map(({ id, time, duration }) => (
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className={'p' + id}
            key={time}
            style={{ width: (duration / 15) * 100 + '%' }}
            title={'P' + (id + 1) + ' · ' + (time - duration) + ' to ' + time}
          >
            P{id + 1}
          </motion.span>
        ))}
      </div>
      <div className="flex justify-between">
        <small>0</small>
        <small>5</small>
        <small>10</small>
        <small>15</small>
      </div>
      <div aria-live="polite" className="my-4">
        {current
          ? 'P' +
            (current.id + 1) +
            ' ran from ' +
            (current.time - current.duration) +
            ' to ' +
            current.time +
            '.'
          : 'P1 goes first.'}
      </div>
      <div className="flex gap-4">
        <button
          className="button small blue"
          onClick={() => {
            if (done) seek(0)
            run(!running)
          }}
        >
          {done ? 'Replay' : running ? 'Pause' : 'Run'}
        </button>
        <button
          className="text-action"
          disabled={done}
          onClick={() => {
            run(false)
            seek(count + 1)
          }}
        >
          Step
        </button>
        <button className="text-action" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}
function Game() {
  const [board, update] = useState(Array(9).fill(null))
  const line = winner(board)
  const turn = board.filter(Boolean).length % 2 ? 'O' : 'X'
  return (
    <div className="demo">
      <h3>Tic Tac Toe</h3>
      <p>Two players on one screen, inspired by my x86 Assembly game.</p>
      <div className="console">
        <div role="status">
          {line ? board[line[0]] + ' WINS' : board.every(Boolean) ? 'DRAW' : turn + ' TO MOVE'}
        </div>
        <div className="board">
          {board.map((mark, i) => (
            <button
              key={i}
              disabled={!!line || !!mark}
              aria-label={'Square ' + (i + 1) + (mark ? ' ' + mark : '')}
              className={line?.includes(i) ? 'won' : ''}
              onClick={() => update(board.map((m, j) => (j === i ? turn : m)))}
            >
              {mark}
            </button>
          ))}
        </div>
        <button onClick={() => update(Array(9).fill(null))}>[ NEW GAME ]</button>
      </div>
    </div>
  )
}
export default function Labs({ id }) {
  if (id === 'compiler') return <Compiler />
  if (id === 'scheduler') return <Scheduler />
  return <Game />
}
