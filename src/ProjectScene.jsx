import { useId, useRef, useState, useEffect } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import {
  Search,
  Bug,
  Check,
  Mic,
  Pause,
  GitBranch,
  CodeXml,
  ArrowUpRight,
  CircleUserRound,
  FileCode2,
  Play,
} from 'lucide-react'
import './scenes.css'

const orange = '#ff6231'
const white = '#faf5eb'
const muted = '#c3beb6'
const dark = '#151515'
const range = (n) => Array.from({ length: n }, (_, i) => i)
const ramp = (t, start, span = 0.1) => Math.min(1, Math.max(0, (t - start) / span))
const ease = (...args) => 1 - (1 - ramp(...args)) ** 3
function Rise({ t, at = 0, children, x = 0, y = 0 }) {
  const a = ease(t, at, 0.15)
  return (
    <g opacity={a} transform={'translate(' + x + ' ' + (y + 35 * (1 - a)) + ')'}>
      {children}
    </g>
  )
}
function Card({ x = 0, y = 0, w, h, r = 18, fill = white, stroke = '#ffffff42', children }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <rect x="0" y="9" width={w} height={h} rx={r} fill="#000" opacity=".35" />
      <rect width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth="1.5" />
      {children}
    </g>
  )
}
function Label({ x, y, size = 17, fill = white, center = false, children, mono = false }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={center ? 'middle' : 'start'}
      fontSize={size}
      fill={fill}
      fontWeight={mono ? 500 : 800}
      className={mono ? 'diagram-code' : ''}
    >
      {children}
    </text>
  )
}
function SearchIcon({ x, y, color = white, size = 32 }) {
  return <Search x={x} y={y} width={size} height={size} color={color} strokeWidth={2.3} />
}
function Browser({ t, paint }) {
  const scan = 90 + ramp(t, 0.03, 0.45) * 278
  const detected = ease(t, 0.38)
  const fix = ease(t, 0.74)
  return (
    <>
      <g transform={'translate(' + (96 - 29 * detected) + ' ' + (76 - 19 * detected) + ')'}>
        <Card w={524} h={298} fill={paint('panel')}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={27 + i * 18} cy="24" r={5} fill={i === 0 ? orange : '#898984'} />
          ))}
          <path d="M0 48H524" stroke="#555" />
          <Label x={260} y={31} size={16} center mono fill={muted}>
            test-page.html
          </Label>
          <rect x="28" y="79" width="230" height="18" rx="5" fill={white} />
          <rect x="28" y="113" width="307" height="8" rx="4" fill="#787875" />
          <rect x="28" y="153" width="390" height="59" rx="11" fill="#181818" stroke="#737373" />
          <Label x={48} y={190} size={23} fill={muted}>
            Search
          </Label>
          <rect x="431" y="153" width="64" height="59" rx="11" fill={white} />
          <SearchIcon x={447} y={166} color={dark} />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={28 + i * 161}
              y="242"
              width="143"
              height="31"
              rx="6"
              fill="#ffffff13"
            />
          ))}
          <g opacity={detected}>
            <rect
              x="423"
              y="145"
              width="80"
              height="75"
              rx="14"
              stroke={orange}
              strokeWidth="4"
              fill="#ff562520"
            />
          </g>
        </Card>
      </g>
      <g opacity={1 - ramp(t, 0.41, 0.08)} transform={'translate(0 ' + scan + ')'}>
        <rect x="58" y="-68" height="68" width="607" fill={paint('scan')} />
        <path d="M58 0H665" stroke={orange} strokeWidth="4" />
        <circle cx="58" r="6" fill={white} />
        <circle cx="665" r="6" fill={white} />
      </g>
      <Rise t={t} at={0.51} x={258} y={303}>
        <path d="M271 -26V0" stroke={orange} strokeWidth="3" />
        <Card w={404} h={113} fill={orange} stroke="#ff966a">
          <Bug x="23" y="19" width="30" height="30" color={dark} />
          <Label x={66} y={43} size={25} fill={dark}>
            Missing button label
          </Label>
          <g opacity={1 - fix}>
            <Label x={24} y={86} fill={dark} mono size={20}>
              Accessible name is empty
            </Label>
          </g>
          <g opacity={fix}>
            <rect x="19" y="60" width="366" height="39" rx="8" fill={dark} />
            <Label x={35} y={87} mono size={20}>
              + aria-label="Search"
            </Label>
          </g>
        </Card>
      </Rise>
    </>
  )
}
function Hiring({ t, paint }) {
  const show = ease(t, 0.33, 0.16)
  const link = ease(t, 0.63, 0.12)
  const word = 'React'.slice(0, Math.floor(ramp(t, 0.1, 0.19) * 5))
  return (
    <>
      <Card
        x={95}
        y={153 - show * 94}
        w={530}
        h={82}
        fill={paint('panel')}
        stroke={show > 0.6 ? orange : '#afafac'}
      >
        <SearchIcon x={25} y={24} />
        <Label x={80} y={52} size={30} fill={word ? white : muted}>
          {word || 'Search by skill'}
        </Label>
        <rect x="417" y="17" width="94" height="48" rx="24" fill={orange} />
        <Label x={464} y={48} size={19} center fill={dark}>
          Skills
        </Label>
      </Card>
      <path
        d="M360 142V168H197V204M360 168H518V204"
        stroke={orange}
        strokeWidth="2"
        fill="none"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - show}
      />
      {[0, 1].map((i) => (
        <Rise key={i} x={62 + 314 * i} y={195} at={0.39 + i * 0.055} t={t}>
          <Card w={280} h={183} fill={paint('panel')}>
            <CircleUserRound
              x="22"
              y="23"
              height="52"
              width="52"
              color={i ? muted : white}
              strokeWidth={1.4}
            />
            <Label x={87} y={44} size={23}>
              {i ? 'Full-stack' : 'Frontend'}
            </Label>
            <Label x={87} y={70} size={19} mono fill={orange}>
              React
            </Label>
            <path d="M21 94H259" stroke="#606060" />
            <CodeXml x="24" y="120" width="32" height="32" color={white} />
            <Label x={69} y={144} size={21}>
              View projects
            </Label>
          </Card>
        </Rise>
      ))}
      <Rise t={t} at={0.6} x={265} y={344}>
        <Card w={376} h={73} fill={orange} stroke="#ff9568">
          <GitBranch x="23" y="20" width="34" height="34" color={dark} />
          <Label x={73} y={46} size={25} fill={dark}>
            GitHub repository
          </Label>
          <ArrowUpRight x={314 + link * 6} y={26 - link * 6} height="32" width="32" color={dark} />
        </Card>
      </Rise>
    </>
  )
}
function Assistant({ t, paint }) {
  // The score cuts at 17.43s as the spoken command ends.
  const paused = t >= 0.282
  const power = 1 - 0.7 * ease(t, 0.275, 0.06)
  const Icon = paused ? Pause : Mic
  return (
    <>
      <circle cx={360} cy={205} r={218} fill={paint('aura')} />
      {range(3).map((i) => (
        <circle
          key={i}
          cx={360}
          cy={205}
          r={95 + i * 33 + 8 * Math.sin(t * 27 + i)}
          fill="none"
          stroke={orange}
          opacity={0.6 - 0.15 * i}
          strokeDasharray={i === 2 ? '2 8' : undefined}
          strokeWidth={i === 2 ? 3 : 1.4}
        />
      ))}
      {range(65).map((i) => {
        const d = Math.abs(i - 32)
        if (d < 9) return null
        const h =
          3 +
          power *
            (9 + Math.pow(Math.sin(i * 0.5 + t * 22), 2) * 91) *
            Math.sin((d - 7) * 0.128) *
            (0.75 + 0.25 * Math.sin(i * 1.2 - t * 36))
        return (
          <path
            key={i}
            d={'M' + (40 + i * 10) + ' ' + (205 - h) + 'v' + Math.max(1, 2 * h)}
            stroke={d % 6 === 1 ? white : orange}
            strokeLinecap="round"
            strokeWidth={5}
          />
        )
      })}
      <circle cx="360" cy="205" r={74 + power * 3 * Math.sin(t * 40)} fill={orange} />
      <Icon x={324} y={169} width={72} height={72} color={dark} fill={paused ? dark : 'none'} />
      <Label x={360} y={55} size={18} mono center>
        {paused ? 'MEDIA PAUSED' : 'LISTENING'}
      </Label>
      <Card x={131} y={347} w={458} h={71} fill={paint('panel')}>
        <Label x={229} y={45} size={27} center>
          {t < 0.145 ? '“Jarvis…”' : '“Jarvis, pause the music.”'}
        </Label>
      </Card>
    </>
  )
}
function Compiler({ t, paint }) {
  const step = [0.29, 0.458, 0.735, 0.854].filter((at) => t >= at).length
  return (
    <>
      <Card x={74} y={53} w={572} h={90} fill={paint('panel')}>
        <FileCode2 x="24" y="26" width="38" height="38" color={orange} />
        <Label x={91} y={56} size={34} mono>
          print(<tspan fill={orange}>6 * 7</tspan>)
        </Label>
        <circle cx="523" cy="45" r="23" fill={orange} />
        <Play x="513" y="33" width="24" height="24" color={dark} fill={dark} />
      </Card>
      <Rise at={0.04} t={t}>
        <Card x={74} y={172} w={255} h={238} fill={paint('panel')}>
          <Label x={26} y={39} mono fill={muted}>
            BYTECODE
          </Label>
          {['PUSH 6', 'PUSH 7', 'MUL', 'PRINT'].map((op, i) => (
            <g key={i} transform={'translate(17 ' + (55 + i * 42) + ')'}>
              {step === i + 1 && <rect width="221" height="39" rx="7" fill={orange} />}
              <Label
                x={11}
                y={28}
                size={22}
                mono
                fill={step === i + 1 ? dark : step > i ? white : '#9d9b98'}
              >
                {op}
              </Label>
              {step > i + 1 && <Check x="184" y="8" width="24" height="24" color={orange} />}
            </g>
          ))}
        </Card>
        <path
          d="M343 291H373M362 280L374 291L362 302"
          stroke={orange}
          strokeWidth="3"
          fill="none"
        />
        <Card x={390} y={172} w={256} h={238} fill={step === 4 ? orange : paint('panel')}>
          <Label x={25} y={39} mono fill={step === 4 ? dark : muted}>
            {step === 4 ? 'OUTPUT' : 'STACK VM'}
          </Label>
          {step < 3 ? (
            <>
              <path d="M37 65V209H219V65" fill="none" stroke="#666" strokeWidth="2" />
              {[6, 7].map((n, i) => (
                <Rise key={i} t={t} at={i ? 0.458 : 0.29} x={47} y={143 - i * 68}>
                  <rect width="162" height="57" rx="8" fill={white} />
                  <Label x={81} y={40} size={32} fill={dark} center>
                    {n}
                  </Label>
                </Rise>
              ))}
            </>
          ) : (
            <Rise t={t} at={0.73}>
              <Label x={128} y={177} size={116} fill={step === 4 ? dark : orange} center>
                42
              </Label>
            </Rise>
          )}
        </Card>
      </Rise>
    </>
  )
}
const diagrams = [Browser, Hiring, Assistant, Compiler]
const posters = [0.88, 0.87, 0.66, 0.92]
const descriptions = [
  'An unlabeled search button is flagged and given a suggested accessible name.',
  'A React search leads from developer profiles to a GitHub repository.',
  'Jarvis pauses media after hearing the spoken command.',
  'The stack machine runs print(6 * 7) and outputs 42.',
]
export function ProjectScene({ index, progress = posters[index] }) {
  const id = useId().replace(/:/g, '')
  const paint = (name) => 'url(#' + id + name + ')'
  const Diagram = diagrams[index]
  return (
    <svg
      className="diagram"
      viewBox="0 0 720 460"
      role="img"
      aria-label={'Illustration. ' + descriptions[index]}
    >
      <defs>
        <linearGradient id={id + 'panel'} x2=".3" y2="1">
          <stop stopColor="#3d3b39" />
          <stop offset="1" stopColor="#1b1b1b" />
        </linearGradient>
        <linearGradient id={id + 'scan'} x2="0" y2="1">
          <stop stopColor={orange} stopOpacity="0" />
          <stop offset="1" stopColor={orange} stopOpacity=".53" />
        </linearGradient>
        <radialGradient id={id + 'aura'}>
          <stop stopColor={orange} stopOpacity=".52" />
          <stop offset="1" stopColor={orange} stopOpacity="0" />
        </radialGradient>
      </defs>
      <Diagram t={progress} paint={paint} />
    </svg>
  )
}

// Play one short demonstration when a cover enters view. Leave the result visible.
export function CoverScene({ index }) {
  const ref = useRef(null)
  const visible = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  const [progress, set] = useState(undefined)
  useEffect(() => {
    if (!visible || reduced) {
      set(undefined)
      return
    }
    const start = performance.now()
    const timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / 3600)
      set(t)
      if (t === 1) clearInterval(timer)
    }, 40)
    return () => clearInterval(timer)
  }, [visible, reduced, index])
  return (
    <div className="scene-cover" ref={ref}>
      <ProjectScene index={index} progress={progress} />
    </div>
  )
}
