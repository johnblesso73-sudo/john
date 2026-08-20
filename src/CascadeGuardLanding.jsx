import React, { useEffect, useRef, useState, useCallback } from 'react'
import {
  Zap,
  Droplets,
  Building2,
  Radio,
  ArrowRight,
  ChevronRight,
  ShieldAlert,
  Activity,
  Waypoints,
  Github,
  Twitter,
  Linkedin,
  Mail,
  Cpu,
  Map as MapIcon,
  Wind,
  Database,
  Atom,
  Clock,
  TrendingDown,
  HeartPulse,
  Globe2,
  Play,
  Menu,
  X,
} from 'lucide-react'

function useReveal(threshold = 0.2) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible]
}

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}

function AmbientNetwork() {
  const pts = [
    [6, 14], [22, 8], [40, 20], [58, 10], [78, 18], [93, 9],
    [10, 38], [30, 44], [52, 36], [70, 46], [90, 34],
    [16, 62], [36, 68], [56, 60], [76, 70], [95, 58],
    [8, 86], [28, 92], [48, 84], [68, 90], [88, 82],
  ]
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
    [0, 6], [1, 6], [2, 7], [3, 8], [4, 9], [5, 10],
    [6, 7], [7, 8], [8, 9], [9, 10],
    [6, 11], [7, 12], [8, 13], [9, 14], [10, 15],
    [11, 12], [12, 13], [13, 14], [14, 15],
    [11, 16], [12, 17], [13, 18], [14, 19], [15, 20],
    [16, 17], [17, 18], [18, 19], [19, 20],
  ]

  return (
    <svg className="ambient-network" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={pts[a][0]}
          y1={pts[a][1]}
          x2={pts[b][0]}
          y2={pts[b][1]}
          className="ambient-edge"
          style={{ animationDelay: `${(i % 12) * 0.7}s` }}
        />
      ))}
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="0.35"
          className="ambient-node"
          style={{ animationDelay: `${(i % 9) * 0.9}s` }}
        />
      ))}
    </svg>
  )
}

const CASCADE_NODES = [
  { id: 'power', label: 'POWER GRID', icon: Zap, x: 12, y: 22, delay: 0 },
  { id: 'sub', label: 'SUBSTATION', x: 38, y: 12, decorative: true, delay: 0.6 },
  { id: 'water', label: 'WATER TREATMENT', icon: Droplets, x: 26, y: 54, delay: 1.5 },
  { id: 'relay', label: 'RELAY NODE', x: 55, y: 46, decorative: true, delay: 2.1 },
  { id: 'hospital', label: 'HOSPITAL NETWORK', icon: Building2, x: 68, y: 26, delay: 3.0 },
  { id: 'comms', label: 'COMMUNICATIONS', icon: Radio, x: 86, y: 60, delay: 4.5 },
]

const CASCADE_EDGES = [
  ['power', 'sub'],
  ['sub', 'hospital'],
  ['power', 'water'],
  ['water', 'relay'],
  ['relay', 'hospital'],
  ['hospital', 'comms'],
  ['water', 'comms'],
]

function CascadeGraphic() {
  const byId = Object.fromEntries(CASCADE_NODES.map((n) => [n.id, n]))
  return (
    <div className="cascade-graphic" role="img" aria-label="Diagram of power, water, hospital and communications infrastructure failing in a chain reaction">
      <svg viewBox="0 0 100 76" className="cascade-svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {CASCADE_EDGES.map(([a, b], i) => {
          const n1 = byId[a]
          const n2 = byId[b]
          const delay = Math.max(n1.delay, n2.delay - 0.4)
          return (
            <g key={i}>
              <line x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} className="cascade-edge-base" />
              <line
                x1={n1.x}
                y1={n1.y}
                x2={n2.x}
                y2={n2.y}
                className="cascade-edge-pulse"
                style={{ animationDelay: `${delay}s` }}
              />
            </g>
          )
        })}
      </svg>
      {CASCADE_NODES.map((n) => {
        const Icon = n.icon
        return (
          <div
            key={n.id}
            className={`cascade-node ${n.decorative ? 'cascade-node-mini' : ''}`}
            style={{ left: `${n.x}%`, top: `${(n.y / 76) * 100}%`, animationDelay: `${n.delay}s` }}
          >
            <span className="cascade-node-dot" style={{ animationDelay: `${n.delay}s` }}>
              {Icon && <Icon className="cascade-node-icon" strokeWidth={2} />}
            </span>
            {!n.decorative && <span className="cascade-node-label">{n.label}</span>}
          </div>
        )
      })}
    </div>
  )
}

const SIM_NODES = [
  { id: 'power', label: 'Coastal Substation', icon: Zap, x: 14, y: 20 },
  { id: 'pump', label: 'Water Pumping Station', icon: Droplets, x: 38, y: 14 },
  { id: 'transit', label: 'Transit Signaling', icon: Waypoints, x: 62, y: 10 },
  { id: 'water', label: 'Water Treatment Plant', icon: Droplets, x: 22, y: 50 },
  { id: 'cell', label: 'Cell Tower Cluster', icon: Radio, x: 50, y: 46 },
  { id: 'hospital', label: 'Regional Hospital', icon: Building2, x: 76, y: 40 },
  { id: 'dispatch', label: '911 Dispatch Center', icon: ShieldAlert, x: 34, y: 78 },
  { id: 'comms', label: 'Emergency Broadcast', icon: Radio, x: 68, y: 76 },
]

