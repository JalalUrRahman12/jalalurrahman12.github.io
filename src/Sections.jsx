import { CoverScene } from './ProjectScene'
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  BriefcaseBusiness,
  X,
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Download,
  Printer,
  Search,
  Play,
  Plus,
  Terminal,
  Cpu,
  Gamepad2,
  ChevronDown,
  ScanEye,
  Workflow,
  MousePointer2,
  Bug,
  RotateCcw,
  Pause,
  Code2,
  Mic,
  AudioLines,
  Database,
  Users,
  Dice5,
} from 'lucide-react'
import { ProjectLinks, Reel, Showcase } from './Showcase'
import { person, nav, projects, papers, researchStatus, stages, skills } from './data'
const Labs = lazy(() => import('./Labs'))
const icons = new Map([
  ['webspector', ScanEye],
  ['devfolio', Users],
  ['jarvis', Mic],
  ['compiler', Code2],
  ['harmonic', AudioLines],
  ['tourism', Database],
  ['scheduler', Cpu],
  ['ttt', Gamepad2],
  ['snake', Dice5],
])
const labs = { compiler: 'Tiny compiler', scheduler: 'CPU scheduler', ttt: 'Tic Tac Toe' }
const byId = (id) => projects.find((p) => p.id === id)

function Reveal({ children, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 32px' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
export function Socials() {
  return (
    <div className="social flex items-center gap-5">
      <a href={person.github} aria-label="GitHub" title="GitHub">
        <Github />
      </a>
      <a href={person.linkedin} aria-label="LinkedIn" title="LinkedIn">
        <Linkedin />
      </a>
      <a href={'mailto:' + person.email} aria-label="Email Jalal" title={person.email}>
        <Mail />
      </a>
    </div>
  )
}
function Pipeline() {
  const [index, select] = useState(0)
  const [playing, play] = useState(false)
  const reduce = useReducedMotion()
  const steps = [ScanEye, Workflow, MousePointer2, Bug]
  const [name, desc, label, output] = stages[index]
  useEffect(() => {
    if (!playing) return
    if (index === 3) {
      play(false)
      return
    }
    const timer = setTimeout(() => select(index + 1), 2500)
    return () => clearTimeout(timer)
  }, [index, playing])
  const Icon = steps[index]
  return (
    <div className="pipeline">
      <div className="flex justify-between items-center mono">
        <span className="flex gap-2 items-center">
          <Terminal size={17} /> WebSpector
        </span>
        <span>Simulation</span>
      </div>
      <div className="steps">
        {steps.map((Step, i) => (
          <button
            key={i}
            aria-pressed={i === index}
            onClick={() => {
              select(i)
              play(false)
            }}
          >
            <Step size={23} />
            {stages[i][0]}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <motion.div
          key={index}
          initial={reduce ? false : { opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="result"
        >
          <div className="mono flex gap-2 items-center">
            <Icon size={18} />
            {label}
          </div>
          <p>{output}</p>
          {index === 0 && (
            <div className="observation" aria-hidden="true">
              <span>Search</span>
              <Search size={17} />
              {!reduce && (
                <motion.i
                  initial={{ left: 0 }}
                  animate={{ left: '99%' }}
                  transition={{ duration: 1.4 }}
                />
              )}
            </div>
          )}
          {index === 3 && <small>Sample severity · Medium</small>}
        </motion.div>
        <p className="explain">
          <strong>{name}.</strong> {desc}
        </p>
      </div>
      <button
        className="text-action"
        onClick={() => {
          if (index === 3) select(0)
          play(!playing)
        }}
      >
        {playing ? <Pause /> : index === 3 ? <RotateCcw /> : <Play />}
        {playing
          ? 'Pause'
          : index === 3
            ? 'Replay simulation'
            : index === 0
              ? 'Run simulation'
              : 'Continue simulation'}
      </button>
    </div>
  )
}
function Work({ open }) {
  const [more, setMore] = useState(false)
  const initialCount = 6
  const remaining = projects.length - initialCount
  return (
    <section id="work" className="wrap block-section">
      <Label n="01">Portfolio</Label>
      <h2>
        Selected work<span>.</span>
      </h2>
      <Showcase open={open} />
      <Reveal className="feature">
        <div>
          <div className="mono">WebSpector &nbsp; / &nbsp; Interactive test</div>
          <h3>How does an agent spot a bug?</h3>
          <p className="body-large">
            Follow a search button through four stages of an accessibility check. Pick any stage or
            run the full simulation.
          </p>
        </div>
        <Pipeline />
      </Reveal>
      <h3 className="index-title">Project index</h3>
      {projects.slice(1, more ? undefined : initialCount).map((p, i) => {
        const Icon = icons.get(p.id) ?? Code2
        return (
          <Reveal key={p.id}>
            <button className="project-row" onClick={() => open(p.id)}>
              <span className="mono">{String(i + 2).padStart(2, '0')}</span>
              <Icon />
              <strong>{p.title}</strong>
              <span>{p.area}</span>
              <small>{p.year}</small>
              <ArrowUpRight />
            </button>
          </Reveal>
        )
      })}
      {remaining > 0 && (
        <button className="text-action mt-6" aria-expanded={more} onClick={() => setMore(!more)}>
          {more ? 'Show fewer projects' : 'Show ' + remaining + ' more project' + (remaining === 1 ? '' : 's')}
          <ChevronDown style={{ rotate: more ? '180deg' : '0deg' }} />
        </button>
      )}
    </section>
  )
}
function Label({ n, children }) {
  return (
    <div className="label mono">
      <span>[ {n} ]</span>
      {children}
    </div>
  )
}
function LabMenu({ open }) {
  return (
    <div className="lab-links">
      {Object.entries(labs).map(([id, name], i) => {
        const Icon = [Terminal, Cpu, Gamepad2][i]
        return (
          <button
            key={id}
            aria-label={id === 'ttt' ? 'Play Tic Tac Toe' : name}
            onClick={() => open(id)}
          >
            <Icon />
            <span>{name}</span>
            <ArrowUpRight />
          </button>
        )
      })}
    </div>
  )
}
function Skills({ open }) {
  const [active, setActive] = useState('Python')
  const [group, setGroup] = useState('Languages')
  const matches = projects.filter((p) => p.used.includes(active))
  return (
    <section id="skills" className="wrap block-section">
      <Reveal>
        <Label n="03">Skills</Label>
        <h2>Skills in use</h2>
        <div className="map-grid">
          <div>
            {Object.entries(skills).map(([name, list]) => (
              <div key={name} className="group">
                <button
                  className="toggle"
                  aria-expanded={group === name}
                  onClick={() => setGroup(group === name ? '' : name)}
                >
                  {name}
                  <Plus />
                </button>
                {group === name && (
                  <div className="flex gap-2 flex-wrap pb-5">
                    {list.split(', ').map((skill) => (
                      <button
                        className="tag"
                        aria-pressed={active === skill}
                        key={skill}
                        onClick={() => setActive(skill)}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="connections" aria-live="polite">
            <span className="mono">Projects using</span>
            <h3>{active}</h3>
            {matches.length ? (
              matches.map((p) => (
                <button key={p.id} onClick={() => open(p.id)}>
                  {p.title}
                  <ArrowUpRight size={17} />
                </button>
              ))
            ) : (
              <p>This skill is in my toolkit. I haven’t listed a specific project for it.</p>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
function Research() {
  return (
    <section id="research" className="section-rule">
      <div className="wrap block-section">
        <Reveal>
          <Label n="04">Research</Label>
          <h2>Preprints</h2>
          <p className="max-w-2xl my-6">{researchStatus}</p>
          {papers.map((p) => (
            <article className="paper" key={p.url}>
              <div className="mono">{p.meta}</div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="flex gap-6">
                  <a className="text-action" href={p.url}>
                    Read preprint <ArrowUpRight />
                  </a>
                  {p.code && (
                    <a className="text-action" href={p.code}>
                      Code <Github />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
function About() {
  return (
    <section id="about" className="about section-rule">
      <div className="wrap block-section">
        <Reveal>
          <Label n="05">About</Label>
          <div className="about-grid">
            <div>
              <h2>About me</h2>
              <div className="availability">Available for work</div>
              <p className="body-large">{person.about}</p>
              <p>{person.seeking}</p>
              <p className="mt-4">{person.languages}</p>
            </div>
            <div className="bio">
              <h3>Education</h3>
              {person.education.map(([name, place, year]) => (
                <div key={name}>
                  <strong>{name}</strong>
                  <p>{place}</p>
                  <small>{year}</small>
                </div>
              ))}
              <details>
                <summary>
                  Coursework <Plus size={18} />
                </summary>
                <p>{person.coursework}</p>
              </details>
              <h3>Leadership</h3>
              <small>{person.leadershipDates}</small>
              <p>{person.leadership}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
function CopyEmail() {
  const [state, setState] = useState('')
  useEffect(() => {
    if (state) {
      const t = setTimeout(() => setState(''), 3000)
      return () => clearTimeout(t)
    }
  }, [state])
  return (
    <button
      className="copy"
      aria-label="Copy email address"
      title="Copy email address"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(person.email)
          setState('Copied!')
        } catch {
          setState('Select the address to copy')
        }
      }}
    >
      {state === 'Copied!' ? <Check /> : <Copy />}
      <span aria-live="polite">{state}</span>
    </button>
  )
}
export function Resume() {
  return __HAS_RESUME__ ? (
    <a className="button resume-download" href="./resume.pdf" download="Jalal-Ur-Rahman-Resume.pdf">
      <Download aria-hidden="true" /> Download resume
    </a>
  ) : (
    <button className="button print" onClick={() => window.print()}>
      <Printer />
      Print or save summary
    </button>
  )
}
function Contact({ open }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <Label n="06">Contact</Label>
        <h2>
          Get in touch<span>.</span>
        </h2>
        <div className="email">
          <a href={'mailto:' + person.email}>{person.email}</a>
          <CopyEmail />
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a className="text-action" href={person.github}>
            GitHub <ArrowUpRight />
          </a>
          <a className="text-action" href={person.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
          {__HAS_RESUME__ ? (
            <Resume />
          ) : (
            <button className="text-action" onClick={() => open('recruiter')}>
              Recruiter summary <BriefcaseBusiness />
            </button>
          )}
        </div>
        <div className="end flex justify-between">
          <span>© {person.name}</span>
          <a href="#home" className="text-action">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
function Recruiter() {
  return (
    <div className="summary">
      <div className="mono">30-second summary</div>
      <p className="availability">Available for work</p>
      <h2>{person.name}</h2>
      <strong>
        {person.role} · {person.location}
      </strong>
      <p>{person.seeking}</p>
      <h3>Education</h3>
      <p>{person.education[0].join(' · ')}</p>
      <h3>Selected work</h3>
      {[0, 1, 3].map((i) => (
        <p key={i}>
          <strong>
            {projects[i].title}
            {i === 0 ? ' (team of 2)' : ''}
          </strong>{' '}
          — {projects[i].description}
        </p>
      ))}
      <h3>Core skills</h3>
      <p>Python, JavaScript, React, FastAPI, PostgreSQL, Playwright, Docker</p>
      <div className="email">
        <a href={'mailto:' + person.email}>{person.email}</a>
        <CopyEmail />
      </div>
      <div className="flex flex-wrap gap-5 items-center">
        <Resume />
        <Socials />
      </div>
    </div>
  )
}
function Project({ id }) {
  const p = byId(id)
  return (
    <div className="project">
      {projects.indexOf(p) < 4 && id !== 'compiler' && (
        <div className="detail-image">
          <CoverScene index={projects.indexOf(p)} />
        </div>
      )}
      <div className="mono">
        {p.area} · {p.year}
      </div>
      <h2>{p.title}</h2>
      <p className="body-large">{p.description}</p>
      {p.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-6">
          <ProjectLinks project={p} />
        </div>
      )}
      {p.details?.map(([title, desc]) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{desc}</p>
        </div>
      ))}
      <h3>Tools & technologies</h3>
      <div className="flex gap-2 flex-wrap">
        {p.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
function Commands({ open }) {
  const [text, setText] = useState('')
  const items = [
    ...Object.entries(nav).map(([id, label]) => ['#' + id, label]),
    ['recruiter', 'Recruiter mode'],
    ['reel', 'Play showreel'],
    ...projects.map((p) => [p.id, p.title]),
  ].filter(([, label]) => label.toLowerCase().includes(text.toLowerCase()))
  function go(id) {
    if (!id) return
    if (id.startsWith('#')) {
      open(null)
      requestAnimationFrame(() => {
        location.hash = id
        document.getElementById(id.slice(1))?.scrollIntoView()
      })
    } else open(id)
  }
  return (
    <div className="commands">
      <div className="flex items-center gap-3">
        <Search />
        <input
          aria-label="Find a page or project"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Find a section or project…"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              go(items[0]?.[0])
            }
          }}
        />
      </div>
      {items.map(([id, name]) => (
        <button key={id} onClick={() => go(id)}>
          {name}
          <ArrowRight />
        </button>
      ))}
      {!items.length && <p>No matches. Try “compiler” or “work”.</p>}
    </div>
  )
}
export function Overlay({ page, open }) {
  const dialog = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      el.close()
    }
  }, [])
  useEffect(() => {
    dialog.current.scrollTop = 0
    dialog.current
      .querySelector(page === 'commands' ? 'input' : '.close')
      ?.focus({ preventScroll: true })
  }, [page])
  return (
    <dialog
      className={page === 'reel' ? 'cinema' : ''}
      ref={dialog}
      aria-label={byId(page)?.title || (page === 'labs' ? 'Playground' : page)}
      onCancel={() => open(null)}
      onClick={(e) => {
        if (e.target === dialog.current) open(null)
      }}
    >
      <div className="modal-inner">
        <button className="close" aria-label="Close dialog" onClick={() => open(null)}>
          <X />
        </button>
        <motion.div
          key={page}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {page === 'reel' ? (
            <Reel open={open} />
          ) : page === 'commands' ? (
            <Commands open={open} />
          ) : page === 'recruiter' ? (
            <Recruiter />
          ) : page === 'labs' ? (
            <>
              <h2>Playground</h2>
              <LabMenu open={open} />
            </>
          ) : (
            <>
              {labs[page] && (
                <Suspense fallback={<p role="status">Opening playground…</p>}>
                  <Labs id={page} />
                </Suspense>
              )}
              <Project id={page} />
            </>
          )}
        </motion.div>
      </div>
    </dialog>
  )
}
export function Sections({ open }) {
  return (
    <>
      <Work open={open} />
      <section className="lab-section" id="playground">
        <Reveal className="wrap block-section">
          <Label n="02">Interactive demos</Label>
          <h2>Playground</h2>
          <LabMenu open={open} />
        </Reveal>
      </section>
      <Skills open={open} />
      <Research />
      <About />
      <Contact open={open} />
    </>
  )
}
