import AnimeMotion from '../../components/AnimeMotion/AnimeMotion'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
  FiMapPin,
} from 'react-icons/fi'

const scrollTo = (id) => (event) => {
  event.preventDefault()
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
    block: 'start',
  })
}

const notes = [
  ['C3', 130.81], ['C#', 138.59, true],
  ['D3', 146.83], ['D#', 155.56, true],
  ['E3', 164.81], ['F3', 174.61],
  ['F#', 185, true], ['G3', 196],
  ['G#', 207.65, true], ['A3', 220],
  ['A#', 233.08, true], ['B3', 246.94],
  ['C4', 261.63], ['D4', 293.66],
  ['E4', 329.63], ['G4', 392],
]

const projects = [
  {
    name: 'EcoTrace',
    category: 'SUSTAINABILITY / WEB',
    no: '01',
    mark: 'ECO',
    color: 'mint',
    description: 'A sustainability platform concept for AI-assisted waste identification, recycling guidance, collection discovery and reward-based engagement.',
    stack: ['Web', 'AI-assisted', 'Sustainability'],
    url: 'https://github.com/mohitsinghjadon07-png/ecotrace',
  },
  {
    name: 'TRUSTNET',
    category: 'CYBERSECURITY / PROJECT',
    no: '02',
    mark: 'TRUST',
    color: 'violet',
    description: 'A security-focused project in my portfolio. Explore the repository for its current implementation and technical direction.',
    stack: ['Cybersecurity', 'Web'],
    url: 'https://github.com/mohitsinghjadon07-png/TRUSTNET',
  },
  {
    name: 'ROADmind',
    category: 'SIH / AUTONOMOUS SYSTEMS',
    no: '03',
    mark: 'ROAD',
    color: 'orange',
    description: 'An adaptive path-planning and collision-avoidance prototype for autonomous vehicles navigating unstructured Indian roads.',
    stack: ['Python', 'Pygame', 'NumPy'],
    url: 'https://github.com/mohitsinghjadon07-png/ROADmind',
  },
  {
    name: 'RAKSHA',
    category: 'DISASTER RESPONSE / DASHBOARD',
    no: '04',
    mark: 'SAFE',
    color: 'blue',
    description: 'A disaster-response dashboard concept designed to bring situational information into a focused operational view.',
    stack: ['Dashboard', 'Web', 'Situational awareness'],
    url: 'https://github.com/mohitsinghjadon07-png/RAKSHA',
  },
  {
    name: 'VOID',
    category: 'WEB / INTERFACE',
    no: '05',
    mark: 'VOID',
    color: 'pink',
    description: 'A dark, control-room-inspired dashboard project with a focused interface and a distinct visual identity.',
    stack: ['Web', 'Dashboard', 'Supabase'],
    url: 'https://github.com/mohitsinghjadon07-png/VOID',
  },
  {
    name: 'Penguin Array',
    category: 'DSA / INTERACTIVE LEARNING',
    no: '06',
    mark: 'DSA',
    color: 'yellow',
    description: 'An interactive array and sorting visualizer that makes data-structure operations easier to follow step by step.',
    stack: ['JavaScript', 'Algorithms', 'Visualization'],
    url: 'https://github.com/mohitsinghjadon07-png/Penguin-Array-DSA-Simulator',
  },
]

function Scene({ id, index, children }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, .24, 1], [1, .9, .82])
  const rotateX = useTransform(scrollYProgress, [0, .28, 1], [0, 7, 13])
  const y = useTransform(scrollYProgress, [0, .3, 1], [0, 22, 90])
  const opacity = useTransform(scrollYProgress, [0, .18, .7, 1], [1, .88, .42, .1])

  return (
    <section
      id={id}
      ref={ref}
      className={'exp-scene exp-scene--' + index}
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        className="exp-panel"
        style={reduced ? undefined : { scale, rotateX, y, opacity }}
      >
        {children}
      </motion.div>
    </section>
  )
}

/* =========================================
   ROTATING INTERACTIVE PIANO
========================================= */

