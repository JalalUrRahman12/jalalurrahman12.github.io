import { useEffect, useState, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { CoverScene, ProjectScene } from './ProjectScene'
import { projects } from './data'

const featured = projects.slice(0, 4)
const ease = [0.2, 0.75, 0.15, 1]
const digits = (n) => String(n).padStart(2, '0')

export function ProjectLinks({ project }) {
  return project.links.map(([label, url]) => (
    <a key={url} className="text-action" href={url} target="_blank" rel="noopener noreferrer">
      {label}
      <ArrowUpRight aria-hidden="true" />
    </a>
  ))
}

export function Showcase({ open }) {
  const [index, set] = useState(0)
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const reveal = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(12% 8% 12% 8%)', 'inset(0% 0% 0% 0%)'],
  )
  const item = featured[index]
  function move(delta) {
    set((i) => (i + delta + featured.length) % featured.length)
  }
  return (
    <div className="gallery" ref={ref} aria-label="Featured projects">
      <motion.div
        className="cover"
        style={reduce ? {} : { clipPath: reveal }}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 55) move(info.offset.x < 0 ? 1 : -1)
        }}
      >
        <CoverScene key={index} index={index} />
        <button aria-label={'Open ' + item.title} onClick={() => open(item.id)}>
          <ArrowUpRight />
        </button>
      </motion.div>
      <div className="gallery-copy">
        <div className="gallery-nav">
          <span className="mono">
            <b>{digits(index + 1)}</b> / 04
          </span>
          <div className="flex gap-2">
            <button aria-label="Previous project" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next project" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <motion.div
          className="gallery-info"
          aria-live="polite"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, ease }}
          key={item.id}
        >
          <p className="mono">{item.area}</p>
          <h3>{item.title}</h3>
          <small>
            {index === 0 ? 'Final year project · Team of 2 · ' : ''}
            {item.year}
          </small>
          <p className="body-large">{item.description}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button className="text-action" onClick={() => open(item.id)}>
              {index === 0 ? 'Read case study' : index === 3 ? 'Try the compiler' : 'Explore project'}
              <ArrowUpRight />
            </button>
            <ProjectLinks project={item} />
          </div>
        </motion.div>
      </div>
      <div className="gallery-tabs">
        {featured.map((p, i) => (
          <button key={p.id} aria-pressed={i === index} onClick={() => set(i)}>
            <span className="mono">{digits(i + 1)}</span>
            {p.title}
            {i === index && <motion.i layoutId="project-tab" />}
          </button>
        ))}
      </div>
    </div>
  )
}

// Seconds on the narration track. Cuts fall in the pauses between projects.
const starts = [0, 7.9, 15.2, 23.1]
const total = 32
const captions = [
  [0, 'We planted bugs on a web page.'],
  [2.25, 'Could our AI agent find them?'],
  [4.27, 'WebSpector did.'],
  [5.79, 'It even suggested how to fix them.'],
  [7.9, 'With DevFolio, recruiters can search by skill,'],
  [11.57, 'then jump straight into a developer’s GitHub projects.'],
  [15.2, '“Jarvis, pause the music.”'],
  [17.7, 'That’s all it takes.'],
  [19.04, 'My Windows assistant listens for its wake word offline.'],
  [23.1, 'And here’s my tiny compiler turning code into bytecode.'],
  [27.13, 'The stack machine multiplies six by seven.'],
  [30.6, 'Forty-two.'],
]
const sceneAt = (time) => starts.findLastIndex((start) => time >= start)
const stamp = (t) => '0:' + digits(Math.floor(t))

