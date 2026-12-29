import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowDown,
  Globe2,
  Menu,
  Play,
  X,
  Command,
} from 'lucide-react'
import { person, nav } from './data'
import Ascii from './Ascii'
import { ScanLine, Image } from 'lucide-react'
import { Sections, Overlay, Socials, Resume } from './Sections'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'

const ease = [0.16, 1, 0.3, 1]
function Header({ open }) {
  const [menu, toggle] = useState(false)
  const [current, setCurrent] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const trigger = useRef(null)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const sections = Object.keys(nav)
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    function update() {
      setScrolled(window.scrollY > 24)
      setCurrent(
        sections.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.4).at(-1)?.id ||
          '',
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    if (menu) document.querySelector('#main-nav a')?.focus()
  }, [menu])
  function launch(id) {
    toggle(false)
    open(id)
  }
  return (
    <header
      className={scrolled || menu ? 'solid' : ''}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          toggle(false)
          trigger.current.focus()
        }
      }}
    >
      <div className="wrap mast">
        <a
          className="brand"
          href="#home"
          onClick={() => toggle(false)}
          aria-label="Jalal Ur Rahman, home"
        >
          <img width="52" height="39" src="./mark.svg" alt="" />
        </a>
        <nav aria-label="Main" id="main-nav" className={menu ? 'shown' : ''}>
          {Object.entries(nav).map(([key, label]) => (
            <a
              key={key}
              href={'#' + key}
              aria-current={current === key ? 'location' : undefined}
              onClick={() => toggle(false)}
            >
              {label}
            </a>
          ))}
          <button className="menu-cmd" onClick={() => launch('commands')}>
            Quick search <Command size={17} />
          </button>
        </nav>
        <div className="mast-actions">
          <button
            className="shortcut"
            title="Quick search (Ctrl or ⌘ K)"
            onClick={() => launch('commands')}
            aria-label="Open commands"
          >
            <Command size={17} />
            <span>K</span>
          </button>
          <button className="button small outline" onClick={() => launch('recruiter')}>
            Recruiter mode <ArrowUpRight />
          </button>
          <button
            className="hamburger"
            onClick={() => toggle(!menu)}
            ref={trigger}
            aria-controls="main-nav"
            aria-label="Toggle navigation"
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
function LocalTime() {
  const [date, setDate] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])
  const time = date.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
  })
  return (
    <span className="place">
      <Globe2 size={17} />
      {person.location}
      <i />
      {time}
    </span>
  )
}

// The portrait, printed disc and registration lines move at different depths.
function Portrait({ x, y, progress, ascii }) {
  const photo = useRef(null)
  const reduce = useReducedMotion()
  const discX = useTransform(x, [-1, 1], [-22, 22])
  const discY = useTransform(y, [-1, 1], [-12, 12])
  const shift = useTransform(progress, [0, 1], ['0%', '21%'])
  const depth = useTransform(progress, [0, 1], [1, 1.12])
  const offset = useTransform(x, [-1, 1], [10, -10])
  const drop = useTransform(progress, [0, 1], ['0%', '9%'])
  return (
    <motion.div
      aria-hidden="true"
      className="portrait"
      style={reduce ? {} : { y: shift, scale: depth }}
    >
      <motion.div
        className="sun"
        style={reduce ? {} : { x: discX, y: discY }}
        initial={reduce ? false : { scale: 0.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.15, ease }}
      >
        <div className="sun-ink" />
        <div className="cuts" />
      </motion.div>
      <motion.div
        className="photo"
        style={reduce ? {} : { x: offset, y: drop }}
        initial={reduce ? false : { opacity: 0, scale: 1.1, clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ ease, duration: 1.18, delay: 0.08 }}
      >
        <img
          ref={photo}
          src="./jalal-1120.webp"
          srcSet="./jalal-580.webp 580w, ./jalal-1120.webp 1120w"
          sizes="(max-width:700px) 98vw, 52vw"
          alt=""
          fetchPriority="high"
          width="1120"
          height="1400"
        />
        <Ascii photo={photo} active={ascii} />
      </motion.div>
    </motion.div>
  )
}
function Hero({ open }) {
  const reduce = useReducedMotion()
  const hero = useRef(null)
  const [ascii, setAscii] = useState(false)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const lift = useTransform(scrollYProgress, [0, 1], [0, -100])
  const fade = useTransform(scrollYProgress, [0.18, 0.85], [1, 0])
  const mx = useMotionValue(0),
    my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 85, damping: 21 }),
    y = useSpring(my, { stiffness: 85, damping: 21 })
  function track(e) {
    if (reduce || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    mx.set((2 * (e.clientX - box.left)) / box.width - 1)
    my.set((2 * (e.clientY - box.top)) / box.height - 1)
  }
  const enter = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 23 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.72, delay, ease },
  })
  return (
    <section
      className="hero"
      ref={hero}
      aria-label="Introduction"
      onPointerMove={track}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      <div className="wrap hero-inner">
        <Portrait x={x} y={y} progress={scrollYProgress} ascii={ascii} />
        <motion.button
          {...enter(0.65)}
          className="switch-mode mono"
          onClick={() => setAscii((a) => !a)}
          aria-pressed={ascii}
          aria-label="ASCII portrait"
          title="Switch between photography and ASCII art"
        >
          {ascii ? <Image size={17} /> : <ScanLine size={17} />}
          {ascii ? 'Photo' : 'ASCII'}
        </motion.button>
        <motion.div className="intro" style={reduce ? {} : { y: lift, opacity: fade }}>
          <motion.div className="eyebrow mono" {...enter(0.05)}>
            <span />
            {person.role}
          </motion.div>
          <h1 aria-label={person.name}>
            {['Jalal Ur', 'Rahman'].map((line, i) => (
              <span className="mask" key={line}>
                <motion.span
                  initial={reduce ? false : { y: '108%', rotate: 3 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.92, delay: 0.08 + i * 0.12, ease }}
                >
                  {line}
                  {i === 1 && <b>.</b>}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="lead" {...enter(0.39)}>
            {person.intro}
          </motion.p>
          <motion.div className="actions" {...enter(0.48)}>
            <a className="button primary" href="#work">
              Explore work <ArrowDownRight />
            </a>
            <button
              title="32 seconds with English narration, music and captions"
              className="watch"
              onClick={() => open('reel')}
            >
              <span>
                <Play size={15} fill="currentColor" />
              </span>
              Play showreel
            </button>
            {__HAS_RESUME__ && <Resume />}
          </motion.div>
        </motion.div>
        <motion.div className="hero-foot" {...enter(0.62)}>
          <Socials />
          <a className="scroll mono" href="#work">
            <ArrowDown size={16} /> Scroll to explore
          </a>
          <LocalTime />
        </motion.div>
      </div>
    </section>
  )
}
function App() {
  const [page, open] = useState(null)
  useEffect(() => {
    function key(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open((p) => (p === 'commands' ? null : 'commands'))
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <div id="home">
        <Header open={open} />
        <main>
          <Hero open={open} />
          <Sections open={open} />
        </main>
      </div>
      {page && <Overlay page={page} open={open} />}
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