const SIM_EDGES = [
  ['power', 'pump'], ['power', 'transit'], ['power', 'water'],
  ['pump', 'water'], ['water', 'dispatch'], ['power', 'cell'],
  ['cell', 'hospital'], ['cell', 'dispatch'], ['cell', 'comms'],
  ['hospital', 'dispatch'], ['dispatch', 'comms'],
]

function downstreamOf(startId) {
  const visited = new Set([startId])
  const queue = [startId]
  while (queue.length) {
    const cur = queue.shift()
    SIM_EDGES.forEach(([a, b]) => {
      if (a === cur && !visited.has(b)) {
        visited.add(b)
        queue.push(b)
      }
    })
  }
  visited.delete(startId)
  return visited
}

function DemoSimulator() {
  const [active, setActive] = useState('power')
  const affected = downstreamOf(active)
  const activeNode = SIM_NODES.find((n) => n.id === active)
  const byId = Object.fromEntries(SIM_NODES.map((n) => [n.id, n]))
  const severity = affected.size >= 5 ? 'CRITICAL' : affected.size >= 3 ? 'ELEVATED' : 'MODERATE'

  return (
    <div className="demo-panel">
      <div className="demo-panel-head">
        <div className="flex items-center gap-2">
          <span className="live-dot" />
          <span className="mono-label">LIVE SIMULATION · SELECT A NODE</span>
        </div>
        <span className="mono-label demo-panel-head-sub">SECTOR 04 / METRO GRID</span>
      </div>

      <div className="demo-panel-body">
        <div className="demo-graph">
          <svg viewBox="0 0 100 92" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {SIM_EDGES.map(([a, b], i) => {
              const n1 = byId[a]
              const n2 = byId[b]
              const isLive = active === a && affected.has(b)
              return (
                <line
                  key={i}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  className={isLive ? 'demo-edge-live' : 'demo-edge'}
                />
              )
            })}
          </svg>
          {SIM_NODES.map((n) => {
            const Icon = n.icon
            const isActive = n.id === active
            const isAffected = affected.has(n.id)
            const state = isActive ? 'origin' : isAffected ? 'affected' : 'idle'
            return (
              <button
                key={n.id}
                onClick={() => setActive(n.id)}
                className={`demo-node demo-node-${state}`}
                style={{ left: `${n.x}%`, top: `${(n.y / 92) * 100}%` }}
                aria-pressed={isActive}
              >
                <Icon className="demo-node-icon" strokeWidth={2} />
                <span className="demo-node-tooltip">{n.label}</span>
              </button>
            )
          })}
        </div>

        <div className="demo-readout">
          <div>
            <p className="mono-label demo-readout-label">ORIGIN NODE</p>
            <p className="demo-readout-value">{activeNode.label}</p>
          </div>
          <div className="demo-readout-row">
            <div>
              <p className="mono-label demo-readout-label">DOWNSTREAM NODES</p>
              <p className="demo-readout-value demo-readout-accent">{affected.size}</p>
            </div>
            <div>
              <p className="mono-label demo-readout-label">CASCADE SEVERITY</p>
              <p className={`demo-readout-value ${severity === 'CRITICAL' ? 'text-danger' : severity === 'ELEVATED' ? 'text-alt' : 'text-stable'}`}>
                {severity}
              </p>
            </div>
          </div>
          <div>
            <p className="mono-label demo-readout-label">AFFECTED SYSTEMS</p>
            <ul className="demo-readout-list">
              {[...affected].map((id) => (
                <li key={id}>{byId[id].label}</li>
              ))}
              {affected.size === 0 && <li className="text-dim">No downstream dependencies mapped</li>}
            </ul>
          </div>
        </div>
      </div>
      <p className="demo-caption">Illustrative simulation. Tap or click any node to trace its dependency chain through the metro grid.</p>
    </div>
  )
}

function NavLink({ href, children, onClick }) {
  return (
    <a href={href} onClick={onClick} className="nav-link">
      {children}
    </a>
  )
}

function SectionEyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

function ProblemCard({ icon: Icon, tag, title, body, delay }) {
  return (
    <Reveal delay={delay} className="problem-card">
      <span className="mono-label problem-card-tag">{tag}</span>
      <div className="problem-card-icon-wrap">
        <Icon className="problem-card-icon" strokeWidth={1.75} />
      </div>
      <h3 className="problem-card-title">{title}</h3>
      <p className="problem-card-body">{body}</p>
    </Reveal>
  )
}

function StepCard({ index, title, body, icon: Icon, delay }) {
  return (
    <Reveal delay={delay} className="step-card">
      <div className="step-card-top">
        <span className="step-index">{index}</span>
        <Icon className="step-icon" strokeWidth={1.6} />
      </div>
      <h3 className="step-title">{title}</h3>
      <p className="step-body">{body}</p>
    </Reveal>
  )
}