export function ReelFrame({ time, reduce = false }) {
  const index = sceneAt(time)
  const item = featured[index]
  const progress = (time - starts[index]) / ((starts[index + 1] ?? total) - starts[index])
  const caption = captions.findLast(([start]) => time >= start)[1]
  return (
    <div className="reel-shot">
      <div className="reel-top mono">
        <strong>Jalal Ur Rahman</strong> <span>Project reel</span>
      </div>
      <div className="reel-composition" key={index}>
        <div className="reel-text">
          <span className="mono">{digits(index + 1)} / 04</span>
          <h2>{item.title}</h2>
          <div className="reel-area">{item.area}</div>
        </div>
        <div className="reel-art">
          <ProjectScene index={index} progress={reduce ? undefined : progress} />
        </div>
      </div>
      <div className="subtitles">
        <span key={caption}>{caption}</span>
      </div>
      <div className="scene-strip" aria-hidden="true">
        {starts.map((s, i) => (
          <div key={s} style={{ flex: (starts[i + 1] ?? total) - s }}>
            <i
              style={{ transform: 'scaleX(' + (index === i ? progress : index > i ? 1 : 0) + ')' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function Reel({ open }) {
  const reduce = useReducedMotion()
  const audio = useRef(null)
  const [playing, play] = useState(!reduce)
  const [time, setTime] = useState(0)
  const [muted, mute] = useState(false)
  const [silent, setSilent] = useState(false)
  // GitHub Pages supports byte ranges. Let the browser start playback while
  // the MP3 is downloading. Basic local HTTP servers may need a seekable blob.
  const stream = window.location.protocol === 'https:'
  const [track, setTrack] = useState(stream ? './showreel-soundtrack.mp3' : null)
  const [buffering, setBuffering] = useState(true)
  useEffect(() => {
    if (stream) return
    let url
    const controller = new AbortController()
    fetch('./showreel-soundtrack.mp3', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error('No soundtrack')
        return response.blob()
      })
      .then((blob) => {
        if (controller.signal.aborted) return
        url = URL.createObjectURL(blob)
        setTrack(url)
      })
      .catch(() => {
        if (!controller.signal.aborted) setSilent(true)
      })
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [stream])
  const index = sceneAt(time)
  const item = featured[index]
  const position = useRef(0)
  function update(t) {
    position.current = Math.min(total, Math.max(0, t))
    setTime(position.current)
    if (position.current === total) play(false)
  }
  function seek(t) {
    if (track && !silent) audio.current.currentTime = t
    update(t)
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden) play(false)
    }
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])
  useEffect(() => {
    const el = audio.current
    if (!playing || (!track && !silent)) return
    let live = true
    if (!silent)
      el.play().catch((error) => {
        if (!live) return
        if (error.name === 'NotAllowedError') play(false)
        else setSilent(true)
      })
    // The audio clock drives every cue. Fall back to caption-only playback on media failure.
    let prev = performance.now()
    const timer = setInterval(() => {
      const now = performance.now()
      update(silent ? position.current + (now - prev) / 1000 : el.currentTime)
      prev = now
    }, 33)
    return () => {
      live = false
      clearInterval(timer)
      el.pause()
    }
  }, [playing, silent, track])
  function toggle() {
    if (time >= total) seek(0)
    play(!playing)
  }
  function jump(delta) {
    seek(starts[(index + delta + starts.length) % starts.length])
  }
  return (
    <div
      className="reel"
      aria-label="Project showreel"
      onKeyDown={(e) => {
        if (e.target.tagName === 'INPUT') return
        if (e.key === 'ArrowRight') jump(1)
        if (e.key === 'ArrowLeft') jump(-1)
      }}
    >
      <audio
        ref={audio}
        src={track ?? undefined}
        onLoadedMetadata={(e) => {
          if (position.current > 0) e.currentTarget.currentTime = position.current
        }}
        preload="auto"
        muted={muted}
        onPlaying={() => setBuffering(false)}
        onWaiting={() => setBuffering(true)}
        onEnded={() => update(total)}
        onError={() => setSilent(true)}
      />
      <ReelFrame time={time} reduce={reduce} />
      {playing && buffering && !silent && (
        <div className="reel-loading" role="status">Loading audio…</div>
      )}
      <input
        type="range"
        min="0"
        max={total}
        step="0.1"
        aria-label="Showreel position"
        aria-valuetext={stamp(time) + ' of 0:32, ' + item.title}
        value={time}
        onChange={(e) => seek(Number(e.target.value))}
      />
      <div className="controls">
        <button aria-label="Previous scene" onClick={() => jump(-1)}>
          <ArrowLeft />
        </button>
        <button
          className="playback"
          aria-label={time === total ? 'Replay reel' : playing ? 'Pause reel' : 'Play reel'}
          onClick={toggle}
        >
          {time === total ? <RotateCcw /> : playing ? <Pause /> : <Play />}
        </button>
        <button aria-label="Next scene" onClick={() => jump(1)}>
          <ArrowRight />
        </button>
        {silent ? (
          <small role="status">Captions only</small>
        ) : (
          <button
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            onClick={() => mute(!muted)}
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
        )}
        <span className="mono">{stamp(time)} / 0:32</span>
        <button className="text-action" onClick={() => open(item.id)}>
          Open project <ArrowUpRight />
        </button>
      </div>
    </div>
  )
}