function Piano() {
  const [active, setActive] = useState(-1)
  const audio = useRef(null)
  const pointer = useRef({ x: -1000, y: -1000 })
  const activeKey = useRef(-1)
  const lastPlayed = useRef(0)

  // Browser audio is unlocked after the first user interaction.
  useEffect(() => {
    let unlocked = false

    const unlockAudio = async () => {
      if (unlocked) return

      try {
        const Audio = window.AudioContext || window.webkitAudioContext
        if (!Audio) return

        if (!audio.current) {
          audio.current = new Audio()
        }

        await audio.current.resume()
        unlocked = true
      } catch (error) {
        console.warn('Audio could not be started.', error)
      }
    }

    const trackPointer = (event) => {
      pointer.current = { x: event.clientX, y: event.clientY }
    }

    document.addEventListener('pointerdown', unlockAudio, true)
    document.addEventListener('keydown', unlockAudio, true)
    document.addEventListener('pointermove', trackPointer, true)

    return () => {
      document.removeEventListener('pointerdown', unlockAudio, true)
      document.removeEventListener('keydown', unlockAudio, true)
      document.removeEventListener('pointermove', trackPointer, true)
      audio.current?.close().catch(() => {})
    }
  }, [])

  const playNote = (frequency, index) => {
    const ctx = audio.current
    if (!ctx || ctx.state !== 'running') return

    const now = ctx.currentTime
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    oscillator.type = 'triangle'
    oscillator.frequency.setValueAtTime(frequency, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1800, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55)

    oscillator.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    oscillator.start(now)
    oscillator.stop(now + 0.58)

    setActive(index)
  }

  // Detect a rotating key passing underneath the stationary cursor.
  useEffect(() => {
    let frame
    let running = true

    const detectCollision = () => {
      if (!running) return

      const keys = document.querySelectorAll('.piano-key')
      const { x, y } = pointer.current
      let hit = -1

      keys.forEach((key, index) => {
        const rect = key.getBoundingClientRect()

        if (
          x >= rect.left - 3 &&
          x <= rect.right + 3 &&
          y >= rect.top - 3 &&
          y <= rect.bottom + 3
        ) {
          hit = index
        }
      })

      if (hit !== activeKey.current) {
        activeKey.current = hit

        if (hit !== -1) {
          const now = performance.now()

          // Prevent rapid repeated sounds while a key is under the cursor.
          if (now - lastPlayed.current > 100) {
            lastPlayed.current = now
            playNote(notes[hit][1], hit)
          }
        }
      }

      frame = requestAnimationFrame(detectCollision)
    }

    frame = requestAnimationFrame(detectCollision)

    return () => {
      running = false
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="piano-stage">
      <style>{`
        .piano-dial {
          position: relative;
          transform: perspective(1000px) rotateX(17deg) rotateZ(-5deg);
          transform-style: preserve-3d;
        }

        .piano-rotor {
          position: absolute;
          inset: 0;
          transform-origin: 50% 50%;
          transform-style: preserve-3d;
          animation: pianoContinuousSpin 28s linear infinite;
        }

        .piano-rotor .piano-ring,
        .piano-rotor .piano-key {
          position: absolute;
        }

        .piano-core {
          position: absolute;
          z-index: 10;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        @keyframes pianoContinuousSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .piano-rotor {
            animation-duration: 90s;
          }
        }
      `}</style>

      <div className="piano-caption">
        <span>INTERACTIVE SOUND OBJECT / 01</span>
        <span>16 NOTES</span>
      </div>

      <div className="piano-dial">
        <div className="piano-rotor">
          <div className="piano-ring piano-ring--outer" />
          <div className="piano-ring piano-ring--inner" />
          <div className="piano-ring piano-ring--ticks" />

          {notes.map(([label, frequency, black], i) => (
            <button
              key={label + i}
              type="button"
              aria-label={'Play ' + label}
              data-frequency={frequency}
              className={
                'piano-key' +
                (black ? ' piano-key--black' : '') +
                (active === i ? ' is-active' : '')
              }
              style={{
                '--angle': (360 / notes.length * i) + 'deg',
              }}
              onPointerEnter={() => playNote(frequency, i)}
              onClick={() => playNote(frequency, i)}
            >
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="piano-core">
          <small>THE CREATIVE FREQUENCY</small>
          <strong>MSJ<span>.</span></strong>
          <i />
          <small>MOHIT SINGH JADON</small>
          <div className="piano-status">
            <span className="piano-status-dot" />
            ROTATING SOUND SYSTEM
          </div>
        </div>
      </div>

      <div className="piano-caption piano-caption--bottom">
        <span>MOVE YOUR CURSOR OVER THE KEYS</span>
        <b>✳</b>
        <span>LET THE WORK SPEAK</span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <div className="hero-exp">
      <div className="grain" />

      <header className="exp-nav">
        <a className="exp-brand" href="#top" onClick={scrollTo('top')}>
          <b>M<span>.</span></b>
          <span>MOHIT JADON</span>
        </a>

        <nav>
          <a href="#about" onClick={scrollTo('about')}>ABOUT</a>
          <a href="#work" onClick={scrollTo('work')}>SELECTED WORK</a>
          <a href="#contact" onClick={scrollTo('contact')}>CONTACT</a>
        </nav>

        <a className="availability" href="#contact" onClick={scrollTo('contact')}>
          <i /> AVAILABLE TO CONNECT <FiArrowUpRight />
        </a>
      </header>

      <div className="hero-grid">
        <div className="hero-copy">
          <div className="kicker">
            <span>PORTFOLIO / 2026</span><i /><span>INDORE, INDIA</span>
          </div>
          <p className="acid-label">CYBERSECURITY STUDENT · DEVELOPER · BUILDER</p>
          <h1>Curiosity<br />with a <em>purpose.</em></h1>
          <p className="hero-lead">
            I’m Mohit — a Cyber Security student exploring the space
            between secure systems, thoughtful software and ideas worth building.
          </p>
          <a className="line-link" href="#work" onClick={scrollTo('work')}>
            EXPLORE MY WORK <FiArrowDownRight />
          </a>
          <p className="side-note">BUILDING WITH INTENT, LEARNING WITHOUT LIMITS.</p>
        </div>

        <Piano />
      </div>

      <div className="hero-foot">
        <span>INDEPENDENT THINKING / COLLABORATIVE BUILDING</span>
        <span>01 — 04</span>
      </div>
    </div>
  )
}

function About() {
  const items = [
    ['01', 'Think in systems', 'I like understanding how the pieces connect — from networks and infrastructure to the interface a person actually uses.'],
    ['02', 'Learn by building', 'I turn new concepts into small experiments, prototypes and projects instead of leaving them as notes.'],
    ['03', 'Make it useful', 'The goal is not complexity for its own sake. I want to build things that solve a real problem and are clear to use.'],
  ]

  return (
    <div className="about-exp">
      <div className="section-meta">
        <span>02 / ABOUT ME</span><i /><span>THE PERSON BEHIND THE PROJECTS</span>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <p className="eyebrow">A LITTLE CONTEXT</p>
          <h2>More than<br />just <em>the code.</em></h2>
          <p className="about-lead">
            I’m a second-year B.Tech Cyber Security student at Acropolis Institute
            of Technology &amp; Research, based in Indore, India.
          </p>
          <p className="about-body">
            My curiosity started with how technology works. It has grown into a
            deeper interest in how systems can be understood, challenged and
            made safer. I enjoy moving between cybersecurity, software
            development and cloud — learning each by making something tangible.
          </p>
          <div className="location">
            <FiMapPin /> INDORE, MADHYA PRADESH, INDIA
          </div>
        </div>

        <div className="principles">
          {items.map(([n, title, body]) => (
            <article className="principle" key={n}>
              <span>{n}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
              <FiArrowUpRight />
            </article>
          ))}

          <div className="learning">
            <p className="eyebrow">CURRENTLY EXPLORING</p>
            <div>
              {['CYBERSECURITY', 'ETHICAL HACKING', 'AWS', 'NETWORKING', 'PYTHON', 'WEB DEVELOPMENT'].map(x => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section-foot">
        <span>THE PROCESS IS THE POINT.</span>
        <span>CURIOUS BY DEFAULT. PRECISE BY DESIGN.</span>
      </div>
    </div>
  )
}

function Work() {
  const [selected, setSelected] = useState(0)
  const project = projects[selected]

  return (
    <div className="work-exp">
      <div className="section-meta">
        <span>03 / SELECTED WORK</span><i /><span>A FEW THINGS I’VE PUT INTO MOTION</span>
      </div>

      <div className="work-heading">
        <div>
          <p className="eyebrow">THE PROJECT INDEX</p>
          <h2>Ideas turned<br />into <em>things.</em></h2>
        </div>
        <p>A selection of experiments, prototypes and builds. Choose a marker on the dial to explore each project.</p>
      </div>

      <div className="work-grid">
        <div className="project-orbit">
          <div className="orbit-line orbit-line--outer" />
          <div className="orbit-line orbit-line--inner" />
          <i className="orbit-cross orbit-cross--h" />
          <i className="orbit-cross orbit-cross--v" />

          {projects.map((p, i) => (
            <button
              type="button"
              key={p.name}
              className={'project-node' + (selected === i ? ' selected' : '')}
              style={{ '--angle': (360 / projects.length * i - 90) + 'deg' }}
              onClick={() => setSelected(i)}
              aria-label={'Show ' + p.name}
              aria-pressed={selected === i}
            >
              {p.no}
            </button>
          ))}

          <div className="orbit-center">
            <small>PROJECT</small>
            <strong>{project.no}</strong>
            <small>OF 06</small>
          </div>
        </div>

        <motion.article
          className={'project-card project-card--' + project.color}
          key={project.name}
          initial={{ opacity: 0, y: 22, filter: 'blur(7px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0)' }}
          transition={{ duration: .45 }}
        >
          <div className="project-meta">
            <span>{project.category}</span>
            <span>2026 / {project.no}</span>
          </div>

          <div className="project-art">
            <div className="art-grid" />
            <div className="art-orbits"><i /><i /><i /></div>
            <strong>{project.mark}</strong>
            <small>{project.no} / 06</small>
          </div>

          <div className="project-title">
            <div>
              <p className="eyebrow">FEATURED PROJECT</p>
              <h3>{project.name}</h3>
            </div>
            <a href={project.url} target="_blank" rel="noreferrer" aria-label={'Open ' + project.name + ' repository'}>
              <FiArrowUpRight />
            </a>
          </div>

          <p className="project-description">{project.description}</p>

          <div className="project-footer">
            <div className="tags">
              {project.stack.map(x => <span key={x}>{x}</span>)}
            </div>
            <a className="repo-link" href={project.url} target="_blank" rel="noreferrer">
              VIEW REPOSITORY <FiExternalLink />
            </a>
          </div>
        </motion.article>
      </div>

      <div className="section-foot">
        <span>SELECTED / PERSONAL / COLLABORATIVE</span>
        <span>MORE BUILDS LIVE ON GITHUB <FiArrowUpRight /></span>
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div className="contact-exp">
      <div className="section-meta">
        <span>04 / WHAT’S NEXT</span><i /><span>LET’S MAKE SOMETHING MATTER</span>
      </div>

      <div className="contact-content">
        <p className="eyebrow">OPEN TO GOOD CONVERSATIONS</p>
        <h2>Have a good<br />idea? <em>Let’s talk.</em></h2>
        <p>
          Whether it’s cybersecurity, a collaborative build, a hackathon or
          an interesting problem — I’m open to connecting with people who
          like making things happen.
        </p>
        <a className="contact-cta" href="https://github.com/mohitsinghjadon07-png" target="_blank" rel="noreferrer">
          FIND ME ON GITHUB <FiArrowUpRight />
        </a>
      </div>

      <div className="contact-emblem">
        <span>MSJ</span><i /><i /><i />
      </div>

      <footer className="exp-footer">
        <a className="exp-brand" href="#top" onClick={scrollTo('top')}>
          <b>M<span>.</span></b><span>MOHIT JADON</span>
        </a>
        <span>DESIGNED WITH INTENT · BUILT WITH CURIOSITY</span>
        <a href="https://github.com/mohitsinghjadon07-png" target="_blank" rel="noreferrer" aria-label="GitHub">
          <FiGithub />
        </a>
      </footer>
    </div>
  )
}

export default function Home() {
  return (
    <div className="experience-home">
      <AnimeMotion />

      <Scene id="top" index={0}>
        <Hero />
      </Scene>

      <Scene id="about" index={1}>
        <About />
      </Scene>

      <Scene id="work" index={2}>
        <Work />
      </Scene>

      <Scene id="contact" index={3}>
        <Contact />
      </Scene>
    </div>
  )
}