function StatCard({ icon: Icon, value, label, note, delay }) {
  return (
    <Reveal delay={delay} className="stat-card">
      <Icon className="stat-icon" strokeWidth={1.6} />
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
      {note && <p className="stat-note">{note}</p>}
    </Reveal>
  )
}

function TechBadge({ icon: Icon, name, detail }) {
  return (
    <div className="tech-badge">
      <Icon className="tech-badge-icon" strokeWidth={1.6} />
      <div>
        <p className="tech-badge-name">{name}</p>
        <p className="tech-badge-detail">{detail}</p>
      </div>
    </div>
  )
}

function TeamCard({ name, role, initials, accent, delay }) {
  return (
    <Reveal delay={delay} className="team-card">
      <div className={`team-avatar team-avatar-${accent}`}>{initials}</div>
      <p className="team-name">{name}</p>
      <p className="team-role">{role}</p>
    </Reveal>
  )
}

export default function CascadeGuardLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <div className="cg-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        .cg-root {
          --bg-void: #070A11;
          --bg-deep: #0B111D;
          --bg-panel: #101928;
          --bg-panel-alt: #131E30;
          --border-subtle: rgba(148,163,196,0.14);
          --border-strong: rgba(148,163,196,0.28);
          --text-primary: #EAF0FB;
          --text-secondary: #9FADC9;
          --text-dim: #5C6B87;
          --electric: #2E9EFF;
          --electric-soft: rgba(46,158,255,0.16);
          --danger: #FF4B36;
          --danger-soft: rgba(255,75,54,0.18);
          --alt: #FF9A44;
          --stable: #22D3AA;
          --stable-soft: rgba(34,211,170,0.16);
          font-family: 'Inter', sans-serif;
          background: var(--bg-void);
          color: var(--text-primary);
          position: relative;
          overflow-x: hidden;
          min-height: 100vh;
        }
        .cg-root * { box-sizing: border-box; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .mono-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-dim);
        }
        .eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--electric);
          margin-bottom: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .eyebrow::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: var(--electric);
          box-shadow: 0 0 8px var(--electric);
        }
        .text-danger { color: var(--danger); }
        .text-alt { color: var(--alt); }
        .text-stable { color: var(--stable); }
        .text-dim { color: var(--text-dim); }

        .reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal-visible { opacity: 1; transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) {
          .reveal { opacity: 1; transform: none; transition: none; }
        }

        .ambient-network {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          opacity: 0.5;
          pointer-events: none;
        }
        .ambient-edge {
          stroke: var(--electric);
          stroke-width: 0.08;
          opacity: 0.14;
          animation: ambientPulse 6s ease-in-out infinite;
        }
        .ambient-node {
          fill: var(--electric);
          opacity: 0.25;
          animation: ambientFlicker 5s ease-in-out infinite;
        }
        @keyframes ambientPulse {
          0%, 100% { opacity: 0.08; }
          50% { opacity: 0.26; }
        }
        @keyframes ambientFlicker {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.5; }
        }
        .bg-grid {
          position: fixed;
          inset: 0;
          z-index: 0;
          background-image:
            linear-gradient(rgba(148,163,196,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148,163,196,0.05) 1px, transparent 1px);
          background-size: 44px 44px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 90%);
          pointer-events: none;
        }
        .bg-vignette {
          position: fixed;
          inset: 0;
          z-index: 0;
          background: radial-gradient(ellipse 70% 50% at 50% -10%, rgba(46,158,255,0.10), transparent 60%);
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .ambient-edge, .ambient-node { animation: none; }
        }

        .shell { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; padding-left: 1.5rem; padding-right: 1.5rem; }
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          border-bottom: 1px solid transparent;
          transition: background-color 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
        }
        .navbar-scrolled {
          background: rgba(7,10,17,0.86);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border-subtle);
        }
        .nav-inner { display: flex; align-items: center; justify-content: space-between; height: 4.25rem; }
        .nav-logo { display: flex; align-items: center; gap: 0.55rem; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.05rem; letter-spacing: -0.01em; color: var(--text-primary); text-decoration: none; }
        .nav-logo-mark {
          width: 30px; height: 30px; border-radius: 8px;
          background: linear-gradient(135deg, var(--electric), var(--danger));
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 18px rgba(46,158,255,0.35);
        }
        .nav-links { display: none; align-items: center; gap: 2rem; }
        .nav-link { font-size: 0.875rem; color: var(--text-secondary); text-decoration: none; transition: color 0.2s ease; }
        .nav-link:hover { color: var(--text-primary); }
        .nav-cta-wrap { display: none; align-items: center; }
        .nav-mobile-btn { display: inline-flex; color: var(--text-secondary); background: none; border: none; padding: 0.4rem; }
        @media (min-width: 900px) {
          .nav-links { display: flex; }
          .nav-cta-wrap { display: flex; }
          .nav-mobile-btn { display: none; }
        }
        .mobile-menu {
          position: fixed; inset: 4.25rem 0 0 0; z-index: 49;
          background: rgba(7,10,17,0.98); backdrop-filter: blur(12px);
          padding: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem;
          border-top: 1px solid var(--border-subtle);
        }
        .mobile-menu .nav-link { font-size: 1.05rem; }

        .btn { font-family: 'Inter', sans-serif; font-weight: 600; font-size: 0.9rem; border-radius: 8px; padding: 0.75rem 1.4rem; display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer; transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease, border-color 0.18s ease; border: 1px solid transparent; text-decoration: none; }
        .btn:active { transform: translateY(1px); }
        .btn-primary { background: var(--electric); color: #041322; box-shadow: 0 0 0 rgba(46,158,255,0); }
        .btn-primary:hover { box-shadow: 0 0 26px rgba(46,158,255,0.45); transform: translateY(-1px); }
        .btn-outline { background: transparent; border-color: var(--border-strong); color: var(--text-primary); }
        .btn-outline:hover { border-color: var(--electric); color: var(--electric); background: var(--electric-soft); }
        .btn-sm { padding: 0.55rem 1.1rem; font-size: 0.82rem; }

        .hero { position: relative; padding-top: 9rem; padding-bottom: 5rem; }
        .hero-grid { display: grid; grid-template-columns: 1fr; gap: 3rem; align-items: center; }
        @media (min-width: 1024px) { .hero-grid { grid-template-columns: 1.05fr 0.95fr; gap: 2rem; } }
        .hero-status {
          display: inline-flex; align-items: center; gap: 0.5rem;
          border: 1px solid var(--border-subtle); border-radius: 999px;
          padding: 0.4rem 0.9rem; margin-bottom: 1.75rem;
          background: rgba(16,25,40,0.6);
        }
        .live-dot { width: 7px; height: 7px; border-radius: 999px; background: var(--stable); box-shadow: 0 0 8px var(--stable); animation: livePulse 2s ease-in-out infinite; flex-shrink: 0; }
        @keyframes livePulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
        .hero-title { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(2.3rem, 5.4vw, 3.85rem); line-height: 1.06; letter-spacing: -0.02em; color: var(--text-primary); }
        .hero-title-cascade { background: linear-gradient(100deg, var(--alt), var(--danger)); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .hero-sub { margin-top: 1.5rem; font-size: 1.05rem; line-height: 1.65; color: var(--text-secondary); max-width: 34rem; }
        .hero-actions { margin-top: 2.25rem; display: flex; flex-wrap: wrap; gap: 0.9rem; }
        .hero-meta { margin-top: 2.75rem; display: flex; flex-wrap: wrap; gap: 1.75rem; }
        .hero-meta-item { display: flex; align-items: baseline; gap: 0.4rem; }
        .hero-meta-value { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.25rem; color: var(--text-primary); }
        .hero-meta-label { font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-dim); }

        .cascade-graphic { position: relative; width: 100%; aspect-ratio: 100 / 76; border-radius: 16px; border: 1px solid var(--border-subtle); background: radial-gradient(ellipse at 30% 20%, rgba(46,158,255,0.10), transparent 55%), var(--bg-deep); overflow: visible; }
        .cascade-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
        .cascade-edge-base { stroke: rgba(148,163,196,0.22); stroke-width: 0.35; }
        .cascade-edge-pulse {
          stroke: var(--electric); stroke-width: 0.5; filter: url(#glow);
          animation: edgeCascade 6s ease-in-out infinite;
        }
        @keyframes edgeCascade {
          0%, 4% { stroke: var(--electric); opacity: 0.5; }
          10%, 22% { stroke: var(--danger); opacity: 1; }
          40%, 100% { stroke: var(--electric); opacity: 0.35; }
        }
        .cascade-node { position: absolute; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 0.4rem; }
        .cascade-node-dot {
          width: 46px; height: 46px; border-radius: 12px;
          background: var(--bg-panel); border: 1.5px solid var(--electric);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 0px rgba(46,158,255,0);
          animation: nodeCascade 6s ease-in-out infinite;
        }
        .cascade-node-mini .cascade-node-dot { width: 14px; height: 14px; border-radius: 999px; }
        @keyframes nodeCascade {
          0%, 4% { border-color: var(--electric); box-shadow: 0 0 10px rgba(46,158,255,0.4); background: var(--bg-panel); }
          10%, 26% { border-color: var(--danger); box-shadow: 0 0 22px rgba(255,75,54,0.6); background: rgba(255,75,54,0.14); }
          40%, 100% { border-color: var(--electric); box-shadow: 0 0 10px rgba(46,158,255,0.35); background: var(--bg-panel); }
        }
        .cascade-node-icon { width: 20px; height: 20px; color: var(--text-primary); }
        .cascade-node-label { font-family: 'JetBrains Mono', monospace; font-size: 0.56rem; letter-spacing: 0.08em; color: var(--text-dim); white-space: nowrap; text-align: center; }
        @media (max-width: 640px) { .cascade-node-label { display: none; } }
        @media (prefers-reduced-motion: reduce) {
          .cascade-node-dot, .cascade-edge-pulse, .live-dot { animation: none; }
        }

        section { position: relative; z-index: 1; padding-top: 5.5rem; padding-bottom: 5.5rem; }
        .section-head { max-width: 40rem; margin-bottom: 3rem; }
        .section-title { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(1.7rem, 3.4vw, 2.4rem); line-height: 1.18; letter-spacing: -0.015em; }
        .section-body { margin-top: 0.9rem; color: var(--text-secondary); line-height: 1.7; font-size: 1rem; }
        .divider { height: 1px; background: linear-gradient(90deg, transparent, var(--border-strong), transparent); }

        .problem-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
        @media (min-width: 860px) { .problem-grid { grid-template-columns: 1fr auto 1fr auto 1fr; align-items: stretch; } }
        .problem-arrow { display: none; align-items: center; justify-content: center; color: var(--text-dim); }
        @media (min-width: 860px) { .problem-arrow { display: flex; } }
        .problem-card {
          background: var(--bg-panel); border: 1px solid var(--border-subtle); border-radius: 14px;
          padding: 1.6rem; transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }
        .problem-card:hover { border-color: rgba(255,75,54,0.4); transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,0,0,0.35); }
        .problem-card-tag { display: block; margin-bottom: 1rem; color: var(--danger); }
        .problem-card-icon-wrap { width: 46px; height: 46px; border-radius: 10px; background: var(--danger-soft); display: flex; align-items: center; justify-content: center; margin-bottom: 1.1rem; }
        .problem-card-icon { width: 22px; height: 22px; color: var(--danger); }
        .problem-card-title { font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 1.08rem; margin-bottom: 0.5rem; }
        .problem-card-body { color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6; }

        .steps-grid { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
        @media (min-width: 780px) { .steps-grid { grid-template-columns: repeat(3, 1fr); } }
        .step-card { background: linear-gradient(180deg, var(--bg-panel), var(--bg-deep)); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 1.75rem; position: relative; }
        .step-card:hover { border-color: rgba(46,158,255,0.4); }
        .step-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
        .step-index { font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; color: var(--electric); border: 1px solid rgba(46,158,255,0.35); border-radius: 999px; padding: 0.2rem 0.65rem; }
        .step-icon { width: 24px; height: 24px; color: var(--text-dim); }
        .step-title { font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 1.1rem; margin-bottom: 0.55rem; }
        .step-body { color: var(--text-secondary); font-size: 0.9rem; line-height: 1.65; }

        .demo-panel { border: 1px solid var(--border-subtle); border-radius: 16px; background: var(--bg-panel); overflow: hidden; }
        .demo-panel-head { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border-subtle); background: var(--bg-panel-alt); flex-wrap: wrap; gap: 0.5rem; }
        .demo-panel-head-sub { display: none; }
        @media (min-width: 640px) { .demo-panel-head-sub { display: inline; } }
        .demo-panel-body { display: grid; grid-template-columns: 1fr; }
        @media (min-width: 900px) { .demo-panel-body { grid-template-columns: 1.3fr 1fr; } }
        .demo-graph { position: relative; aspect-ratio: 100 / 92; border-bottom: 1px solid var(--border-subtle); background: radial-gradient(ellipse at 50% 0%, rgba(46,158,255,0.08), transparent 60%); }
        @media (min-width: 900px) { .demo-graph { border-bottom: none; border-right: 1px solid var(--border-subtle); } }
        .demo-edge { stroke: rgba(148,163,196,0.28); stroke-width: 0.4; transition: stroke 0.3s ease; }
        .demo-edge-live { stroke: var(--danger); stroke-width: 0.7; opacity: 0.9; }
        .demo-node {
          position: absolute; transform: translate(-50%, -50%); width: 38px; height: 38px; border-radius: 10px;
          background: var(--bg-deep); border: 1.5px solid var(--border-strong); display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .demo-node-icon { width: 17px; height: 17px; color: var(--text-secondary); transition: color 0.2s ease; }
        .demo-node-idle:hover { border-color: var(--electric); }
        .demo-node-origin { border-color: var(--electric); background: var(--electric-soft); box-shadow: 0 0 16px rgba(46,158,255,0.5); }
        .demo-node-origin .demo-node-icon { color: var(--electric); }
        .demo-node-affected { border-color: var(--danger); background: var(--danger-soft); box-shadow: 0 0 14px rgba(255,75,54,0.4); }
        .demo-node-affected .demo-node-icon { color: var(--danger); }
        .demo-node-tooltip {
          position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
          font-family: 'JetBrains Mono', monospace; font-size: 0.62rem; white-space: nowrap;
          background: var(--bg-void); border: 1px solid var(--border-subtle); border-radius: 6px; padding: 0.3rem 0.5rem;
          opacity: 0; pointer-events: none; transition: opacity 0.15s ease; color: var(--text-secondary);
        }
        .demo-node:hover .demo-node-tooltip, .demo-node:focus-visible .demo-node-tooltip { opacity: 1; }
        .demo-readout { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.4rem; }
        .demo-readout-label { margin-bottom: 0.3rem; }
        .demo-readout-value { font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 1.15rem; }
        .demo-readout-accent { color: var(--electric); }
        .demo-readout-row { display: flex; gap: 2rem; }
        .demo-readout-list { list-style: none; padding: 0; margin: 0.4rem 0 0 0; display: flex; flex-direction: column; gap: 0.4rem; }
        .demo-readout-list li { font-size: 0.86rem; color: var(--text-secondary); padding-left: 0.9rem; position: relative; }
        .demo-readout-list li::before { content: ""; position: absolute; left: 0; top: 0.5em; width: 5px; height: 5px; border-radius: 999px; background: var(--danger); }
        .demo-caption { padding: 0.85rem 1.25rem; font-size: 0.78rem; color: var(--text-dim); border-top: 1px solid var(--border-subtle); }

        .stats-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
        @media (min-width: 700px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1080px) { .stats-grid { grid-template-columns: repeat(4, 1fr); } }
        .stat-card { background: var(--bg-panel); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 1.6rem; }
        .stat-icon { width: 22px; height: 22px; color: var(--stable); margin-bottom: 1rem; }
        .stat-value { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 2.1rem; letter-spacing: -0.02em; }
        .stat-label { margin-top: 0.35rem; font-size: 0.86rem; color: var(--text-secondary); }
        .stat-note { margin-top: 0.6rem; font-size: 0.76rem; color: var(--text-dim); line-height: 1.5; }

        .tech-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.9rem; }
        @media (min-width: 700px) { .tech-grid { grid-template-columns: repeat(3, 1fr); } }
        .tech-badge { display: flex; align-items: center; gap: 0.85rem; border: 1px solid var(--border-subtle); background: var(--bg-panel); border-radius: 12px; padding: 1rem 1.1rem; transition: border-color 0.2s ease; }
        .tech-badge:hover { border-color: var(--border-strong); }
        .tech-badge-icon { width: 20px; height: 20px; color: var(--electric); flex-shrink: 0; }
        .tech-badge-name { font-weight: 600; font-size: 0.88rem; }
        .tech-badge-detail { font-size: 0.75rem; color: var(--text-dim); margin-top: 0.1rem; }

        .team-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
        @media (min-width: 700px) { .team-grid { grid-template-columns: repeat(4, 1fr); } }
        .team-card { text-align: center; border: 1px solid var(--border-subtle); background: var(--bg-panel); border-radius: 14px; padding: 1.75rem 1rem; }
        .team-avatar { width: 62px; height: 62px; border-radius: 999px; margin: 0 auto 1rem auto; display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: var(--bg-void); }
        .team-avatar-electric { background: linear-gradient(135deg, var(--electric), #7FCBFF); }
        .team-avatar-danger { background: linear-gradient(135deg, var(--danger), var(--alt)); }
        .team-avatar-stable { background: linear-gradient(135deg, var(--stable), #7FF0D6); }
        .team-avatar-alt { background: linear-gradient(135deg, var(--alt), #FFD08A); }
        .team-name { font-weight: 600; font-size: 0.94rem; }
        .team-role { font-size: 0.78rem; color: var(--text-dim); margin-top: 0.2rem; }

        .cta-banner { border: 1px solid var(--border-subtle); border-radius: 20px; padding: 3rem 2rem; text-align: center; background: radial-gradient(ellipse at 50% 0%, rgba(46,158,255,0.14), transparent 65%), var(--bg-panel); }
        .cta-banner-title { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(1.5rem, 3vw, 2.1rem); letter-spacing: -0.01em; }
        .cta-banner-body { margin-top: 0.75rem; color: var(--text-secondary); max-width: 32rem; margin-left: auto; margin-right: auto; }
        .cta-banner-actions { margin-top: 1.75rem; display: flex; justify-content: center; flex-wrap: wrap; gap: 0.9rem; }

        footer { border-top: 1px solid var(--border-subtle); padding-top: 3.5rem; padding-bottom: 2.5rem; }
        .footer-grid { display: grid; grid-template-columns: 1fr; gap: 2.5rem; }
        @media (min-width: 780px) { .footer-grid { grid-template-columns: 1.4fr 1fr 1fr 1fr; } }
        .footer-heading { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-dim); margin-bottom: 1rem; }
        .footer-links { display: flex; flex-direction: column; gap: 0.65rem; }
        .footer-links a { color: var(--text-secondary); font-size: 0.88rem; text-decoration: none; transition: color 0.2s ease; }
        .footer-links a:hover { color: var(--electric); }
        .footer-socials { display: flex; gap: 0.65rem; margin-top: 1.1rem; }
        .footer-social-btn { width: 36px; height: 36px; border-radius: 9px; border: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: center; color: var(--text-secondary); transition: all 0.2s ease; }
        .footer-social-btn:hover { border-color: var(--electric); color: var(--electric); }
        .footer-bottom { margin-top: 3rem; padding-top: 1.75rem; border-top: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 0.75rem; align-items: center; text-align: center; }
        @media (min-width: 700px) { .footer-bottom { flex-direction: row; justify-content: space-between; text-align: left; } }
        .footer-bottom p { font-size: 0.78rem; color: var(--text-dim); }
      `}</style>

      <div className="bg-vignette" />
      <div className="bg-grid" />
      <AmbientNetwork />

      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="shell nav-inner">
          <a href="#top" className="nav-logo">
            <span className="nav-logo-mark">
              <Waypoints className="w-4 h-4" style={{ color: '#04101c' }} />
            </span>
            CascadeGuard
          </a>
          <nav className="nav-links">
            <NavLink href="#problem">Problem</NavLink>
            <NavLink href="#how-it-works">How It Works</NavLink>
            <NavLink href="#demo">Demo</NavLink>
            <NavLink href="#impact">Impact</NavLink>
            <NavLink href="#team">Team</NavLink>
          </nav>
          <div className="nav-cta-wrap">
            <a href="#demo" className="btn btn-primary btn-sm">
              See Demo <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <button className="nav-mobile-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            <NavLink href="#problem" onClick={closeMenu}>Problem</NavLink>
            <NavLink href="#how-it-works" onClick={closeMenu}>How It Works</NavLink>
            <NavLink href="#demo" onClick={closeMenu}>Demo</NavLink>
            <NavLink href="#impact" onClick={closeMenu}>Impact</NavLink>
            <NavLink href="#team" onClick={closeMenu}>Team</NavLink>
            <a href="#demo" onClick={closeMenu} className="btn btn-primary" style={{ justifyContent: 'center' }}>
              See Demo <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      <div id="top" />
      <section className="hero">
        <div className="shell">
          <div className="hero-grid">
            <div>
              <div className="hero-status">
                <span className="live-dot" />
                <span className="mono-label" style={{ color: 'var(--text-secondary)' }}>
                  MONITORING 4 CRITICAL NETWORKS
                </span>
              </div>
              <h1 className="hero-title">
                Predicting <span className="hero-title-cascade">Cascading Failures</span> Before They Happen.
              </h1>
              <p className="hero-sub">
                CascadeGuard maps how power, water, hospitals, and communications depend on
                each other — so when a hazard strikes one system, you see the chain reaction
                coming, instead of finding out when the third or fourth system goes dark.
              </p>
              <div className="hero-actions">
                <a href="#demo" className="btn btn-primary">
                  <Play className="w-4 h-4" /> See Demo
                </a>
                <a href="#problem" className="btn btn-outline">
                  Learn More <ChevronRight className="w-4 h-4" />
                </a>
              </div>
              <div className="hero-meta">
                <div className="hero-meta-item">
                  <span className="hero-meta-value">4</span>
                  <span className="hero-meta-label">Hazard Types</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-value">1,200+</span>
                  <span className="hero-meta-label">Nodes Mapped</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-value">Real-time</span>
                  <span className="hero-meta-label">Simulation</span>
                </div>
              </div>
            </div>
            <Reveal>
              <CascadeGraphic />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="problem">
        <div className="shell">
          <Reveal className="section-head">
            <SectionEyebrow>The Blind Spot</SectionEyebrow>
            <h2 className="section-title">Disaster tech watches the hazard. It should be watching what happens next.</h2>
            <p className="section-body">
              Most early-warning systems stop at the earthquake, the flood line, or the outbreak
              curve. But damage doesn't spread the way the hazard does — it spreads through the
              dependencies underneath it. One failed substation can take down water treatment,
              then the hospitals that depend on both.
            </p>
          </Reveal>
          <div className="problem-grid">
            <ProblemCard icon={Zap} tag="STAGE 01" title="Power Failure" body="A substation goes offline during a flood or grid overload, cutting electricity to everything downstream of it." delay={0} />
            <div className="problem-arrow"><ArrowRight className="w-6 h-6" /></div>
            <ProblemCard icon={Droplets} tag="STAGE 02" title="Water Contamination" body="Pumping and treatment stations lose power, treatment stalls, and contaminated water reaches the supply within hours." delay={120} />
            <div className="problem-arrow"><ArrowRight className="w-6 h-6" /></div>
            <ProblemCard icon={Building2} tag="STAGE 03" title="Hospital Overload" body="Hospitals run on backup power while treating a surge of patients — with unsafe water and unreliable comms on top." delay={240} />
          </div>
        </div>
      </section>

      <div className="shell"><div className="divider" /></div>

      <section id="how-it-works">
        <div className="shell">
          <Reveal className="section-head">
            <SectionEyebrow>How CascadeGuard Works</SectionEyebrow>
            <h2 className="section-title">Three steps between a hazard forecast and a protected system.</h2>
          </Reveal>
          <div className="steps-grid">
            <StepCard index="01" icon={Waypoints} title="Map infrastructure as a dependency graph" body="Power, water, healthcare, and communications assets are modeled as a live graph of who depends on whom — not just where they sit on a map." delay={0} />
            <StepCard index="02" icon={Activity} title="Simulate cascade failure in real time" body="As a hazard develops, CascadeGuard runs failure simulations across the graph to see which outages ripple fastest and furthest." delay={120} />
            <StepCard index="03" icon={ShieldAlert} title="AI prioritizes critical nodes to protect first" body="Nodes are ranked by downstream impact, so response teams know exactly which substation or pump station to shore up first." delay={240} />
          </div>
        </div>
      </section>

      <section id="demo">
        <div className="shell">
          <Reveal className="section-head">
            <SectionEyebrow>Interactive Demo</SectionEyebrow>
            <h2 className="section-title">Trace a failure through the grid yourself.</h2>
            <p className="section-body">
              This is a simplified view of a metro-area dependency graph. Select any
              infrastructure node to see everything downstream of it light up.
            </p>
          </Reveal>
          <Reveal>
            <DemoSimulator />
          </Reveal>
        </div>
      </section>

      <div className="shell"><div className="divider" /></div>

      <section id="impact">
        <div className="shell">
          <Reveal className="section-head">
            <SectionEyebrow>Impact</SectionEyebrow>
            <h2 className="section-title">Seeing the cascade early changes what response teams can do.</h2>
          </Reveal>
          <div className="stats-grid">
            <StatCard icon={Clock} value="~2.4×" label="Faster emergency response coordination" note="Time from first sensor alert to a prioritized action list, pilot simulations" delay={0} />
            <StatCard icon={TrendingDown} value="40%" label="Fewer secondary-disaster events" note="Cascades interrupted before a second system failed, pilot simulations" delay={100} />
            <StatCard icon={HeartPulse} value="Priority" label="Hospitals and dispatch protected first" note="Critical-care nodes are ranked and shielded ahead of lower-impact ones" delay={200} />
            <StatCard icon={Globe2} value="Beyond disasters" label="Same graph model applies to cybersecurity and climate adaptation" note="Any system of interdependent infrastructure can be mapped and simulated" delay={300} />
          </div>
        </div>
      </section>

      <section id="stack">
        <div className="shell">
          <Reveal className="section-head">
            <SectionEyebrow>Under The Hood</SectionEyebrow>
            <h2 className="section-title">Built on open tooling, not a black box.</h2>
          </Reveal>
          <Reveal>
            <div className="tech-grid">
              <TechBadge icon={Cpu} name="Python" detail="Core simulation engine" />
              <TechBadge icon={Waypoints} name="NetworkX" detail="Dependency graph modeling" />
              <TechBadge icon={MapIcon} name="Mapbox / Leaflet" detail="Geospatial visualization" />
              <TechBadge icon={Atom} name="React" detail="Command-center interface" />
              <TechBadge icon={Wind} name="Tailwind CSS" detail="Design system" />
              <TechBadge icon={Database} name="PostgreSQL + TimescaleDB" detail="Infrastructure + sensor data" />
            </div>
          </Reveal>
        </div>
      </section>

      <div className="shell"><div className="divider" /></div>

      <section id="team">
        <div className="shell">
          <Reveal className="section-head">
            <SectionEyebrow>Team</SectionEyebrow>
            <h2 className="section-title">Infrastructure, data, and emergency response, in one room.</h2>
          </Reveal>
          <div className="team-grid">
            <TeamCard name="Dana Okoro" role="Founder & CEO" initials="DO" accent="electric" delay={0} />
            <TeamCard name="Marcus Feld" role="Head of Infrastructure Modeling" initials="MF" accent="danger" delay={80} />
            <TeamCard name="Priya Nandan" role="Lead Data Scientist" initials="PN" accent="stable" delay={160} />
            <TeamCard name="Sam Ruiz" role="Emergency Response Advisor" initials="SR" accent="alt" delay={240} />
          </div>
        </div>
      </section>

      <section>
        <div className="shell">
          <Reveal className="cta-banner">
            <h2 className="cta-banner-title">See your region's cascade before the next hazard does.</h2>
            <p className="cta-banner-body">
              Walk through a live simulation with our team, or explore the dependency
              graph on your own first.
            </p>
            <div className="cta-banner-actions">
              <a href="#demo" className="btn btn-primary">
                <Play className="w-4 h-4" /> See Demo
              </a>
              <a href="#top" className="btn btn-outline">
                Learn More <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        <div className="shell">
          <div className="footer-grid">
            <div>
              <a href="#top" className="nav-logo">
                <span className="nav-logo-mark">
                  <Waypoints className="w-4 h-4" style={{ color: '#04101c' }} />
                </span>
                CascadeGuard
              </a>
              <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.88rem', maxWidth: '22rem', lineHeight: 1.6 }}>
                Mapping the hidden dependencies between power, water, healthcare, and
                communications — before a hazard turns one outage into four.
              </p>
              <div className="footer-socials">
                <a href="#" className="footer-social-btn" aria-label="GitHub"><Github className="w-4 h-4" /></a>
                <a href="#" className="footer-social-btn" aria-label="Twitter"><Twitter className="w-4 h-4" /></a>
                <a href="#" className="footer-social-btn" aria-label="LinkedIn"><Linkedin className="w-4 h-4" /></a>
                <a href="#" className="footer-social-btn" aria-label="Email"><Mail className="w-4 h-4" /></a>
              </div>
            </div>
            <div>
              <p className="footer-heading">Product</p>
              <div className="footer-links">
                <a href="#problem">Problem</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#demo">Demo</a>
                <a href="#impact">Impact</a>
              </div>
            </div>
            <div>
              <p className="footer-heading">Company</p>
              <div className="footer-links">
                <a href="#team">Team</a>
                <a href="#">Careers</a>
                <a href="#">Contact</a>
                <a href="#">Press Kit</a>
              </div>
            </div>
            <div>
              <p className="footer-heading">Research</p>
              <div className="footer-links">
                <a href="#">Infrastructure Interdependency Modeling</a>
                <a href="#">Cascading Failure Case Studies</a>
                <a href="#">Open Simulation Dataset</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 CascadeGuard. All systems monitored.</p>
            <p className="font-mono">contact@cascadeguard.io</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
