import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCw, Droplet, Sparkles, Scissors, Package } from 'lucide-react'

// SVG Components
const SowSVG = ({ className = "" }) => (
  <svg viewBox="0 0 200 150" className={className}>
    {/* Ground/Soil */}
    <rect x="0" y="100" width="200" height="50" fill="#8B4513" />
    <rect x="0" y="100" width="200" height="20" fill="#A0522D" />

    {/* Seed Packet */}
    <rect x="70" y="30" width="60" height="50" fill="#fef3c7" rx="3" />
    <rect x="75" y="35" width="50" height="40" fill="#fde68a" />
    <path d="M85 45 L95 45 L90 55 Z" fill="#15803d" />
    <text x="100" y="75" fontSize="8" fill="#15803d" fontWeight="bold">SEEDS</text>

    {/* Hand/Seed dropping */}
    <ellipse cx="100" cy="60" rx="12" ry="8" fill="#fbbf24" opacity="0.7" />
    <ellipse cx="100" cy="70" rx="8" ry="6" fill="#f59e0b" opacity="0.7" />

    {/* Falling Seeds */}
    <ellipse cx="100" cy="85" rx="4" ry="6" fill="#D4A574" />
    <ellipse cx="95" cy="90" rx="3" ry="5" fill="#D4A574" />
    <ellipse cx="105" cy="92" rx="3" ry="5" fill="#D4A574" />

    {/* Soil where seed lands */}
    <circle cx="100" cy="100" r="15" fill="#8B4513" opacity="0.6" />
  </svg>
)

const SeedSVG = ({ className = "" }) => (
  <svg viewBox="0 0 100 120" className={className}>
    {/* Soil Mound */}
    <path
      d="M10 90 Q30 80, 50 85 T90 90 L90 100 L10 100 Z"
      fill="#8B4513"
      opacity="0.8"
    />
    <path
      d="M15 92 Q30 85, 50 88 T85 92 L85 100 L15 100 Z"
      fill="#A0522D"
    />
    {/* Seed Body */}
    <ellipse cx="50" cy="75" rx="8" ry="12" fill="#D4A574" />
    <ellipse cx="50" cy="75" rx="6" ry="10" fill="#C19A6B" />
    {/* Seed Detail */}
    <path
      d="M45 70 Q50 68, 55 70"
      stroke="#8B6F47"
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
)

const SproutSVG = ({ className = "" }) => (
  <svg viewBox="0 0 100 120" className={className}>
    {/* Soil Mound */}
    <path
      d="M10 90 Q30 80, 50 85 T90 90 L90 100 L10 100 Z"
      fill="#8B4513"
      opacity="0.8"
    />
    <path
      d="M15 92 Q30 85, 50 88 T85 92 L85 100 L15 100 Z"
      fill="#A0522D"
    />
    {/* Stem */}
    <path
      d="M50 90 L50 60"
      stroke="#22c55e"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Leaves */}
    <ellipse cx="45" cy="55" rx="6" ry="10" fill="#16a34a" transform="rotate(-20 45 55)" />
    <ellipse cx="55" cy="55" rx="6" ry="10" fill="#16a34a" transform="rotate(20 55 55)" />
    <ellipse cx="50" cy="50" rx="5" ry="8" fill="#15803d" />
  </svg>
)

const SeedlingSVG = ({ className = "" }) => (
  <svg viewBox="0 0 120 150" className={className}>
    {/* Soil Mound */}
    <path
      d="M10 110 Q30 100, 60 105 T110 110 L110 120 L10 120 Z"
      fill="#8B4513"
      opacity="0.8"
    />
    <path
      d="M15 112 Q30 105, 60 108 T105 112 L105 120 L15 120 Z"
      fill="#A0522D"
    />
    {/* Stem - taller */}
    <path
      d="M60 110 L60 70"
      stroke="#22c55e"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* More leaves */}
    <ellipse cx="50" cy="65" rx="7" ry="12" fill="#16a34a" transform="rotate(-25 50 65)" />
    <ellipse cx="70" cy="65" rx="7" ry="12" fill="#16a34a" transform="rotate(25 70 65)" />
    <ellipse cx="60" cy="60" rx="6" ry="10" fill="#15803d" />
    <ellipse cx="55" cy="75" rx="5" ry="8" fill="#16a34a" />
    <ellipse cx="65" cy="75" rx="5" ry="8" fill="#16a34a" />
  </svg>
)

const SaplingSVG = ({ className = "" }) => (
  <svg viewBox="0 0 150 200" className={className}>
    {/* Soil Mound */}
    <path
      d="M10 150 Q30 140, 75 145 T140 150 L140 160 L10 160 Z"
      fill="#8B4513"
      opacity="0.8"
    />
    <path
      d="M15 152 Q30 145, 75 148 T135 152 L135 160 L15 160 Z"
      fill="#A0522D"
    />
    {/* Small Trunk */}
    <rect x="70" y="120" width="10" height="40" fill="#8B4513" rx="2" />
    <rect x="72" y="120" width="6" height="40" fill="#A0522D" />
    {/* Foliage - small clusters */}
    <ellipse cx="75" cy="100" rx="20" ry="25" fill="#15803d" />
    <ellipse cx="65" cy="105" rx="15" ry="20" fill="#16a34a" />
    <ellipse cx="85" cy="105" rx="15" ry="20" fill="#16a34a" />
    <ellipse cx="75" cy="90" rx="18" ry="22" fill="#15803d" />
  </svg>
)

const YoungTreeSVG = ({ className = "" }) => (
  <svg viewBox="0 0 180 250" className={className}>
    {/* Soil Mound */}
    <path
      d="M10 200 Q30 190, 90 195 T170 200 L170 210 L10 210 Z"
      fill="#8B4513"
      opacity="0.8"
    />
    <path
      d="M15 202 Q30 195, 90 198 T165 202 L165 210 L15 210 Z"
      fill="#A0522D"
    />
    {/* Trunk */}
    <rect x="85" y="160" width="15" height="50" fill="#8B4513" rx="2" />
    <rect x="87" y="160" width="11" height="50" fill="#A0522D" />
    {/* Foliage Clusters - growing */}
    <ellipse cx="90" cy="130" rx="28" ry="32" fill="#15803d" />
    <ellipse cx="78" cy="135" rx="20" ry="25" fill="#16a34a" />
    <ellipse cx="102" cy="135" rx="20" ry="25" fill="#16a34a" />
    <ellipse cx="90" cy="115" rx="22" ry="28" fill="#15803d" />
    <ellipse cx="82" cy="120" rx="16" ry="20" fill="#16a34a" />
    <ellipse cx="98" cy="120" rx="16" ry="20" fill="#16a34a" />
  </svg>
)

const TreeSVG = ({ className = "" }) => (
  <svg viewBox="0 0 200 300" className={className}>
    {/* Trunk */}
    <rect x="90" y="180" width="20" height="80" fill="#8B4513" rx="2" />
    <rect x="92" y="180" width="16" height="80" fill="#A0522D" rx="1" />
    {/* Bark texture */}
    <path d="M95 200 L95 260" stroke="#654321" strokeWidth="1" opacity="0.5" />
    <path d="M105 200 L105 260" stroke="#654321" strokeWidth="1" opacity="0.5" />

    {/* Foliage Clusters - Bottom Layer */}
    <ellipse cx="100" cy="150" rx="35" ry="40" fill="#15803d" />
    <ellipse cx="85" cy="160" rx="25" ry="30" fill="#16a34a" />
    <ellipse cx="115" cy="160" rx="25" ry="30" fill="#16a34a" />

    {/* Middle Layer */}
    <ellipse cx="100" cy="120" rx="30" ry="35" fill="#15803d" />
    <ellipse cx="88" cy="125" rx="20" ry="25" fill="#16a34a" />
    <ellipse cx="112" cy="125" rx="20" ry="25" fill="#16a34a" />

    {/* Top Layer */}
    <ellipse cx="100" cy="95" rx="25" ry="30" fill="#15803d" />
    <ellipse cx="92" cy="100" rx="18" ry="22" fill="#16a34a" />
    <ellipse cx="108" cy="100" rx="18" ry="22" fill="#16a34a" />

    {/* Highlights */}
    <ellipse cx="95" cy="110" rx="8" ry="10" fill="#22c55e" opacity="0.6" />
    <ellipse cx="105" cy="140" rx="10" ry="12" fill="#22c55e" opacity="0.6" />
  </svg>
)

// Simple human planter illustration used near the seed
const HumanPlanterSVG = ({ className = "" }) => (
  <svg viewBox="0 0 80 120" className={className}>
    {/* Ground */}
    <rect x="0" y="90" width="80" height="30" fill="#8B4513" opacity="0.5" />
    {/* Body */}
    <rect x="32" y="45" width="16" height="28" rx="4" fill="#0ea5e9" />
    {/* Head */}
    <circle cx="40" cy="32" r="9" fill="#fed7aa" />
    {/* Hair */}
    <path d="M31 30 Q40 20 49 30 Q40 24 31 30" fill="#1f2937" />
    {/* Arms reaching down */}
    <path
      d="M32 52 Q25 65, 28 78"
      stroke="#fed7aa"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M48 52 Q55 65, 52 78"
      stroke="#fed7aa"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    {/* Legs / kneeling */}
    <path
      d="M34 73 Q30 88, 26 95"
      stroke="#1f2937"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M46 73 Q50 88, 54 95"
      stroke="#1f2937"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Hands near soil */}
    <circle cx="28" cy="80" r="3" fill="#fed7aa" />
    <circle cx="52" cy="80" r="3" fill="#fed7aa" />
  </svg>
)

const FactorySVG = ({ className = "" }) => (
  <svg viewBox="0 0 300 200" className={className}>
    {/* Ground */}
    <rect x="0" y="150" width="300" height="50" fill="#0f172a" opacity="0.15" />

    {/* Main plant block */}
    <rect x="40" y="80" width="200" height="90" fill="#64748b" />
    <rect x="45" y="85" width="190" height="80" fill="#cbd5e1" />

    {/* Side tall processing tower */}
    <rect x="55" y="40" width="60" height="60" fill="#475569" />
    <rect x="60" y="45" width="50" height="50" fill="#94a3b8" />

    {/* Flat industrial roof */}
    <rect x="40" y="75" width="200" height="8" fill="#334155" />

    {/* Industrial windows */}
    {[0, 1, 2, 3, 4].map((i) => (
      <rect
        key={`row1-${i}`}
        x={70 + i * 35}
        y={95}
        width="20"
        height="18"
        fill="#0ea5e9"
        opacity="0.75"
      />
    ))}
    {[0, 1, 2, 3, 4].map((i) => (
      <rect
        key={`row2-${i}`}
        x={70 + i * 35}
        y={120}
        width="20"
        height="18"
        fill="#0ea5e9"
        opacity="0.75"
      />
    ))}

    {/* Multiple chimneys */}
    <rect x="170" y="20" width="18" height="50" fill="#475569" />
    <rect x="195" y="15" width="18" height="55" fill="#475569" />
    <rect x="220" y="25" width="18" height="45" fill="#475569" />

    {/* Smoke plumes */}
    <ellipse cx="179" cy="15" rx="10" ry="12" fill="#e2e8f0" opacity="0.7" />
    <ellipse cx="200" cy="8" rx="9" ry="11" fill="#e2e8f0" opacity="0.6" />
    <ellipse cx="229" cy="12" rx="8" ry="10" fill="#e2e8f0" opacity="0.5" />

    {/* Conveyor belt */}
    <rect x="40" y="140" width="120" height="12" fill="#1f2937" />
    <rect x="42" y="142" width="116" height="8" fill="#0f172a" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={`roller-${i}`} cx={50 + i * 20} cy="146" r="3" fill="#9ca3af" />
    ))}

    {/* Large loading door */}
    <rect x="135" y="128" width="40" height="40" fill="#1f2937" />
    <rect x="138" y="131" width="34" height="34" fill="#020617" />
  </svg>
)

const TruckSVG = ({ className = "" }) => (
  <svg viewBox="0 0 200 120" className={className}>
    {/* Truck Body */}
    <rect x="20" y="50" width="100" height="50" fill="#0ea5e9" rx="3" />
    <rect x="25" y="55" width="90" height="40" fill="#38bdf8" />

    {/* Cab */}
    <rect x="120" y="60" width="50" height="40" fill="#0284c7" rx="3" />
    <rect x="125" y="65" width="40" height="30" fill="#0ea5e9" />

    {/* Windshield */}
    <polygon points="125,65 145,65 145,75 130,75" fill="#e0f2fe" opacity="0.8" />

    {/* Wheels */}
    <circle cx="50" cy="110" r="12" fill="#1e293b" />
    <circle cx="50" cy="110" r="8" fill="#475569" />
    <circle cx="50" cy="110" r="4" fill="#64748b" />

    <circle cx="130" cy="110" r="12" fill="#1e293b" />
    <circle cx="130" cy="110" r="8" fill="#475569" />
    <circle cx="130" cy="110" r="4" fill="#64748b" />

    {/* Logs on truck */}
    <ellipse cx="70" cy="65" rx="8" ry="15" fill="#8B4513" />
    <ellipse cx="85" cy="65" rx="8" ry="15" fill="#A0522D" />
    <ellipse cx="100" cy="65" rx="8" ry="15" fill="#8B4513" />

    {/* Details */}
    <rect x="30" y="70" width="5" height="20" fill="#0284c7" />
    <rect x="40" y="70" width="5" height="20" fill="#0284c7" />
  </svg>
)

const ChainsawSVG = ({ className = "" }) => (
  <svg viewBox="0 0 150 100" className={className}>
    {/* Chainsaw Body */}
    <rect x="20" y="40" width="80" height="20" fill="#1e293b" rx="3" />
    <rect x="25" y="42" width="70" height="16" fill="#334155" />

    {/* Handle */}
    <rect x="100" y="35" width="15" height="30" fill="#475569" rx="2" />
    <rect x="102" y="37" width="11" height="26" fill="#64748b" />

    {/* Chain/Blade */}
    <ellipse cx="60" cy="50" rx="35" ry="8" fill="#dc2626" opacity="0.8" />
    <ellipse cx="60" cy="50" rx="30" ry="6" fill="#ef4444" />

    {/* Chain Teeth */}
    {[...Array(8)].map((_, i) => {
      const angle = (i * 45) * Math.PI / 180
      const x = 60 + Math.cos(angle) * 30
      const y = 50 + Math.sin(angle) * 6
      return (
        <rect key={i} x={x - 2} y={y - 2} width="4" height="4" fill="#991b1b" />
      )
    })}

    {/* Engine */}
    <circle cx="40" cy="50" r="8" fill="#0f172a" />
    <circle cx="40" cy="50" r="5" fill="#1e293b" />
  </svg>
)

const LogsSVG = ({ className = "" }) => (
  <svg viewBox="0 0 200 150" className={className}>
    {/* Cut Logs */}
    <ellipse cx="50" cy="100" rx="20" ry="30" fill="#8B4513" />
    <ellipse cx="50" cy="100" rx="18" ry="28" fill="#A0522D" />
    <circle cx="50" cy="100" r="15" fill="#654321" />

    <ellipse cx="100" cy="100" rx="20" ry="30" fill="#8B4513" />
    <ellipse cx="100" cy="100" rx="18" ry="28" fill="#A0522D" />
    <circle cx="100" cy="100" r="15" fill="#654321" />

    <ellipse cx="150" cy="100" rx="20" ry="30" fill="#8B4513" />
    <ellipse cx="150" cy="100" rx="18" ry="28" fill="#A0522D" />
    <circle cx="150" cy="100" r="15" fill="#654321" />

    {/* Growth Rings */}
    {[10, 7, 4].map((r, i) => (
      <circle key={i} cx={50 + i * 50} cy="100" r={r} fill="none" stroke="#5a3a1a" strokeWidth="0.5" opacity="0.5" />
    ))}
  </svg>
)

const PulpSVG = ({ className = "" }) => (
  <svg viewBox="0 0 200 200" className={className}>
    {/* Vat/Container */}
    <rect x="40" y="60" width="120" height="100" fill="#cbd5e1" rx="5" />
    <rect x="45" y="65" width="110" height="90" fill="#e2e8f0" />

    {/* Pulp Liquid */}
    <rect x="50" y="70" width="100" height="80" fill="#fef3c7" opacity="0.8" />
    <rect x="50" y="70" width="100" height="80" fill="#fde68a" opacity="0.6" />

    {/* Pulp Texture */}
    {[...Array(20)].map((_, i) => (
      <circle
        key={i}
        cx={60 + (i % 5) * 20}
        cy={80 + Math.floor(i / 5) * 15}
        r="3"
        fill="#d97706"
        opacity="0.4"
      />
    ))}

    {/* Stirring */}
    <line x1="100" y1="70" x2="100" y2="150" stroke="#94a3b8" strokeWidth="3" />
    <circle cx="100" cy="110" r="8" fill="#64748b" />
  </svg>
)

const PaperStackSVG = ({ className = "" }) => (
  <svg viewBox="0 0 150 200" className={className}>
    {/* Stack Base */}
    <rect x="30" y="120" width="90" height="80" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
    <rect x="35" y="115" width="80" height="5" fill="#f1f5f9" />

    {/* Paper Sheets */}
    <rect x="35" y="100" width="80" height="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
    <rect x="40" y="85" width="70" height="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
    <rect x="45" y="70" width="60" height="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
    <rect x="50" y="55" width="50" height="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
    <rect x="55" y="40" width="40" height="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />

    {/* Top Sheet */}
    <rect x="60" y="25" width="30" height="20" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

    {/* Text Lines on Top Sheet */}
    <line x1="65" y1="32" x2="85" y2="32" stroke="#e2e8f0" strokeWidth="1" />
    <line x1="65" y1="37" x2="80" y2="37" stroke="#e2e8f0" strokeWidth="1" />
    <line x1="65" y1="42" x2="85" y2="42" stroke="#e2e8f0" strokeWidth="1" />
  </svg>
)

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime = null
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(value)
      }
    }
    requestAnimationFrame(animate)
  }, [value, duration])

  return (
    <span>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

const FingerHint = () => (
  <motion.div
    className="text-2xl md:text-3xl mb-1 select-none"
    animate={{ y: [0, 14, 0] }}
    transition={{
      duration: 1.1,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    👇
  </motion.div>
);


// Side info cards to fill whitespace beside animations
const SideColumn = ({ cards = [], align = 'left' }) => {
  if (!cards.length) return <div className="hidden lg:block" />
  return (
    <>
      {/* Mobile: Horizontal scroll layout */}
      <div className="lg:hidden mb-2 overflow-x-auto -mx-2 px-2 scrollbar-hide">
        <div className="flex gap-2 min-w-max">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.3 }}
              className="flex-shrink-0 w-28 bg-white/10 backdrop-blur-xl rounded-lg shadow-lg border border-white/20 p-2"
            >
              <p className="text-[9px] uppercase tracking-wide text-white/70 font-semibold mb-1">{card.title}</p>
              <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-gradient-to-r ${card.accent}`}>
                {card.value}
              </div>
              <p className="text-[10px] text-white/80 mt-1 leading-tight line-clamp-2">{card.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Desktop: Vertical column */}
      <div className={`hidden lg:flex flex-col gap-3 ${align === 'left' ? 'items-end pr-2' : 'items-start pl-2'}`}>
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.1 * idx, duration: 0.45 }}
            className="w-52 bg-white/10 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 p-3"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/70 font-semibold mb-1.5">{card.title}</p>
            <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${card.accent}`}>
              {card.value}
            </div>
            <p className="text-xs text-white/80 mt-2 leading-snug">{card.body}</p>
          </motion.div>
        ))}
      </div>
    </>
  )
}

function App() {
  const [stage, setStage] = useState(1)
  const [cultivationState, setCultivationState] = useState('sow') // 'sow', 'seed', 'sprout', 'seedling', 'sapling', 'young', 'tree'
  const [progress, setProgress] = useState(0)
  const [showDroplets, setShowDroplets] = useState(false)
  const [showSparkles, setShowSparkles] = useState(false)
  const [isHarvesting, setIsHarvesting] = useState(false)
  const [harvestStep, setHarvestStep] = useState('ready') // 'ready', 'cutting', 'falling', 'logs', 'loading'
  const [processingStep, setProcessingStep] = useState('chipping') // 'chipping', 'pulping', 'bleaching', 'drying', 'finished'
  const [showPaperStack, setShowPaperStack] = useState(false)
  const [growthProgress, setGrowthProgress] = useState(0)
  const [timeElapsed, setTimeElapsed] = useState(0) // in years
  const [isGrowing, setIsGrowing] = useState(false)
  const [isSowing, setIsSowing] = useState(false)
  const [showSeedsFalling, setShowSeedsFalling] = useState(false)
  const [growthPulse, setGrowthPulse] = useState(false)
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  const [adminFeedback, setAdminFeedback] = useState([])
  const [showPauseMoment, setShowPauseMoment] = useState(false)

  // User introduction state
  const [userName, setUserName] = useState('')
  const [hasStarted, setHasStarted] = useState(false)
  const [tempName, setTempName] = useState('')
  const [language, setLanguage] = useState('english') // 'english' or 'kannada'

  // Translations
  const translations = {
    english: {
      welcomeBadge: "Welcome to the Paperless Initiative",
      mainTitle: "What lies ahead?",
      mainSubtitle: "Discover what it truly takes.",
      introText: "Have you ever wondered about the hidden costs behind everyday things?",
      introDescription: "Join us on a journey that will reveal something you use every day, and what it takes to create it.",
      nameLabel: "Enter your name to begin this journey:",
      namePlaceholder: "Your name",
      startButton: "Start the journey",
      privacyNote: "Your name is used only inside this experience (stored locally in this browser).",
      chooseLanguage: "Choose Language / ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ",
      english: "English",
      kannada: "ಕನ್ನಡ",
      empathyTitle: "Empathy",
      empathyCaption: "Feel the forest",
      growthTitle: "Growth",
      growthCaption: "Nurture patiently",
      harvestTitle: "Harvest",
      harvestCaption: "A hard decision",
      processingTitle: "Processing",
      processingCaption: "Industry at work",
      impactTitle: "Impact",
      impactCaption: "Choose paperless",
      sowButton: "🌱 Sow Seeds",
      waterButton: "💧 Water",
      fertilizeButton: " Fertilize",
      harvestButton: " Harvest",
      processButton: " Process",
      trueCost: "The True Cost",
      impactMessage: "Do you realize how the paper industry impacts our forests, water, air, and climate? Before you print, take a moment to reflect.",
      adminPanel: "Admin Panel",
      feedbackTitle: "User Feedback",
      exportButton: "Export Feedback",
      clearButton: "Clear All Feedback",
      confirmClear: "Are you sure you want to clear all feedback? This cannot be undone.",
      feedbackPlaceholder: "Share your thoughts about this experience...",
      submitFeedback: "Submit Feedback",
      thankYou: "Thank you for your feedback!",
      close: "Close",
      plantPrompt: "Plant the seed 🌱",
      plantButton: "Plant This Seed",
      planting: "Planting...",
      waterPrompt: "Give it water 💧",
      waterInstruction: "Tap to water it.",
      waterButtonText: "Give It Life",
      nourishing: "Nourishing...",
      fertilizePrompt: "Add nutrients ✨",
      fertilizeInstruction: "Tap to fertilize it.",
      fertilizeButtonText: "Feed The Roots",
      feeding: "Feeding...",
      harvestPrompt: "Ready to harvest 🌳",
      harvestInstruction: "Tap to harvest the tree.",
      harvestButtonText: "Harvest Now",
      harvesting: "Harvesting...",
      processPrompt: "Process into paper 🏭",
      processInstruction: "Tap to start processing.",
      processButtonText: "Start Processing",
      processing: "Processing...",
      realizeEffort: "Did you realize the effort behind a single sheet of paper?",
      yearsEffort: "Years of growth, water, and energy — used in moments.",
      consumptionStats: "This stack consumed 80,000 L of water and released 45 kg CO₂.",
      chooseDigital: "Choose digital when possible. Use paper only when it truly matters.",
      measuresTaken: "Do you know the measures already taken in your plant?",
      ocrTitle: "OCR",
      ocrDesc1: "Paper documents are scanned and stored digitally.",
      ocrDesc2: "This cuts most of the printing for record keeping.",
      qalertTitle: "QAlert",
      qalertDesc1: "Alerts and messages move through a digital system.",
      qalertDesc2: "No more printed memos for every small update.",
      shiftHandoverTitle: "Shift Handover",
      shiftHandoverDesc1: "Shift reports are captured and shared digitally.",
      shiftHandoverDesc2: "Daily paper handover sheets are mostly removed.",
      shareIdeas: "Share Your Ideas",
      conserveQuestion: "How can your department conserve paper?",
      formTrouble: "Having trouble viewing the form?",
      openNewWindow: "Open in a new window",
      chipping: "Chipping...",
      pulping: "Pulping...",
      bleaching: "Bleaching...",
      drying: "Drying...",
      noFeedback: "No feedback submitted yet.",
      totalSubmissions: "Total submissions:",
      experienceAgain: "Experience Again",
      yearsToGrow: "years to grow.",
      readyToHarvest: "Ready to harvest.",
      cuttingBegins: "Cutting begins...",
      chainsawRoars: "The chainsaw roars to life.",
      treeFalls: "The tree falls...",
      yearsGone: "years, gone in seconds.",
      cutIntoLogs: "Cut into logs...",
      processedIntoPieces: "Processed into pieces.",
      loadingOntoTruck: "Loading onto truck...",
      transportedToFacility: "Transported to facility.",
      mixingWithWater: "Mixing with water.",
      treatingForWhiteness: "Treating for whiteness.",
      pressingIntoSheets: "Pressing into sheets.",
      complete: "Complete.",
      chippingWood: "Chipping Wood...",
      shreddingLogs: "Shredding logs.",
      creatingPulp: "Creating Pulp...",
      dryingPressing: "Drying & Pressing...",
      paperReady: "Paper Ready",
      sheetsLabel: "Sheets",
      waterLabel: "Water",
      co2Emitted: "CO₂ Emitted",
      climateImpact: "Your climate impact",
      sheetsSaved: "That's what you could save",
      waterPreserved: "Liters you could preserve",
      daysForPerson: "533 days for one person",
      sheetsProduced: "Sheets Produced",
      waterConsumed: "Water Consumed",
      refresh: "Refresh",
      cultivationHeading: "Cultivation",
      processingHeading: "Processing",
      harvestHeading: "The Harvest",
      yearsOfGrowth: "Years of growth",
      yearSingular: "year",
      yearPlural: "years",
      paperlessInitiative: "Paperless Initiative",
      yearsToGrow: "Years to grow",
      forOneTree: "for one mature tree",

      avgWaterConsumed: "Avg. water consumed",
      toMakeStack: "to make a single stack",

      lifeImpacted: "Life impacted",
      countless: "Countless",
      birdsInsectsShade: "birds, insects, shade",

      // Page 3 – planting dialogue
      plantingSeed: "I'm planting the seed now.",

      // Pause screen
      pauseGrow: "It took",
      pauseYears: "30 years to grow.",
      pauseGrowEnd: "to grow.",
      pauseCut: "It took",
      pauseSeconds: "30 seconds to cut.",
      pauseCutEnd: "to cut.",
      treeMatureTitle: "After 30 years… mature 🌳",
      treeMatureDesc: "Decades of growth. A home, a shelter, a life force.",

      growthExplanation:
        "It takes almost 30 years for a tree to grow fully. This bar is those years in front of you.",

      keepForest: "Keep the forest standing.",
      choosePaperless: "Go paperless. Save trees. Sustain life.",
      everyPageTree:
        "Every page started as a tree. Feel that cost and choose to keep it alive.",

      beginJourney: "Begin the journey",
      continue: "Continue →",

      lifeBegins: "🌱 Life begins. The seed germinates.",
      seedlingGrows: "🌿 The seedling grows. Each day brings new challenges.",
      saplingYears: "🌳 Years pass. Still just a sapling. Patience is everything.",
      takingShape: "🌲 Over a decade. Finally taking shape.",
      twoDecades: "🌳 Two decades of growth. Still not ready.",
      almostMature: "🌴 Almost mature. So close...",
      decadesWaiting: "🌳 Decades of waiting. Almost there.",

    },
    kannada: {
      welcomeBadge: "ಕಾಗದರಹಿತ ಅಭಿಯಾನಕ್ಕೆ ಸ್ವಾಗತ",
      mainTitle: "ನಾವು ಇಲ್ಲಿ ಏಕೆ ಇದ್ದೇವೆ?",
      mainSubtitle: "ಒಂದು ಕಾಗದದ ನಿಜವಾದ ಬೆಲೆಯನ್ನು ಅರಿಯಲು.",
      introText: "ಒಂದು ಕಾಗದ ತಯಾರಿಸಲು ಬೇಕಾಗುವ ಸಂಪನ್ಮೂಲಗಳು ಮತ್ತು ಪರಿಶ್ರಮದ ಬಗ್ಗೆ ನಿಮಗೆ ತಿಳಿದಿದೆಯೇ?",
      introDescription: "ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ, ನೀವು ಒಂದು ಮರವು ಹೇಗೆ ನಿಧಾನವಾಗಿ ಕಾಗದವಾಗುತ್ತದೆ ಮತ್ತು ಅದಕ್ಕೆ ಏನೆಲ್ಲಾ ಬೇಕಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡುತ್ತೀರಿ.",
      nameLabel: "ಈ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ:",
      namePlaceholder: "ನಿಮ್ಮ ಹೆಸರು",
      startButton: "ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ",
      privacyNote: "ನಿಮ್ಮ ಹೆಸರು ಕೇವಲ ಈ ಅನುಭವದಲ್ಲಿ ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ (ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ).",
      chooseLanguage: "Choose Language / ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ",
      english: "English",
      kannada: "ಕನ್ನಡ",
      empathyTitle: "ಸಹಾನುಭೂತಿ",
      empathyCaption: "ಕಾಡನ್ನು ಅನುಭವಿಸಿ",
      growthTitle: "ಬೆಳವಣಿಗೆ",
      growthCaption: "ಬೆಳವಣಿಗೆ",
      harvestTitle: "ಕಟಾವು",
      harvestCaption: "ಕಠಿಣ ನಿರ್ಧಾರ",
      processingTitle: "ಪ್ರಕ್ರಿಯೆ",
      processingCaption: "ಉದ್ಯಮ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ",
      impactTitle: "ಪರಿಣಾಮ",
      impactCaption: "ಪೇಪರ್‌ಲೆಸ್ ಆಯ್ಕೆ ಮಾಡಿ",
      sowButton: "🌱 ಬೀಜ ಬಿತ್ತಿ",
      waterButton: "💧 ನೀರು",
      fertilizeButton: " ಗೊಬ್ಬರ ಹಾಕಿ",
      harvestButton: "ಕಟಾವು",
      processButton: "ಪ್ರಕ್ರಿಯೆ",
      trueCost: "ನಿಜವಾದ ಬೆಲೆ",
      impactMessage: "ಕಾಗದ ಉದ್ಯಮವು ನಮ್ಮ ಕಾಡು, ನೀರು, ಗಾಳಿ ಮತ್ತು ಹವಾಮಾನಕ್ಕೆ ಹೇಗೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ ಎಂದು ನೀವು ಅರಿತಿದ್ದೀರಾ?ಮುದ್ರಿಸುವ ಮೊದಲು ಒಂದು ಕ್ಷಣ ಯೋಚಿಸಿ.. ",
      adminPanel: "ನಿರ್ವಾಹಕ ಪ್ಯಾನಲ್",
      feedbackTitle: "ಬಳಕೆದಾರರ ಪ್ರತಿಕ್ರಿಯೆ",
      exportButton: "ಪ್ರತಿಕ್ರಿಯೆ ರಫ್ತು ಮಾಡಿ",
      clearButton: "ಎಲ್ಲಾ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ",
      confirmClear: "ಎಲ್ಲಾ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ತೆರವುಗೊಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುತ್ತೀರಾ? ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
      feedbackPlaceholder: "ಈ ಅನುಭವದ ಬಗ್ಗೆ ನಿಮ್ಮ ಆಲೋಚನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ...",
      submitFeedback: "ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸಿ",
      thankYou: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!",
      close: "ಮುಚ್ಚಿ",
      plantPrompt: "ಬೀಜವನ್ನು ನೆಟ್ಟಿ 🌱",
      plantButton: "ಈ ಬೀಜವನ್ನು ನೆಟ್ಟಿ",
      planting: "ನೆಟ್ಟುತ್ತಿದೆ...",
      waterPrompt: "ನೀರು ನೀಡಿ 💧",
      waterInstruction: "ನೀರು ನೀಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
      waterButtonText: "ಜೀವ ನೀಡಿ",
      nourishing: "ಪೋಷಿಸುತ್ತಿದೆ...",
      fertilizePrompt: "ಪೋಷಕಾಂಗಗಳನ್ನು ಸೇರಿಸಿ ✨",
      fertilizeInstruction: "ಗೊಬ್ಬರ ಹಾಕಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
      fertilizeButtonText: "ಮೂಲಗಳಿಗೆ ಆಹಾರ ನೀಡಿ",
      feeding: "ಆಹಾರ ನೀಡುತ್ತಿದೆ...",
      harvestPrompt: "ಕಟಾವು ಸಿದ್ಧ 🌳",
      harvestInstruction: "ಮರವನ್ನು ಕೋರಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
      harvestButtonText: "ಈಗಲೇ ಕೋರಿ",
      harvesting: "ಕೋರಿಕೆ ಮಾಡುತ್ತಿದೆ...",
      processPrompt: "ಕಾಗದವಾಗಿ ಸಂಸ್ಕರಿಸಿ ",
      processInstruction: "ಸಂಸ್ಕರಣ ಪ್ರಾರಂಭಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
      processButtonText: "ಸಂಸ್ಕರಣ ಪ್ರಾರಂಭಿಸಿ",
      processing: "ಸಂಸ್ಕರಿಸುತ್ತಿದೆ...",
      realizeEffort: "ಒಂದೇ ಪುಟದ ಕಾಗದದ ಹಿಂದೆ ಇರುವ ಪ್ರಯತ್ನವನ್ನು ನೀವು ಅರಿತಿದ್ದೀರಾ?",
      yearsEffort: "ಬೆಳವಣಿಗೆಯ ವರ್ಷಗಳು, ನೀರು ಮತ್ತು ಶಕ್ತಿ — ಕ್ಷಣಗಳಲ್ಲಿ ಬಳಸಲಾಗುತ್ತದೆ.",
      consumptionStats: "ಈ ಸ್ಟ್ಯಾಕ್ 80,000 ಲೀ ನೀರು ಬಳಸಿದೆ ಮತ್ತು 45 ಕೆಜಿ CO₂ ಬಿಡುಗಡೆ ಮಾಡಿದೆ.",
      chooseDigital: "ಸಾಧ್ಯವಾದಾಗ ಡಿಜಿಟಲ್ ಆಯ್ಕೆ ಮಾಡಿ. ಕಾಗದವನ್ನು ಕೇವಲ ನಿಜವಾಗಿ ಮುಖ್ಯವಾದಾಗ ಮಾತ್ರ ಬಳಸಿ.",
      measuresTaken: "ನಿಮ್ಮ ಸ್ಥಾವರದಲ್ಲಿ ಈಗಾಗಲೇ ತೆಗೆದುಕೊಂಡಿರುವ ಕ್ರಮಗಳನ್ನು ನೀವು ತಿಳಿದಿದ್ದೀರಾ?",
      ocrTitle: "OCR(ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳು)",
      ocrDesc1: "ಕಾಗದ ದಾಖಲೆಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಮತ್ತು ಡಿಜಿಟಲ್ ಆಗಿ ಸಂಗ್ರಹಿಸಿ.",
      ocrDesc2: "ಇದು ದಾಖಲೆ ಇರಿಸುವಿಕೆಗಾಗಿ ಹೆಚ್ಚಿನ ಮುದ್ರಣವನ್ನು ಕಡಿತ ಮಾಡುತ್ತದೆ.",
      qalertTitle: "QAlert(ಡಿಜಿಟಲ್ ಎಚ್ಚರಿಕೆಗಳು)",
      qalertDesc1: "ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಸಂದೇಶಗಳು ಡಿಜಿಟಲ್ ಸಿಸ್ಟಮ್ ಮೂಲಕ ಸಾಗುತ್ತವೆ.",
      qalertDesc2: "ಪ್ರತಿಯೊಂದು ಸಣ್ಣ ನವೀಕರಣಕ್ಕೂ ಮುದ್ರಿತ ಮೆಮೊಗಳಿಲ್ಲ.",
      shiftHandoverTitle: "ShiftHandover (ಶಿಫ್ಟ್ ಹಸ್ತಾಂತರ)",
      shiftHandoverDesc1: "ಶಿಫ್ಟ್ ವರದಿಗಳನ್ನು ಡಿಜಿಟಲ್ ಆಗಿ ಸೆರೆಹಿಡಿಯಲಾಗುತ್ತದೆ ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
      shiftHandoverDesc2: "ದೈನಂದಿನ ಕಾಗದ ಹಸ್ತಾಂತರ ಶೀಟ್‌ಗಳನ್ನು ಹೆಚ್ಚಾಗಿ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",
      shareIdeas: "ನಿಮ್ಮ ಆಲೋಚನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ",
      conserveQuestion: "ನಿಮ್ಮ ಇಲಾಖೆ ಕಾಗದವನ್ನು ಹೇಗೆ ಸಂರಕ್ಷಿಸಬಹುದು?",
      formTrouble: "ಫಾರ್ಮ್ ನೋಡಲು ತೊಂದರೆಯಾಗುತ್ತಿದೆಯೇ?",
      openNewWindow: "ಹೊಸ ವಿಂಡೋದಲ್ಲಿ ತೆರೆಯಿರಿ",
      chipping: "ಚಿಪ್ಪಿಂಗ್...",
      pulping: "ಪಲ್ಪಿಂಗ್...",
      bleaching: "ಬ್ಲೀಚಿಂಗ್...",
      drying: "ಡ್ರೈಯಿಂಗ್...",
      noFeedback: "ಇನ್ನೂ ಯಾವುದೇ ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸಲಾಗಿಲ್ಲ.",
      totalSubmissions: "ಒಟ್ಟು ಸಲ್ಲಿಕೆಗಳು:",
      experienceAgain: "ಮತ್ತೆ ಅನುಭವಿಸಿ",
      yearsToGrow: "ವರ್ಷಗಳ ಕಾಲ ಬೆಳೆಯುತ್ತದೆ.",
      readyToHarvest: "ಕೋರಿಕೆಗೆ ಸಿದ್ಧ.",
      cuttingBegins: "ಕತ್ತರಿಸುವುದು ಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ...",
      chainsawRoars: "ಚೈನ್‌ಸಾ ಜೀವ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.",
      treeFalls: "ಮರ ಬೀಳುತ್ತಿದೆ...",
      yearsGone: "ವರ್ಷಗಳು, ಕ್ಷಣಗಳಲ್ಲಿ ಕಳೆದುಹೋಗುತ್ತವೆ.",
      cutIntoLogs: "ಲಾಗ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಿ...",
      processedIntoPieces: "ತುಂಡುಗಳಾಗಿ ಸಂಸ್ಕರಿಸಲಾಗಿದೆ.",
      loadingOntoTruck: "ಟ್ರಕ್‌ಗೆ ಲೋಡ್ ಮಾಡುತ್ತಿದೆ...",
      transportedToFacility: "ಸೌಲಭ್ಯಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.",
      mixingWithWater: "ನೀರಿನೊಂದಿಗೆ ಮಿಶ್ರಣ ಮಾಡುತ್ತಿದೆ.",
      treatingForWhiteness: "ಬಿಳಿಯತನಕ್ಕಾಗಿ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಿದೆ.",
      pressingIntoSheets: "ಹಾಳೆಗಳಾಗಿ ಒತ್ತುತ್ತಿದೆ.",
      complete: "ಪೂರ್ಣ.",
      chippingWood: "ಮರವನ್ನು ಚಿಪ್ ಮಾಡುತ್ತಿದೆ...",
      shreddingLogs: "ಲಾಗ್‌ಗಳನ್ನು ತುಂಡು ಮಾಡುತ್ತಿದೆ.",
      creatingPulp: "ಪಲ್ಪ್ ರಚಿಸುತ್ತಿದೆ...",
      dryingPressing: "ಒಣಗಿಸುವುದು ಮತ್ತು ಒತ್ತುವುದು...",
      paperReady: "ಕಾಗದ ಸಿದ್ಧ",
      sheetsLabel: "ಹಾಳೆಗಳು",
      waterLabel: "ನೀರು",
      co2Emitted: "CO₂ ಬಿಡುಗಡೆ",
      climateImpact: "ನಿಮ್ಮ ಹವಾಮಾನದ ಪರಿಣಾಮ",
      sheetsSaved: "ನೀವು ಉಳಿಸಬಹುದಾದುದು ಅದೇ",
      waterPreserved: "ನೀವು ಉಳಿಸಬಹುದಾದ ಲೀಟರ್‌ಗಳು",
      daysForPerson: "ಒಬ್ಬ ವ್ಯಕ್ತಿಗೆ 533 ದಿನಗಳು",
      sheetsProduced: "ಉತ್ಪಾದಿಸಿದ ಹಾಳೆಗಳು",
      waterConsumed: "ನೀರು ಬಳಸಲಾಗಿದೆ",
      refresh: "ಪುನಃ ಲೋಡ್ ಮಾಡಿ",
      cultivationHeading: "ಬೆಳೆಸುವಿಕೆ",
      processingHeading: "ಸಂಸ್ಕರಣೆ",
      harvestHeading: "ಕಟಾವು",
      paperlessInitiative: "ಕಾಗದರಹಿತ ಅಭಿಯಾನ",
      yearsToGrow: "ಬೆಳೆಯಲು ಬೇಕಾದ ವರ್ಷಗಳು",
      forOneTree: "ಒಂದು ಪೂರ್ಣ ವೃಕ್ಷಕ್ಕೆ",

      avgWaterConsumed: "ಸರಾಸರಿ ನೀರಿನ ಬಳಕೆ",
      toMakeStack: "ಒಂದು ಕಾಗದದ ಕಟ್ಟು ತಯಾರಿಸಲು",

      lifeImpacted: "ಪ್ರಭಾವಿತ ಜೀವಜಾಲ",
      countless: "ಅಸಂಖ್ಯಾತ",
      birdsInsectsShade: "ಹಕ್ಕಿಗಳು, ಕೀಟಗಳು, ನೆರಳು",

      // Page 3 – planting dialogue
      plantingSeed: "ನಾನು ಈಗ ಬೀಜವನ್ನು ನೆಡುತ್ತಿದ್ದೇನೆ.",

      // Pause screen
      pauseGrow: "ಬೆಳೆಯಲು ತೆಗೆದುಕೊಂಡ ಸಮಯ",
      pauseYears: "30 ವರ್ಷಗಳು",
      pauseGrowEnd: "ಬೆಳೆಯಲು.",
      pauseCut: "ಕತ್ತರಿಸಲು ತೆಗೆದುಕೊಂಡ ಸಮಯ",
      pauseSeconds: "30 ಸೆಕೆಂಡುಗಳು",
      pauseCutEnd: "ಕತ್ತರಿಸಲು.",
      treeMatureTitle: "30 ವರ್ಷಗಳ ನಂತರ… ಪೂರ್ಣ ಬೆಳೆದ ಮರ 🌳",
      treeMatureDesc: "ದಶಕಗಳ ಬೆಳವಣಿಗೆ. ಆಶ್ರಯ, ನೆಲೆ, ಜೀವದ ಮೂಲ.",
      yearsOfGrowth: "ಬೆಳವಣಿಗೆಯ ವರ್ಷಗಳು",
      yearSingular: "ವರ್ಷ",
      yearPlural: "ವರ್ಷಗಳು",

      growthExplanation:
        "ಒಂದು ಮರ ಸಂಪೂರ್ಣವಾಗಿ ಬೆಳೆಯಲು ಸುಮಾರು 30 ವರ್ಷ ಬೇಕಾಗುತ್ತದೆ. ಈ ಪಟ್ಟಿಯು ಆ ವರ್ಷಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.",

      keepForest: "ಕಾಡನ್ನು ನಿಲ್ಲಿಸಿ ಉಳಿಸಿ.",
      choosePaperless: "ಕಾಗದರಹಿತವಾಗಿರಿ. ಮರಗಳನ್ನು ಉಳಿಸಿ. ಜೀವನವನ್ನು ಉಳಿಸಿ.",
      everyPageTree:
        "ಪ್ರತಿಯೊಂದು ಪುಟವೂ ಒಂದು ಮರವಾಗಿತ್ತು. ಅದರ ಬೆಲೆಯನ್ನು ಅನುಭವಿಸಿ.",

      beginJourney: "ಪ್ರಯಾಣ ಆರಂಭಿಸಿ",
      continue: "ಮುಂದೆ →",

      lifeBegins: "🌱 ಜೀವನ ಆರಂಭವಾಗುತ್ತದೆ. ಬೀಜ ಮೊಳೆಯುತ್ತದೆ.",
      seedlingGrows: "🌿 ಮೊಗ್ಗು ಬೆಳೆಯುತ್ತದೆ. ಪ್ರತಿದಿನವೂ ಸವಾಲು.",
      saplingYears: "🌳 ವರ್ಷಗಳು ಕಳೆಯುತ್ತವೆ. ಇನ್ನೂ ಸಸಿಯಷ್ಟೇ.",
      takingShape: "🌲 ಒಂದು ದಶಕದ ನಂತರ ಆಕಾರ ಪಡೆಯುತ್ತದೆ.",
      twoDecades: "🌳 ಎರಡು ದಶಕಗಳ ಬೆಳವಣಿಗೆ. ಇನ್ನೂ ಸಿದ್ಧವಲ್ಲ.",
      almostMature: "🌴 ಬಹುತೇಕ ಬೆಳೆದಿದೆ. ಇನ್ನೂ ಸ್ವಲ್ಪ.",
      decadesWaiting: "🌳 ದಶಕಗಳ ನಿರೀಕ್ಷೆ. ಈಗ ಹತ್ತಿರ.",

    }
  }

  const t = (key) => translations[language][key] || key

  const loadAdminFeedback = () => {
    const feedback = JSON.parse(localStorage.getItem('paperlessFeedback') || '[]')
    setAdminFeedback(feedback.reverse()) // Show newest first
  }

  const exportFeedback = () => {
    const feedback = JSON.parse(localStorage.getItem('paperlessFeedback') || '[]')
    const dataStr = JSON.stringify(feedback, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `paperless-feedback-${new Date().toISOString().split('T')[0]}.json`
    link.click()
  }

  const clearFeedback = () => {
    if (window.confirm('Are you sure you want to clear all feedback? This cannot be undone.')) {
      localStorage.removeItem('paperlessFeedback')
      setAdminFeedback([])
    }
  }

  // Check for admin mode + stored username on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    if (urlParams.get('admin') === 'true') {
      setShowAdminPanel(true)
      loadAdminFeedback()
    }

    const storedName = localStorage.getItem('paperlessUserName')
    if (storedName) {
      setUserName(storedName)
    }
  }, [])

  const stageMeta = [
    { id: 1, title: t('empathyTitle'), caption: t('empathyCaption') },
    { id: 2, title: t('growthTitle'), caption: t('growthCaption') },
    { id: 3, title: t('harvestTitle'), caption: t('harvestCaption') },
    { id: 4, title: t('processingTitle'), caption: t('processingCaption') },
    { id: 5, title: t('impactTitle'), caption: t('impactCaption') }
  ]
  const stageProgress = ((stage - 1) / (stageMeta.length - 1)) * 100
  // Side columns are intentionally empty now – we removed OCR / Shifthandover / Qalert badges
  const sideCardsByStage = {}
  const getSideColumns = (stageVal) => {
    const cards = sideCardsByStage[stageVal] || []
    const mid = Math.ceil(cards.length / 2)
    return { left: cards.slice(0, mid), right: cards.slice(mid) }
  }
  const { left: stageLeftCards, right: stageRightCards } = getSideColumns(stage)

  // Year progress percentage for cultivation phase vertical bar (0–30 years)
  const yearsProgress = Math.min(timeElapsed / 30, 1) * 100

  const handleIntroStart = () => {
    const finalName = tempName.trim()
    if (finalName) {
      setUserName(finalName)
      localStorage.setItem('paperlessUserName', finalName)
    }
    setHasStarted(true)
  }


  // Auto-growth progression after initial actions
  useEffect(() => {
    if (stage === 2 && isGrowing) {
      const interval = setInterval(() => {
        setGrowthProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsGrowing(false)
            setCultivationState('tree')
            return 100
          }
          const newProgress = prev + 1.0

          // Update time elapsed (simulate years)
          if (newProgress <= 20) {
            setTimeElapsed(Math.floor(newProgress / 20 * 1)) // 0-1 year
          } else if (newProgress <= 40) {
            setTimeElapsed(Math.floor(1 + (newProgress - 20) / 20 * 4)) // 1-5 years
          } else if (newProgress <= 60) {
            setTimeElapsed(Math.floor(5 + (newProgress - 40) / 20 * 10)) // 5-15 years
          } else if (newProgress <= 80) {
            setTimeElapsed(Math.floor(15 + (newProgress - 60) / 20 * 10)) // 15-25 years
          } else {
            setTimeElapsed(Math.floor(25 + (newProgress - 80) / 20 * 5)) // 25-30 years
          }

          // Update growth state based on progress
          if (newProgress > 15 && cultivationState === 'sprout') {
            setCultivationState('seedling')
          } else if (newProgress > 30 && cultivationState === 'seedling') {
            setCultivationState('sapling')
          } else if (newProgress > 50 && cultivationState === 'sapling') {
            setCultivationState('young')
          }

          return newProgress
        })
      }, 100) // Update every 100ms for smooth animation

      return () => clearInterval(interval)
    }
  }, [stage, isGrowing, cultivationState])

  const handleSow = () => {
    setIsSowing(true)
    setShowSeedsFalling(true)
    setTimeout(() => {
      setCultivationState('seed')
      setIsSowing(false)
      setShowSeedsFalling(false)
    }, 2000)
  }

  const handleWater = () => {
    setShowDroplets(true)
    setTimeout(() => {
      setCultivationState('sprout')
      setShowDroplets(false)
      // Growth starts only after fertilizing
    }, 2000)
  }

  const handleFertilize = () => {
    setShowSparkles(true)
    setTimeout(() => {
      setShowSparkles(false)
      if (!isGrowing) {
        setIsGrowing(true)
        setGrowthProgress(0)
        setTimeElapsed(0)
        setGrowthPulse(true)
        setTimeout(() => setGrowthPulse(false), 1000)
      }
    }, 2000)
  }

  const handleHarvest = () => {
    setIsHarvesting(true)
    setHarvestStep('cutting')

    // Step 1: Cutting (4 seconds - give time to read)
    setTimeout(() => {
      setHarvestStep('falling')
    }, 4000)

    // Step 2: Falling (3 seconds)
    setTimeout(() => {
      setHarvestStep('logs')
      setShowPauseMoment(true)
    }, 7000)


    // Auto hide pause after 4 seconds
    setTimeout(() => {
      setShowPauseMoment(false)
    }, 11000)

    // Step 3: Logs appear (3 seconds - give time to read)
    setTimeout(() => {
      setHarvestStep('loading')
    }, 10000)

    // Step 4: Loading truck (3 seconds)
    setTimeout(() => {
      setHarvestStep('ready')
      setIsHarvesting(false)
      setStage(4)
    }, 13000)
  }

  // Stage 4: Processing steps
  useEffect(() => {
    if (stage === 4) {
      setShowPaperStack(false)
      setProcessingStep('chipping')
      setProgress(0)

      // Step 1: Chipping (2 seconds)
      setTimeout(() => {
        setProcessingStep('pulping')
        setProgress(25)
      }, 2000)

      // Step 2: Pulping (2.5 seconds)
      setTimeout(() => {
        setProcessingStep('bleaching')
        setProgress(50)
      }, 4500)

      // Step 3: Bleaching (2 seconds)
      setTimeout(() => {
        setProcessingStep('drying')
        setProgress(75)
      }, 6500)

      // Step 4: Drying (2 seconds)
      setTimeout(() => {
        setProcessingStep('finished')
        setProgress(100)
        setShowPaperStack(true)
        setTimeout(() => setStage(5), 2000)
      }, 8500)
    }
  }, [stage])

  // Initial full-screen intro that runs before the main experience
  if (!hasStarted) {
    return (
      <div className="min-h-screen w-full overflow-hidden relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-6">
        {/* Animated background particles */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`bg-particle-${i}`}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 20, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Gradient orbs */}
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full max-w-4xl z-10"
        >
          {/* Main card with glassmorphism */}
          <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
            {/* Animated gradient border */}
            <motion.div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: 'linear-gradient(45deg, rgba(34, 197, 94, 0.3), rgba(14, 165, 233, 0.3), rgba(34, 197, 94, 0.3))',
                backgroundSize: '200% 200%'
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-[1px] bg-gradient-to-br from-slate-900/95 to-slate-800/95 rounded-3xl" />

            <div className="relative p-8 md:p-12 space-y-8">
              {/* Language Selection - Top Right */}
              <div className="flex justify-end">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                >
                  <span className="text-sm font-medium text-white/80">{t('chooseLanguage')}</span>
                  <div className="flex gap-2">
                    <motion.button
                      onClick={() => setLanguage('english')}
                      className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${language === 'english'
                        ? 'bg-white text-slate-900 shadow-lg'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {t('english')}
                    </motion.button>
                    <motion.button
                      onClick={() => setLanguage('kannada')}
                      className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${language === 'kannada'
                        ? 'bg-white text-slate-900 shadow-lg'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {t('kannada')}
                    </motion.button>
                  </div>
                </motion.div>
              </div>

              {/* Main Content */}
              <div className="space-y-6 text-center">
                {/* Animated badge */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-400/30 backdrop-blur-sm"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4 text-green-400" />
                  </motion.div>
                  <span className="text-sm font-semibold text-white">{t('welcomeBadge')}</span>
                </motion.div>

                {/* Main Title */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="space-y-4"
                >
                  <h1 className="text-4xl md:text-6xl font-black leading-tight">
                    <span className="block text-white mb-2">{t('mainTitle')}</span>
                    <motion.span
                      className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-green-400"
                      animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                      }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                      style={{ backgroundSize: '200% 200%' }}
                    >
                      {t('mainSubtitle')}
                    </motion.span>
                  </h1>
                </motion.div>

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-3 max-w-2xl mx-auto"
                >
                  <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed">
                    {t('introText')}
                  </p>
                  <p className="text-base md:text-lg text-white/70 font-medium italic">
                    {t('introDescription')}
                  </p>
                </motion.div>

                {/* Name Input Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="space-y-4 pt-4"
                >
                  <label className="block text-sm font-semibold text-white/80">
                    {t('nameLabel')}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center max-w-xl mx-auto">
                    <motion.input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      placeholder={t('namePlaceholder')}
                      className="flex-1 rounded-xl px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-green-400/50 transition-all"
                      whileFocus={{ scale: 1.02 }}
                    />
                    <motion.button
                      onClick={handleIntroStart}
                      className="relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-base shadow-2xl shadow-green-500/30 overflow-hidden group"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-400"
                        animate={{
                          x: ['-100%', '200%']
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />
                      <span className="relative z-10">{t('startButton')}</span>
                    </motion.button>
                  </div>
                  <p className="text-xs text-white/50">
                    {t('privacyNote')}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full overflow-hidden relative">
      {/* Animated Background */}
      <motion.div
        className="fixed inset-0 -z-10"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(34, 197, 94, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 30% 60%, rgba(22, 163, 74, 0.12) 0%, transparent 50%), radial-gradient(circle at 70% 40%, rgba(59, 130, 246, 0.12) 0%, transparent 50%)',
            'radial-gradient(circle at 25% 45%, rgba(34, 197, 94, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 55%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)'
          ]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      {/* Floating orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="fixed rounded-full blur-3xl opacity-30"
          style={{
            width: 200 + i * 50,
            height: 200 + i * 50,
            background: i % 2 === 0 ? 'rgba(34, 197, 94, 0.3)' : 'rgba(14, 165, 233, 0.3)',
            left: `${10 + i * 20}%`,
            top: `${20 + (i % 2) * 40}%`
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}
      {/* Admin Panel */}
      {showAdminPanel && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            <div className="bg-[#003B6A] text-white p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold">{t('adminPanel')} - {t('feedbackTitle')}</h2>
              <div className="flex gap-2">
                <button
                  onClick={loadAdminFeedback}
                  className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold"
                >
                  {t('refresh')}
                </button>
                <button
                  onClick={exportFeedback}
                  className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold"
                >
                  {t('exportButton')}
                </button>
                <button
                  onClick={clearFeedback}
                  className="px-4 py-2 bg-red-500/80 hover:bg-red-500 rounded-lg text-sm font-semibold"
                >
                  {t('clearButton')}
                </button>
                <button
                  onClick={() => setShowAdminPanel(false)}
                  className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold"
                >
                  {t('close')}
                </button>


              </div>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              {adminFeedback.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p className="text-lg">{t('noFeedback')}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    {t('totalSubmissions')} <span className="font-bold">{adminFeedback.length}</span>
                  </p>
                  {adminFeedback.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50 rounded-xl p-4 border border-gray-200"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-[#003B6A]">{item.department}</p>
                          <p className="text-xs text-gray-500">
                            {item.date} at {item.time}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700 mt-2 whitespace-pre-wrap">{item.thoughts}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Dark Background with animated particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />

      {/* Animated background particles */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={`bg-particle-${i}`}
          className="absolute w-1 h-1 rounded-full bg-white/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Glassmorphism Card Container */}
      <div className="min-h-screen flex items-center justify-center p-1 sm:p-2 md:p-4 lg:p-8">
        <motion.div
          className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-xl md:rounded-3xl shadow-2xl p-2 sm:p-4 md:p-8 lg:p-12 relative overflow-hidden border border-white/20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Animated gradient border */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: 'linear-gradient(45deg, rgba(34, 197, 94, 0.3), rgba(14, 165, 233, 0.3), rgba(34, 197, 94, 0.3))',
              backgroundSize: '200% 200%'
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute inset-[1px] bg-gradient-to-br from-slate-900/95 to-slate-800/95 rounded-3xl" />

          {/* Soft gradient blooms behind the glass card */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -right-24 -top-24 w-80 h-80 bg-gradient-to-br from-green-500/10 via-blue-500/5 to-green-500/10 blur-3xl rounded-full" />
            <div className="absolute -left-20 bottom-10 w-72 h-72 bg-gradient-to-tr from-blue-500/10 via-green-500/5 to-blue-500/10 blur-3xl rounded-full" />
          </div>

          {/* Brand strip */}
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-1 mb-1.5 md:mb-3">
            <div className="inline-flex items-center gap-1.5 md:gap-2 bg-white/10 text-white px-2 py-1 md:px-3 md:py-1.5 rounded-full border border-white/20 shadow-sm backdrop-blur-sm">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-2.5 h-2.5 md:w-4 md:h-4 text-green-400" />
              </motion.div>
              <span className="text-sm font-extrabold tracking-wide">
                {t('paperlessInitiative')}
              </span>
            </div>
          </div>

          {/* Stage timeline - Compact */}
          <div className="relative mb-2 md:mb-4">
            <div className="flex items-center justify-between text-[9px] md:text-xs font-semibold text-white/60 mb-0.5 md:mb-1">
              <span>Start</span>
              <span>Finish</span>
            </div>
            <div className="relative h-0.5 md:h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-400 via-blue-400 to-green-400"
                initial={{ width: 0 }}
                animate={{ width: `${stageProgress}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
            <div className="mt-1 md:mt-2 grid grid-cols-5 gap-0.5 md:gap-2">
              {stageMeta.map((item) => {
                const active = stage === item.id
                const done = stage > item.id
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: item.id * 0.1 }}
                    className={`text-center px-1 py-1 md:px-2 md:py-2 rounded-md md:rounded-xl border transition-all ${active
                      ? 'bg-gradient-to-br from-green-500/20 to-blue-500/20 text-white border-green-400/40 shadow-md shadow-green-500/20 scale-[1.02] font-semibold'
                      : done
                        ? 'bg-white/10 text-white/80 border-white/20 font-semibold shadow-sm'
                        : 'bg-white/5 text-white/50 border-white/10'
                      }`}
                  >
                    <p className="text-[8px] md:text-[11px] uppercase tracking-wide font-bold leading-tight">{item.title}</p>
                    <p className="text-[7px] md:text-[10px] mt-0.5 opacity-90 leading-tight hidden sm:block">{item.caption}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
          <AnimatePresence>
            {showPauseMoment && (
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3 }}
                  className="text-center px-6"
                >
                  <p className="text-white text-xl md:text-3xl font-bold">
                    {t('pauseGrow')}<span className="text-green-400">{t('pauseYears')}</span>
                  </p>

                  <p className="text-white text-xl md:text-3xl font-bold mt-2">
                    {t('pauseCut')} <span className="text-red-400">{t('pauseSeconds')}</span>
                  </p>

                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>


          <AnimatePresence mode="wait">
            {/* Stage 1: Intro */}
            {stage === 1 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                transition={{
                  duration: 0.7,
                  ease: [0.25, 0.1, 0.25, 1],
                  opacity: { duration: 0.5 }
                }}
                className="text-center space-y-6 md:space-y-12"
              >
                <motion.h1
                  className="text-2xl md:text-4xl font-black text-white leading-tight px-2"
                  initial={{ opacity: 0, y: -30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.2,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                >
                  <p className="text-base md:text-lg font-semibold text-white/90">
                    {t('keepForest')}
                  </p>

                  <motion.span
                    className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-green-400"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    style={{ backgroundSize: '200% 200%' }}
                  >
                    {t('choosePaperless')}
                  </motion.span>

                </motion.h1>
                <motion.p
                  className="text-sm md:text-base text-white/80 font-light max-w-2xl mx-auto px-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.4,
                    duration: 0.7,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                >
                  <p className="text-sm text-white/70 mt-2">
                    {t('everyPageTree')}
                  </p>

                </motion.p>

                {/* Impact highlights */}
                <div className="grid gap-2 md:gap-4 md:grid-cols-3">
                  {/* Years to grow */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: 0.55,
                      type: "spring",
                      stiffness: 120,
                      damping: 12
                    }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-2xl p-2 md:p-4 shadow-lg border border-white/20"
                  >
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-green-400 mb-1">
                      {t('yearsToGrow')}
                    </p>
                    <p className="text-xl md:text-3xl font-bold text-green-300">
                      ≈ <AnimatedCounter value={30} duration={2} />+
                    </p>
                    <p className="text-[10px] md:text-xs text-white/60 mt-0.5 md:mt-1">
                      {t('forOneTree')}
                    </p>
                  </motion.div>

                  {/* Water consumed */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: 0.65,
                      type: "spring",
                      stiffness: 120,
                      damping: 12
                    }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-2xl p-2 md:p-4 shadow-lg border border-white/20"
                  >
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-blue-400 mb-1">
                      {t('avgWaterConsumed')}
                    </p>
                    <p className="text-xl md:text-3xl font-bold text-blue-300">
                      ≈ <AnimatedCounter value={80000} duration={2} /> L
                    </p>
                    <p className="text-[10px] md:text-xs text-white/60 mt-0.5 md:mt-1">
                      {t('toMakeStack')}
                    </p>
                  </motion.div>

                  {/* Life impacted */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: 0.75,
                      type: "spring",
                      stiffness: 120,
                      damping: 12
                    }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-2xl p-2 md:p-4 shadow-lg border border-white/20"
                  >
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-orange-400 mb-1">
                      {t('lifeImpacted')}
                    </p>
                    <p className="text-xl md:text-3xl font-bold text-orange-300">
                      {t('countless')}
                    </p>
                    <p className="text-[10px] md:text-xs text-white/60 mt-0.5 md:mt-1">
                      {t('birdsInsectsShade')}
                    </p>
                  </motion.div>
                </div>


                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.6,
                    duration: 0.6,
                    type: "spring",
                    stiffness: 150,
                    damping: 15
                  }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <FingerHint />
                    <motion.button
                      onClick={() => setStage(2)}
                      className="relative px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-[#003B6A] via-[#BBBEC0] to-[#EC1B24] text-white rounded-xl md:rounded-2xl text-base md:text-lg font-semibold shadow-2xl shadow-red-500/30 overflow-hidden"
                      whileHover={{ scale: 1.08, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Animated background shimmer */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{
                          x: ['-100%', '200%']
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />
                      {/* Glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#003B6A] via-[#BBBEC0] to-[#EC1B24] blur-xl opacity-50"
                        animate={{
                          scale: [1, 1.1, 1],
                          opacity: [0.5, 0.7, 0.5]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      <span className="relative z-10">{t('beginJourney')}</span>
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Stage 2: Cultivation */}
            {stage === 2 && (
              <motion.div
                key="cultivation"
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                transition={{
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  opacity: { duration: 0.4 }
                }}
                className="text-center space-y-1 md:space-y-4"
              >
                <h2 className="text-lg md:text-3xl font-bold text-white">
                  {t('cultivationHeading')}
                </h2>


                {/* Mobile: Show side cards at top (now empty but keeps spacing) */}
                <div className="lg:hidden mb-1"><SideColumn cards={stageLeftCards} align="left" /></div>

                <div className="grid grid-cols-2 lg:grid-cols-[180px_1fr_180px] items-center gap-1 md:gap-4 min-h-[200px] md:min-h-[350px] relative">
                  <div className="hidden lg:block"><SideColumn cards={stageLeftCards} align="left" /></div>
                  <div className="flex flex-col items-center justify-center relative">
                    <div className="flex justify-center items-center relative mb-2 md:mb-6">
                      {/* Realistic Sowing Animation with Hand and Seed Packet */}
                      <AnimatePresence>
                        {showSeedsFalling && (
                          <>
                            {/* Hand holding seed packet */}
                            <motion.div
                              className="absolute -top-20 -right-10 z-20"
                              initial={{ opacity: 0, x: 50, y: -50, rotate: -20 }}
                              animate={{
                                opacity: 1,
                                x: 0,
                                y: 0,
                                rotate: [0, -5, 5, -3, 3, 0]
                              }}
                              exit={{ opacity: 0, x: 50, y: -50 }}
                              transition={{
                                rotate: { duration: 0.5, repeat: 2 },
                                x: { duration: 0.6, type: "spring", stiffness: 200 },
                                y: { duration: 0.6, type: "spring", stiffness: 200 }
                              }}
                            >
                              {/* Seed Packet SVG */}
                              <svg width="80" height="100" viewBox="0 0 80 100" className="drop-shadow-2xl">
                                {/* Packet body */}
                                <rect x="10" y="20" width="60" height="70" fill="#fef3c7" rx="4" />
                                <rect x="15" y="25" width="50" height="60" fill="#fde68a" />
                                {/* Seed icon */}
                                <ellipse cx="40" cy="50" rx="8" ry="12" fill="#15803d" />
                                <ellipse cx="40" cy="50" rx="6" ry="10" fill="#16a34a" />
                                {/* Text */}
                                <text x="40" y="75" fontSize="10" fill="#15803d" fontWeight="bold" textAnchor="middle">SEEDS</text>
                                {/* Hand */}
                                <path d="M 40 20 L 45 10 L 50 15 L 48 20 L 45 18 L 40 20 Z" fill="#fbbf24" />
                                <ellipse cx="45" cy="12" rx="3" ry="4" fill="#f59e0b" />
                              </svg>
                            </motion.div>

                            {/* Realistic seeds falling with physics */}
                            {[...Array(12)].map((_, i) => {
                              const angle = (i - 6) * 8
                              const initialX = Math.sin(angle * Math.PI / 180) * 40
                              const initialY = -30
                              return (
                                <motion.div
                                  key={i}
                                  className="absolute z-10"
                                  initial={{
                                    x: initialX,
                                    y: initialY,
                                    opacity: 0,
                                    scale: 0.5,
                                    rotate: 0
                                  }}
                                  animate={{
                                    y: 200 + Math.random() * 20,
                                    x: initialX + (Math.random() - 0.5) * 30,
                                    opacity: [0, 1, 1, 0.9, 0],
                                    scale: [0.5, 0.8, 1, 0.9, 0.6],
                                    rotate: [0, 180 + Math.random() * 180, 360 + Math.random() * 180, 540]
                                  }}
                                  transition={{
                                    duration: 1.5 + Math.random() * 0.5,
                                    delay: i * 0.08,
                                    ease: [0.55, 0.055, 0.675, 0.19], // Realistic gravity
                                    opacity: { times: [0, 0.1, 0.4, 0.7, 1] }
                                  }}
                                >
                                  {/* Seed with shadow */}
                                  <div className="relative">
                                    <div className="absolute inset-0 blur-sm bg-amber-900/40" />
                                    <svg width="12" height="16" viewBox="0 0 12 16">
                                      <ellipse cx="6" cy="8" rx="4" ry="6" fill="#D4A574" />
                                      <ellipse cx="6" cy="8" rx="3" ry="5" fill="#C19A6B" />
                                      <path d="M4 6 Q6 5, 8 6" stroke="#8B6F47" strokeWidth="0.5" fill="none" />
                                    </svg>
                                  </div>
                                </motion.div>
                              )
                            })}

                            {/* Impact particles when seeds hit ground */}
                            {[...Array(8)].map((_, i) => (
                              <motion.div
                                key={`impact-${i}`}
                                className="absolute"
                                style={{
                                  left: '50%',
                                  top: '70%'
                                }}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                  x: (Math.random() - 0.5) * 60,
                                  y: (Math.random() - 0.5) * 20,
                                  scale: [0, 1.5, 0],
                                  opacity: [0, 0.8, 0]
                                }}
                                transition={{
                                  duration: 0.6,
                                  delay: 1.2 + i * 0.1,
                                  ease: "easeOut"
                                }}
                              >
                                <div className="w-3 h-3 rounded-full bg-amber-700/60 blur-sm" />
                              </motion.div>
                            ))}
                          </>
                        )}
                      </AnimatePresence>

                      {/* Realistic Watering Animation with Watering Can */}
                      <AnimatePresence>
                        {showDroplets && (
                          <>
                            {/* Watering Can */}
                            <motion.div
                              className="absolute -top-24 -left-8 z-20"
                              initial={{ opacity: 0, x: -50, y: -50, rotate: -30 }}
                              animate={{
                                opacity: 1,
                                x: 0,
                                y: 0,
                                rotate: [0, -15, -20, -15, 0]
                              }}
                              exit={{ opacity: 0, x: -50, y: -50 }}
                              transition={{
                                rotate: { duration: 2, repeat: 1 },
                                x: { duration: 0.6, type: "spring", stiffness: 200 },
                                y: { duration: 0.6, type: "spring", stiffness: 200 }
                              }}
                            >
                              <svg width="100" height="120" viewBox="0 0 100 120" className="drop-shadow-2xl">
                                {/* Can body */}
                                <rect x="20" y="30" width="50" height="60" fill="#3b82f6" rx="3" />
                                <rect x="25" y="35" width="40" height="50" fill="#60a5fa" />
                                {/* Spout */}
                                <path d="M 70 50 Q 80 45, 85 40 L 90 35 L 88 30 L 75 40 Z" fill="#2563eb" />
                                {/* Handle */}
                                <path d="M 20 40 Q 10 35, 5 30 Q 10 25, 20 30" stroke="#1e40af" strokeWidth="4" fill="none" strokeLinecap="round" />
                                {/* Water stream indicator */}
                                <motion.path
                                  d="M 85 35 Q 90 50, 85 65"
                                  stroke="#0ea5e9"
                                  strokeWidth="3"
                                  fill="none"
                                  strokeDasharray="5,5"
                                  animate={{
                                    pathLength: [0, 1, 0],
                                    opacity: [0.6, 1, 0.6]
                                  }}
                                  transition={{
                                    duration: 0.5,
                                    repeat: Infinity
                                  }}
                                />
                              </svg>
                            </motion.div>

                            {/* Realistic water stream with physics */}
                            {[...Array(30)].map((_, i) => {
                              const streamWidth = 20
                              const baseX = 85
                              const baseY = 35
                              const spread = (i - 15) * 1.5
                              return (
                                <motion.div
                                  key={i}
                                  className="absolute z-10"
                                  initial={{
                                    x: baseX + spread,
                                    y: baseY,
                                    opacity: 0,
                                    scale: 0.3
                                  }}
                                  animate={{
                                    y: 250 + (Math.random() * 30),
                                    x: baseX + spread + (Math.random() - 0.5) * 15,
                                    opacity: [0, 1, 1, 0.8, 0],
                                    scale: [0.3, 0.9, 1.1, 1, 0.7]
                                  }}
                                  transition={{
                                    duration: 1.2 + Math.random() * 0.3,
                                    delay: i * 0.03,
                                    ease: [0.55, 0.055, 0.675, 0.19],
                                    opacity: { times: [0, 0.05, 0.3, 0.7, 1] }
                                  }}
                                >
                                  {/* Water droplet with realistic shape */}
                                  <div className="relative">
                                    <motion.div
                                      className="absolute inset-0 blur-sm bg-blue-400/60"
                                      animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.6, 0.8, 0.6]
                                      }}
                                      transition={{
                                        duration: 0.3,
                                        repeat: Infinity
                                      }}
                                    />
                                    <Droplet className="w-6 h-8 text-[#0ea5e9]" fill="#0ea5e9" style={{ filter: 'drop-shadow(0 0 6px rgba(14, 165, 233, 0.8))' }} />
                                  </div>
                                </motion.div>
                              )
                            })}
                            {/* Enhanced splash effects with ripples */}
                            {[...Array(10)].map((_, i) => (
                              <motion.div
                                key={`splash-${i}`}
                                className="absolute"
                                initial={{
                                  y: 200,
                                  x: (i - 5) * 20,
                                  opacity: 0,
                                  scale: 0
                                }}
                                animate={{
                                  y: 200 + (Math.random() * 20 - 10),
                                  x: (i - 5) * 20 + (Math.random() * 15 - 7.5),
                                  opacity: [0, 0.9, 0.6, 0],
                                  scale: [0, 2, 3, 0]
                                }}
                                transition={{
                                  duration: 1,
                                  delay: 1.2 + (i * 0.08),
                                  ease: "easeOut"
                                }}
                              >
                                <div className="w-10 h-10 rounded-full bg-[#0ea5e9]/40 blur-md" />
                              </motion.div>
                            ))}
                            {/* Ripple waves */}
                            {[...Array(3)].map((_, i) => (
                              <motion.div
                                key={`ripple-${i}`}
                                className="absolute rounded-full border-2 border-blue-400/30"
                                style={{
                                  left: '50%',
                                  top: '70%',
                                  width: 0,
                                  height: 0
                                }}
                                animate={{
                                  width: [0, 100, 150],
                                  height: [0, 100, 150],
                                  opacity: [0.6, 0.3, 0],
                                  x: -50,
                                  y: -50
                                }}
                                transition={{
                                  duration: 1.5,
                                  delay: 1.5 + (i * 0.3),
                                  repeat: 1,
                                  ease: "easeOut"
                                }}
                              />
                            ))}
                          </>
                        )}
                      </AnimatePresence>

                      {/* Realistic Fertilizing Animation with Spreader */}
                      <AnimatePresence>
                        {showSparkles && (
                          <>
                            {/* Fertilizer Spreader */}
                            <motion.div
                              className="absolute -top-20 left-1/2 -translate-x-1/2 z-20"
                              initial={{ opacity: 0, y: -50, x: '-50%' }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                x: ['-50%', '-45%', '-55%', '-50%']
                              }}
                              exit={{ opacity: 0, y: -50 }}
                              transition={{
                                x: { duration: 1, repeat: 1, ease: "easeInOut" },
                                y: { duration: 0.6, type: "spring", stiffness: 200 }
                              }}
                            >
                              <svg width="120" height="80" viewBox="0 0 120 80" className="drop-shadow-2xl">
                                {/* Spreader body */}
                                <rect x="20" y="30" width="80" height="40" fill="#fbbf24" rx="4" />
                                <rect x="25" y="35" width="70" height="30" fill="#f59e0b" />
                                {/* Holes for fertilizer */}
                                {[...Array(6)].map((_, i) => (
                                  <circle key={i} cx={35 + i * 10} cy="50" r="2" fill="#92400e" />
                                ))}
                                {/* Handle */}
                                <rect x="15" y="45" width="8" height="20" fill="#78350f" rx="2" />
                                {/* Fertilizer particles coming out */}
                                {[...Array(3)].map((_, i) => (
                                  <motion.circle
                                    key={i}
                                    cx={35 + i * 15}
                                    cy="30"
                                    r="3"
                                    fill="#16a34a"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{
                                      opacity: [0, 1, 0],
                                      scale: [0, 1, 0],
                                      y: [0, -10]
                                    }}
                                    transition={{
                                      duration: 0.5,
                                      delay: i * 0.1,
                                      repeat: Infinity
                                    }}
                                  />
                                ))}
                              </svg>
                            </motion.div>

                            {/* Realistic fertilizer particles spreading */}
                            {[...Array(40)].map((_, i) => {
                              const angle = (i * 9) * Math.PI / 180
                              const radius = 30 + (i % 4) * 15
                              const speed = 1.5 + (i % 3) * 0.5
                              return (
                                <motion.div
                                  key={i}
                                  className="absolute z-10"
                                  style={{
                                    left: '50%',
                                    top: '30%'
                                  }}
                                  initial={{
                                    scale: 0,
                                    opacity: 0,
                                    x: 0,
                                    y: 0,
                                    rotate: 0
                                  }}
                                  animate={{
                                    scale: [0, 1.5, 1.2, 0.8, 0],
                                    opacity: [0, 1, 1, 0.9, 0],
                                    x: Math.cos(angle) * radius * speed,
                                    y: Math.sin(angle) * radius * speed + 50,
                                    rotate: [0, 180, 360, 540]
                                  }}
                                  transition={{
                                    duration: 2 + (i % 2) * 0.5,
                                    delay: i * 0.03,
                                    ease: [0.25, 0.46, 0.45, 0.94],
                                    scale: { times: [0, 0.2, 0.4, 0.7, 1] },
                                    opacity: { times: [0, 0.1, 0.5, 0.8, 1] }
                                  }}
                                >
                                  {/* Fertilizer granule */}
                                  <div className="relative">
                                    <motion.div
                                      className="absolute inset-0 blur-sm bg-green-400/60"
                                      animate={{
                                        scale: [1, 1.3, 1],
                                        opacity: [0.7, 1, 0.7]
                                      }}
                                      transition={{
                                        duration: 0.4,
                                        repeat: Infinity
                                      }}
                                    />
                                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-green-500 to-green-600 shadow-lg" style={{ filter: 'drop-shadow(0 0 4px rgba(34, 197, 94, 0.8))' }} />
                                  </div>
                                </motion.div>
                              )
                            })}
                            {/* Growth burst effect when fertilizer hits */}
                            {[...Array(3)].map((_, i) => (
                              <motion.div
                                key={`growth-burst-${i}`}
                                className="absolute rounded-full"
                                style={{
                                  left: '50%',
                                  top: '50%',
                                  width: 0,
                                  height: 0,
                                  background: `radial-gradient(circle, rgba(34, 197, 94, ${0.5 - i * 0.15}) 0%, transparent 70%)`
                                }}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                  scale: [0, 2.5 + i * 0.5, 0],
                                  opacity: [0, 0.8 - i * 0.2, 0],
                                  x: -50 - i * 25,
                                  y: -50 - i * 25
                                }}
                                transition={{
                                  duration: 1.5,
                                  delay: 0.5 + i * 0.3,
                                  ease: "easeOut"
                                }}
                              />
                            ))}
                          </>
                        )}
                      </AnimatePresence>

                      {/* Animated Background Glow */}
                      <motion.div
                        className="absolute inset-0 -z-10"
                        animate={{
                          background: [
                            'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.15) 0%, transparent 70%)',
                            'radial-gradient(circle at 50% 50%, rgba(22, 163, 74, 0.2) 0%, transparent 70%)',
                            'radial-gradient(circle at 50% 50%, rgba(21, 128, 61, 0.15) 0%, transparent 70%)',
                            'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.15) 0%, transparent 70%)'
                          ]
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />

                      {/* Floating Particles Background */}
                      {[...Array(15)].map((_, i) => (
                        <motion.div
                          key={`particle-${i}`}
                          className="absolute w-1 h-1 rounded-full"
                          style={{
                            left: `${20 + (i * 5)}%`,
                            top: `${30 + (i % 3) * 20}%`,
                            background: `rgba(34, 197, 94, ${0.3 + (i % 3) * 0.2})`
                          }}
                          animate={{
                            y: [0, -30, 0],
                            x: [0, (Math.sin(i) * 20), 0],
                            opacity: [0.2, 0.6, 0.2],
                            scale: [0.5, 1.2, 0.5]
                          }}
                          transition={{
                            duration: 3 + (i % 3),
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                          }}
                        />
                      ))}

                      {/* Plant SVG with enhanced animations and glow */}
                      <motion.div
                        className="w-32 h-32 sm:w-40 sm:h-40 md:w-64 md:h-64 relative"
                        initial={{ scale: 0.5, opacity: 0, rotate: -10, y: 20 }}
                        animate={{
                          scale: isSowing ? [1, 1.08, 1] : growthPulse ? [1, 1.15, 1] : Math.max(0.3, yearsProgress / 100),
                          opacity: 1,
                          rotate: 0,
                          y: cultivationState === 'tree' ? [0, -8, 0] : 0,
                          x: isSowing ? [0, 5, -5, 0] : 0
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 150,
                          damping: 12,
                          scale: {
                            duration: isSowing ? 1 : growthPulse ? 0.8 : 0.8,
                            repeat: isSowing ? 2 : growthPulse ? 1 : 0,
                            ease: [0.34, 1.56, 0.64, 1]
                          },
                          x: isSowing ? {
                            duration: 1,
                            repeat: 2,
                            ease: [0.34, 1.56, 0.64, 1]
                          } : undefined,
                          y: cultivationState === 'tree' ? {
                            duration: 3.5,
                            repeat: Infinity,
                            ease: [0.4, 0, 0.6, 1]
                          } : undefined
                        }}
                      >
                        {/* Glow Effect */}
                        <motion.div
                          className="absolute inset-0 -z-10 blur-2xl"
                          animate={{
                            background: [
                              'radial-gradient(circle, rgba(34, 197, 94, 0.4) 0%, transparent 70%)',
                              'radial-gradient(circle, rgba(22, 163, 74, 0.5) 0%, transparent 70%)',
                              'radial-gradient(circle, rgba(34, 197, 94, 0.4) 0%, transparent 70%)'
                            ],
                            scale: [1, 1.2, 1],
                            opacity: [0.6, 0.8, 0.6]
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />

                        {/* Growth Particles */}
                        {growthPulse && [...Array(8)].map((_, i) => {
                          const angle = (i * 45) * Math.PI / 180
                          return (
                            <motion.div
                              key={`growth-particle-${i}`}
                              className="absolute w-2 h-2 rounded-full bg-green-400"
                              style={{
                                left: '50%',
                                top: '50%'
                              }}
                              initial={{ scale: 0, opacity: 1 }}
                              animate={{
                                x: Math.cos(angle) * 60,
                                y: Math.sin(angle) * 60,
                                scale: [0, 1, 0],
                                opacity: [1, 0.8, 0]
                              }}
                              transition={{
                                duration: 1.5,
                                delay: i * 0.1,
                                ease: "easeOut"
                              }}
                            />
                          )
                        })}
                        {cultivationState === 'sow' && (
                          <motion.div
                            animate={{
                              scale: [1, 1.08, 1],
                              rotate: [0, 3, -3, 0],
                              y: [0, -2, 0]
                            }}
                            transition={{
                              duration: 2.5,
                              repeat: Infinity,
                              ease: [0.4, 0, 0.6, 1]
                            }}
                          >
                            <SowSVG className="w-full h-full" />
                          </motion.div>
                        )}
                        {cultivationState === 'seed' && (
                          <motion.div
                            animate={{
                              scale: [1, 1.05, 1],
                              y: [0, -3, 0]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: [0.4, 0, 0.6, 1]
                            }}
                          >
                            <SeedSVG className="w-full h-full" />
                          </motion.div>
                        )}
                        {cultivationState === 'sprout' && (
                          <>
                            <motion.div
                              animate={{
                                scale: [1, 1.06, 1],
                                y: [0, -4, 0]
                              }}
                              transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: [0.4, 0, 0.6, 1]
                              }}
                            >
                              <SproutSVG className="w-full h-full drop-shadow-lg" />
                            </motion.div>
                            {/* Growing particles */}
                            {[...Array(6)].map((_, i) => (
                              <motion.div
                                key={`sprout-particle-${i}`}
                                className="absolute w-1.5 h-1.5 rounded-full bg-green-300"
                                style={{
                                  left: '50%',
                                  top: `${40 + i * 8}%`
                                }}
                                animate={{
                                  y: [-10, -20],
                                  opacity: [0.8, 0],
                                  scale: [1, 0]
                                }}
                                transition={{
                                  duration: 1.5,
                                  delay: i * 0.2,
                                  repeat: Infinity,
                                  ease: "easeOut"
                                }}
                              />
                            ))}
                          </>
                        )}
                        {cultivationState === 'seedling' && (
                          <>
                            <motion.div
                              animate={{
                                scale: [1, 1.04, 1],
                                y: [0, -5, 0],
                                rotate: [0, 1.5, -1.5, 0]
                              }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: [0.4, 0, 0.6, 1]
                              }}
                            >
                              <SeedlingSVG className="w-full h-full drop-shadow-lg" />
                            </motion.div>
                            {/* Leaf particles */}
                            {[...Array(8)].map((_, i) => {
                              const angle = (i * 45) * Math.PI / 180
                              return (
                                <motion.div
                                  key={`leaf-${i}`}
                                  className="absolute w-2 h-2"
                                  style={{
                                    left: '50%',
                                    top: '45%'
                                  }}
                                  animate={{
                                    x: Math.cos(angle) * (30 + i * 3),
                                    y: Math.sin(angle) * (30 + i * 3) - 10,
                                    rotate: [0, 180],
                                    opacity: [0.6, 0.3, 0.6],
                                    scale: [0.8, 1.2, 0.8]
                                  }}
                                  transition={{
                                    duration: 2 + (i % 2),
                                    repeat: Infinity,
                                    delay: i * 0.15,
                                    ease: "easeInOut"
                                  }}
                                >
                                  <div className="w-full h-full bg-green-400 rounded-full blur-sm" />
                                </motion.div>
                              )
                            })}
                          </>
                        )}
                        {cultivationState === 'sapling' && (
                          <motion.div
                            animate={{
                              scale: [1, 1.03, 1],
                              y: [0, -6, 0],
                              rotate: [0, 0.8, -0.8, 0]
                            }}
                            transition={{
                              duration: 3.5,
                              repeat: Infinity,
                              ease: [0.4, 0, 0.6, 1]
                            }}
                          >
                            <SaplingSVG className="w-full h-full" />
                          </motion.div>
                        )}
                        {cultivationState === 'young' && (
                          <motion.div
                            animate={{
                              scale: [1, 1.02, 1],
                              y: [0, -7, 0],
                              rotate: [0, 0.5, -0.5, 0]
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: [0.4, 0, 0.6, 1]
                            }}
                          >
                            <YoungTreeSVG className="w-full h-full" />
                          </motion.div>
                        )}
                        {cultivationState === 'tree' && (
                          <>
                            <motion.div
                              animate={{
                                scale: [1, 1.015, 1],
                                y: [0, -8, 0],
                                rotate: [0, 0.3, -0.3, 0]
                              }}
                              transition={{
                                duration: 4.5,
                                repeat: Infinity,
                                ease: [0.4, 0, 0.6, 1]
                              }}
                            >
                              <TreeSVG className="w-full h-full drop-shadow-2xl" />
                            </motion.div>
                            {/* Ambient particles around tree */}
                            {[...Array(12)].map((_, i) => {
                              const angle = (i * 30) * Math.PI / 180
                              const radius = 50 + (i % 3) * 15
                              return (
                                <motion.div
                                  key={`ambient-${i}`}
                                  className="absolute w-1.5 h-1.5 rounded-full bg-green-300/60"
                                  style={{
                                    left: '50%',
                                    top: '40%'
                                  }}
                                  animate={{
                                    x: Math.cos(angle) * radius,
                                    y: Math.sin(angle) * radius - 20,
                                    opacity: [0.3, 0.7, 0.3],
                                    scale: [0.8, 1.3, 0.8]
                                  }}
                                  transition={{
                                    duration: 3 + (i % 2),
                                    repeat: Infinity,
                                    delay: i * 0.1,
                                    ease: "easeInOut"
                                  }}
                                />
                              )
                            })}
                            {/* Sunlight rays */}
                            {[...Array(4)].map((_, i) => (
                              <motion.div
                                key={`ray-${i}`}
                                className="absolute w-0.5 bg-gradient-to-b from-yellow-300/40 to-transparent"
                                style={{
                                  left: `${45 + i * 3}%`,
                                  top: '0%',
                                  height: '30%',
                                  transformOrigin: 'top'
                                }}
                                animate={{
                                  opacity: [0.2, 0.5, 0.2],
                                  rotate: [-2 + i, 2 - i, -2 + i]
                                }}
                                transition={{
                                  duration: 2.5,
                                  repeat: Infinity,
                                  delay: i * 0.3,
                                  ease: "easeInOut"
                                }}
                              />
                            ))}
                          </>
                        )}
                      </motion.div>

                      {/* Human planter with speech bubble during sowing */}
                      {cultivationState === 'sow' && (
                        <motion.div
                          initial={{ opacity: 0, x: 20, y: 10 }}
                          animate={{ opacity: 1, x: 40, y: 20 }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                          className="absolute -right-6 sm:-right-12 md:-right-24 bottom-0 flex items-end gap-2"
                        >
                          <HumanPlanterSVG className="w-14 h-20 md:w-16 md:h-24 drop-shadow-lg" />
                          <div className="relative">
                            <div className="max-w-[150px] md:max-w-[190px] bg-white/10 backdrop-blur-sm rounded-2xl px-2.5 py-1.5 md:px-3 md:py-2 shadow-lg border border-white/20">
                              <p className="text-[10px] md:text-xs text-white font-medium leading-snug">
                                {userName
                                  ? `${userName}. ${t('plantingSeed')}`
                                  : t('plantingSeed')}
                              </p>
                            </div>
                            {/* Speech tail */}
                            <div className="absolute -left-2 bottom-2 w-3 h-3 bg-white/10 border-l border-b border-white/20 rotate-45" />
                          </div>
                        </motion.div>
                      )}

                      {/* Growth pulse ring effect */}
                      {growthPulse && (
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ scale: 0.8, opacity: 0.8 }}
                          animate={{
                            scale: [0.8, 1.3, 1.5],
                            opacity: [0.8, 0.4, 0]
                          }}
                          transition={{
                            duration: 1,
                            ease: "easeOut"
                          }}
                        >
                          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-[#15803d]/30" />
                        </motion.div>
                      )}
                    </div>

                    {/* Single button section - moved below emotional messages */}
                  </div>

                  {/* Right column: vertical year progress bar - only after watering is done */}
                  {cultivationState !== 'sow' && cultivationState !== 'seed' && (
                    <div className="flex flex-col items-center justify-center h-full">
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col items-center gap-2"
                      >
                        <p className="text-[10px] font-semibold text-white/80 uppercase">
                          {t('yearsOfGrowth')}
                        </p>

                        <div className="relative h-32 sm:h-48 md:h-64 w-5 sm:w-6 md:w-7 rounded-full bg-white/10 border border-white/20 overflow-hidden shadow-inner">
                          {/* Full 30-year marker */}
                          <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[7px] sm:text-[8px] md:text-[9px] font-semibold text-white/60">
                            30
                          </div>
                          {/* Filled portion based on current years */}
                          <motion.div
                            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-green-500 via-green-400 to-green-300"
                            style={{ height: `${yearsProgress}%` }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                          />
                          {/* Current years label near fill top */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 text-[7px] sm:text-[8px] md:text-[9px] font-semibold text-green-300"
                            style={{ bottom: `${Math.min(yearsProgress, 95)}%` }}
                          >
                            {timeElapsed}
                          </div>
                        </div>
                        <p className="text-[8px] text-white/60">
                          {t('growthExplanation')}
                        </p>

                      </motion.div>
                    </div>
                  )}
                </div>

                {/* Mobile: Show right cards */}
                <div className="lg:hidden mt-1 mb-1"><SideColumn cards={stageRightCards} align="right" /></div>

                <div className="space-y-2 md:space-y-6 mt-1 md:mt-6">
                  {/* Enhanced Emotional Messages */}
                  {cultivationState === 'sow' && (
                    <motion.div
                      key="sow-prompt"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-2xl p-2 md:p-6 border border-white/20 shadow-lg"
                    >
                      <p className="text-base md:text-xl text-white font-semibold mb-1 md:mb-2">
                        {t('plantPrompt')}
                      </p>
                      <div className="flex gap-2 md:gap-4 justify-center mt-2 md:mt-4">
                        <div className="flex flex-col items-center gap-1">
                          <FingerHint />
                          <motion.button
                            onClick={handleSow}
                            className="relative px-4 py-2 md:px-8 md:py-4 bg-[#003B6A] hover:bg-[#004a85] text-white rounded-lg md:rounded-xl font-semibold shadow-2xl shadow-blue-500/30 overflow-hidden flex items-center gap-2 md:gap-3 text-sm md:text-lg"
                            whileHover={{ scale: 1.08, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            disabled={isSowing}
                          >
                            {!isSowing && (
                              <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              />
                            )}
                            {isSowing && (
                              <motion.div
                                className="absolute inset-0 bg-green-400/30"
                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                              />
                            )}
                            <span className="relative z-10">{t('sowButton')}</span>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  {cultivationState === 'seed' && (
                    <motion.div
                      key="water-prompt"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/20 shadow-lg"
                    >
                      <p className="text-base md:text-xl text-white font-semibold mb-1 md:mb-2">
                        {t('waterPrompt')}
                      </p>
                      <p className="text-xs md:text-base text-white/80 font-light leading-relaxed">
                        {t('waterInstruction')}
                      </p>
                      <div className="flex gap-2 md:gap-4 justify-center mt-2 md:mt-4">
                        <div className="flex flex-col items-center gap-1">
                          <FingerHint />
                          <motion.button
                            onClick={handleWater}
                            className="relative px-4 py-2 md:px-8 md:py-4 bg-[#003B6A] hover:bg-[#004a85] text-white rounded-lg md:rounded-xl font-semibold shadow-2xl shadow-blue-500/30 overflow-hidden flex items-center gap-2 md:gap-3 text-sm md:text-lg"
                            whileHover={{ scale: 1.08, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            disabled={showDroplets}
                          >
                            {!showDroplets && (
                              <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              />
                            )}
                            {showDroplets && (
                              <motion.div
                                className="absolute inset-0 bg-blue-400/40"
                                animate={{ opacity: [0.4, 0.7, 0.4] }}
                                transition={{ duration: 0.6, repeat: Infinity }}
                              />
                            )}
                            <span className="relative z-10">{t('waterButton')}</span>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  {cultivationState === 'sprout' && !isGrowing && (
                    <motion.div
                      key="fertilize-prompt"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/20 shadow-lg"
                    >
                      <p className="text-base md:text-xl text-white font-semibold mb-1 md:mb-2">
                        {t('fertilizePrompt')}
                      </p>
                      <p className="text-xs md:text-base text-white/80 font-light leading-relaxed">
                        {t('fertilizeInstruction')}
                      </p>
                      <div className="flex gap-2 md:gap-4 justify-center mt-2 md:mt-4">
                        <div className="flex flex-col items-center gap-1">
                          <FingerHint />
                          <motion.button
                            onClick={handleFertilize}
                            className="relative px-4 py-2 md:px-8 md:py-4 bg-[#003B6A] hover:bg-[#004a85] text-white rounded-lg md:rounded-xl font-semibold shadow-2xl shadow-blue-500/30 overflow-hidden flex items-center gap-2 md:gap-3 text-sm md:text-lg"
                            whileHover={{ scale: 1.08, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            disabled={showSparkles}
                          >
                            {!showSparkles && (
                              <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              />
                            )}
                            {showSparkles && (
                              <motion.div
                                className="absolute inset-0 bg-yellow-400/40"
                                animate={{ opacity: [0.4, 0.8, 0.4] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                              />
                            )}
                            <span className="relative z-10">{t('fertilizeButton')}</span>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  {isGrowing && cultivationState !== 'tree' && (
                    <motion.div
                      key="growing-message"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/20 shadow-lg"
                    >
                      <p className="text-base md:text-lg text-white font-medium">
                        {timeElapsed < 1 && t('lifeBegins')}
                        {timeElapsed >= 1 && timeElapsed < 5 && t('seedlingGrows')}
                        {timeElapsed >= 5 && timeElapsed < 10 && t('saplingYears')}
                        {timeElapsed >= 10 && timeElapsed < 15 && t('takingShape')}
                        {timeElapsed >= 15 && timeElapsed < 20 && t('twoDecades')}
                        {timeElapsed >= 20 && timeElapsed < 25 && t('almostMature')}
                        {timeElapsed >= 25 && t('decadesWaiting')}
                      </p>

                      <p className="text-[10px] md:text-sm text-white/70 font-medium mt-1 md:mt-2">
                        ⏱️ <span className="text-green-400 font-semibold">{timeElapsed} {timeElapsed === 1 ? 'year' : 'years'}</span>
                      </p>
                    </motion.div>
                  )}
                  {cultivationState === 'tree' && (
                    <motion.div
                      key="tree-ready"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border-2 border-green-400/40 shadow-lg"
                    >
                      <p className="text-base md:text-xl text-white font-bold mb-1 md:mb-2">
                        {t('treeMatureTitle')}
                      </p>
                      <p className="text-xs md:text-base text-white/80 font-light leading-relaxed mb-2 md:mb-4">
                        {t('treeMatureDesc')}
                      </p>
                      <div className="flex gap-2 md:gap-4 justify-center">
                        <motion.button
                          onClick={() => setStage(3)}
                          className="px-4 py-2 md:px-8 md:py-4 bg-[#003B6A] hover:bg-[#004a85] text-white rounded-lg md:rounded-xl font-semibold shadow-lg hover:shadow-xl text-sm md:text-lg"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {t('continue')}
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Stage 3: Harvest */}
            {stage === 3 && (
              <motion.div
                key="harvest"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-1 md:space-y-4"
              >
                <h2 className="text-lg md:text-3xl font-bold text-white">
                  {t('harvestHeading')}
                </h2>


                {/* Mobile: Show side cards at top */}
                <div className="lg:hidden mb-1"><SideColumn cards={stageLeftCards} align="left" /></div>

                {/* Observational Message */}
                {!isHarvesting && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-4 border border-white/20 mb-1"
                  >
                    <p className="text-sm md:text-lg text-white font-light mb-1 md:mb-2">
                      {timeElapsed} {t('yearsToGrow')}
                    </p>
                    <p className="text-[10px] md:text-sm text-white/70 italic">
                      {t('readyToHarvest')}
                    </p>
                  </motion.div>
                )}

                {isHarvesting && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-1 md:space-y-2 mb-1"
                  >
                    {harvestStep === 'cutting' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-4 border border-white/20"
                      >
                        <p className="text-sm md:text-lg text-white font-semibold mb-1 md:mb-2">
                          {t('cuttingBegins')}
                        </p>
                        <p className="text-[10px] md:text-sm text-white/70 font-light">
                          {t('chainsawRoars')}
                        </p>
                      </motion.div>
                    )}
                    {harvestStep === 'falling' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                      >
                        <p className="text-sm md:text-lg text-white font-semibold mb-1 md:mb-2">
                          {t('treeFalls')}
                        </p>
                        <p className="text-[10px] md:text-sm text-white/70 font-light">
                          {timeElapsed} {t('yearsGone')}
                        </p>
                      </motion.div>
                    )}
                    {harvestStep === 'logs' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                      >
                        <p className="text-sm md:text-lg text-white font-semibold mb-1 md:mb-2">
                          {t('cutIntoLogs')}
                        </p>
                        <p className="text-[10px] md:text-sm text-white/70 font-light">
                          {t('processedIntoPieces')}
                        </p>
                      </motion.div>
                    )}
                    {harvestStep === 'loading' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                      >
                        <p className="text-sm md:text-lg text-white font-semibold mb-1 md:mb-2">
                          {t('loadingOntoTruck')}
                        </p>
                        <p className="text-[10px] md:text-sm text-white/70 font-light">
                          {t('transportedToFacility')}
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_220px] items-center gap-1 md:gap-4 min-h-[200px] md:min-h-[400px] relative overflow-hidden">
                  <div className="hidden lg:block"><SideColumn cards={stageLeftCards} align="left" /></div>
                  <div className="flex justify-center items-center relative">
                    <AnimatePresence mode="wait">
                      {cultivationState === 'tree' && !isHarvesting && (
                        <motion.div
                          key="tree-standing"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute"
                        >
                          <TreeSVG className="w-64 h-64 md:w-80 md:h-80" />
                        </motion.div>
                      )}

                      {isHarvesting && harvestStep === 'cutting' && (
                        <motion.div
                          key="cutting"
                          initial={{ opacity: 0, scale: 0.85, x: -30 }}
                          animate={{ opacity: 1, scale: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{
                            type: "spring",
                            stiffness: 200,
                            damping: 20
                          }}
                          className="absolute flex items-center gap-4"
                        >
                          {/* Dramatic background effect */}
                          <motion.div
                            className="absolute inset-0 -z-10 blur-3xl"
                            animate={{
                              background: [
                                'radial-gradient(circle, rgba(220, 38, 38, 0.3) 0%, transparent 70%)',
                                'radial-gradient(circle, rgba(239, 68, 68, 0.4) 0%, transparent 70%)',
                                'radial-gradient(circle, rgba(220, 38, 38, 0.3) 0%, transparent 70%)'
                              ],
                              scale: [1, 1.3, 1],
                              opacity: [0.5, 0.7, 0.5]
                            }}
                            transition={{
                              duration: 0.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />

                          {/* Tree with intense shaking and distress particles */}
                          <motion.div
                            animate={{
                              x: [0, -8, 8, -6, 6, -4, 4, 0],
                              rotate: [0, -3, 3, -2.5, 2.5, -1.5, 1.5, 0],
                              y: [0, -3, 3, -2, 2, -1, 1, 0],
                              scale: [1, 0.98, 1.02, 0.99, 1.01, 1]
                            }}
                            transition={{
                              duration: 0.25,
                              repeat: Infinity,
                              ease: [0.25, 0.46, 0.45, 0.94]
                            }}
                          >
                            <TreeSVG className="w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl" />
                            {/* Falling leaves effect */}
                            {[...Array(12)].map((_, i) => (
                              <motion.div
                                key={`falling-leaf-${i}`}
                                className="absolute w-3 h-3 bg-green-600 rounded-full"
                                style={{
                                  left: `${40 + (i % 4) * 10}%`,
                                  top: `${20 + (i % 3) * 15}%`
                                }}
                                animate={{
                                  y: [0, 200],
                                  x: [0, (Math.random() - 0.5) * 50],
                                  rotate: [0, 360],
                                  opacity: [0.8, 0],
                                  scale: [1, 0.5]
                                }}
                                transition={{
                                  duration: 2 + Math.random(),
                                  delay: i * 0.1,
                                  repeat: Infinity,
                                  ease: "easeIn"
                                }}
                              />
                            ))}
                          </motion.div>

                          {/* Chainsaw with more intense vibration */}
                          <motion.div
                            initial={{ x: -80, opacity: 0, rotate: -15 }}
                            animate={{
                              x: 0,
                              opacity: 1,
                              rotate: [0, 15, -15, 10, -10, 8, -8, 0],
                              y: [0, -4, 4, -3, 3, -2, 2, 0],
                              scale: [1, 1.08, 0.92, 1.05, 0.95, 1.02, 0.98, 1]
                            }}
                            transition={{
                              x: {
                                duration: 0.6,
                                type: "spring",
                                stiffness: 300,
                                damping: 25
                              },
                              rotate: {
                                duration: 0.15,
                                repeat: Infinity,
                                ease: [0.25, 0.46, 0.45, 0.94]
                              },
                              y: {
                                duration: 0.2,
                                repeat: Infinity,
                                ease: [0.25, 0.46, 0.45, 0.94]
                              },
                              scale: {
                                duration: 0.12,
                                repeat: Infinity,
                                ease: [0.25, 0.46, 0.45, 0.94]
                              }
                            }}
                          >
                            <ChainsawSVG className="w-32 h-20 md:w-40 md:h-28" />
                          </motion.div>

                          {/* Enhanced wood chips with trails */}
                          {[...Array(30)].map((_, i) => {
                            const angle = (Math.random() * 360) * Math.PI / 180
                            const speed = 150 + Math.random() * 100
                            return (
                              <motion.div
                                key={`chip-${i}`}
                                className="absolute"
                                initial={{
                                  x: 0,
                                  y: 100,
                                  opacity: 0,
                                  scale: 0,
                                  rotate: 0
                                }}
                                animate={{
                                  x: Math.cos(angle) * speed,
                                  y: 100 + Math.sin(angle) * speed - 30,
                                  opacity: [0, 1, 1, 0.9, 0.6, 0],
                                  scale: [0, 1.2, 1.3, 1, 0.7, 0.4],
                                  rotate: [0, Math.random() * 1080]
                                }}
                                transition={{
                                  duration: 2,
                                  delay: Math.random() * 3,
                                  repeat: Infinity,
                                  ease: [0.25, 0.46, 0.45, 0.94],
                                  opacity: { times: [0, 0.05, 0.2, 0.5, 0.8, 1] },
                                  scale: { times: [0, 0.1, 0.25, 0.5, 0.75, 1] }
                                }}
                              >
                                {/* Chip trail */}
                                <motion.div
                                  className="absolute w-2 h-2 bg-amber-700/60 blur-sm"
                                  animate={{
                                    scale: [0, 1, 0],
                                    opacity: [0.6, 0.3, 0]
                                  }}
                                  transition={{
                                    duration: 0.3,
                                    repeat: Infinity
                                  }}
                                />
                                <div className="w-5 h-5 bg-amber-800 rounded-sm shadow-xl" style={{ filter: 'drop-shadow(0 0 4px rgba(180, 83, 9, 0.8))' }} />
                              </motion.div>
                            )
                          })}

                          {/* Cutting line effect */}
                          <motion.div
                            className="absolute"
                            style={{ left: '50%', top: '60%' }}
                            initial={{ width: 0, opacity: 0 }}
                            animate={{
                              width: [0, 30, 60, 90],
                              opacity: [0, 0.8, 0.6, 0]
                            }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <div className="h-1 bg-red-600/80 blur-sm" />
                          </motion.div>
                        </motion.div>
                      )}

                      {isHarvesting && harvestStep === 'falling' && (
                        <>
                          {/* Impact shadow */}
                          <motion.div
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/30 rounded-full blur-xl"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{
                              scale: [0.5, 1.5, 2],
                              opacity: [0, 0.5, 0.3]
                            }}
                            transition={{
                              duration: 2.2,
                              ease: "easeOut"
                            }}
                          />
                          <motion.div
                            key="falling"
                            initial={{ rotate: 0, opacity: 1, x: 0, y: 0, scale: 1 }}
                            animate={{
                              rotate: [0, 10, -10, 20, -20, 35, -30, 95],
                              opacity: [1, 1, 1, 0.95, 0.9, 0.85, 0.75, 0.7],
                              y: [0, 20, 35, 60, 90, 130, 170, 200],
                              x: [0, 12, -12, 18, -15, 12, -8, 0],
                              scale: [1, 1, 0.98, 0.95, 0.92, 0.88, 0.85, 0.82]
                            }}
                            transition={{
                              duration: 2.2,
                              ease: [0.25, 0.46, 0.45, 0.94],
                              rotate: {
                                type: "spring",
                                stiffness: 50,
                                damping: 8,
                                duration: 2.2
                              },
                              y: {
                                ease: [0.55, 0.055, 0.675, 0.19]
                              }
                            }}
                            className="absolute"
                          >
                            <TreeSVG className="w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl" />
                          </motion.div>
                          {/* Enhanced impact particles with shockwave */}
                          {[...Array(15)].map((_, i) => {
                            const angle = (i * 24) * Math.PI / 180
                            const distance = 80 + (i % 3) * 20
                            return (
                              <motion.div
                                key={`impact-${i}`}
                                className="absolute"
                                initial={{
                                  x: 0,
                                  y: 250,
                                  opacity: 0,
                                  scale: 0
                                }}
                                animate={{
                                  x: Math.cos(angle) * distance,
                                  y: 250 + Math.sin(angle) * distance + (Math.random() * 30),
                                  opacity: [0, 1, 0.9, 0],
                                  scale: [0, 2, 1.5, 0.3]
                                }}
                                transition={{
                                  duration: 1,
                                  delay: 1.5 + (i * 0.08),
                                  ease: "easeOut"
                                }}
                              >
                                <div className="w-5 h-5 bg-amber-600 rounded-full blur-sm shadow-lg" style={{ filter: 'drop-shadow(0 0 8px rgba(217, 119, 6, 0.8))' }} />
                              </motion.div>
                            )
                          })}
                          {/* Shockwave effect */}
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={`shockwave-${i}`}
                              className="absolute rounded-full border-2 border-amber-600/40"
                              style={{
                                left: '50%',
                                top: '85%',
                                width: 0,
                                height: 0
                              }}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{
                                width: [0, 200, 300],
                                height: [0, 200, 300],
                                opacity: [0.8, 0.4, 0],
                                x: -100 - i * 50,
                                y: -100 - i * 50
                              }}
                              transition={{
                                duration: 1.5,
                                delay: 1.8 + (i * 0.2),
                                ease: "easeOut"
                              }}
                            />
                          ))}
                        </>
                      )}

                      {isHarvesting && harvestStep === 'logs' && (
                        <motion.div
                          key="logs"
                          initial={{ opacity: 0, scale: 0.5, y: 50, rotate: -5 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            rotate: 0
                          }}
                          exit={{ opacity: 0, scale: 0.8, y: -20 }}
                          transition={{
                            duration: 0.8,
                            type: "spring",
                            stiffness: 200,
                            damping: 15,
                            rotate: { duration: 0.6 }
                          }}
                          className="absolute"
                        >
                          <LogsSVG className="w-64 h-48 md:w-80 md:h-60" />
                        </motion.div>
                      )}

                      {isHarvesting && harvestStep === 'loading' && (
                        <motion.div
                          key="loading"
                          initial={{ x: -500, opacity: 0, rotate: -8, scale: 0.9 }}
                          animate={{
                            x: 700,
                            opacity: [0, 0.6, 1, 1, 1, 0.9, 0.7, 0],
                            rotate: [0, 2, -2, 1, -1, 0],
                            y: [0, -3, 3, -2, 2, -1, 1, 0],
                            scale: [0.9, 1, 1, 1, 1, 0.95, 0.9]
                          }}
                          transition={{
                            duration: 3,
                            ease: [0.25, 0.46, 0.45, 0.94],
                            rotate: {
                              duration: 0.6,
                              repeat: Infinity,
                              ease: [0.4, 0, 0.6, 1]
                            },
                            y: {
                              duration: 0.5,
                              repeat: Infinity,
                              ease: [0.4, 0, 0.6, 1]
                            },
                            scale: {
                              duration: 0.4,
                              ease: [0.25, 0.46, 0.45, 0.94]
                            }
                          }}
                          className="absolute"
                        >
                          <TruckSVG className="w-64 h-40 md:w-80 md:h-48" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="hidden lg:block"><SideColumn cards={stageRightCards} align="right" /></div>
                </div>

                {/* Mobile: Show right cards */}
                <div className="lg:hidden mt-1 mb-1"><SideColumn cards={stageRightCards} align="right" /></div>

                {!isHarvesting && (
                  <div className="flex flex-col items-center gap-1">
                    <FingerHint />
                    <motion.button
                      onClick={handleHarvest}
                      disabled={cultivationState !== 'tree' || isHarvesting}
                      className="px-4 py-2 md:px-6 md:py-3 bg-[#c2410c] text-white rounded-lg font-semibold shadow-2xl shadow-red-500/30 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
                      whileHover={{ scale: (cultivationState === 'tree' && !isHarvesting) ? 1.05 : 1 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {t('harvestButton')}
                    </motion.button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Stage 4: Processing */}
            {stage === 4 && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-1 md:space-y-4"
              >
                <h2 className="text-lg md:text-3xl font-bold text-white">
                  {t('processingHeading')}
                </h2>


                {/* Mobile: Show side cards at top */}
                <div className="lg:hidden mb-1"><SideColumn cards={stageLeftCards} align="left" /></div>

                {/* Observational Messages for Each Step */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-4 border border-white/20 space-y-0.5 md:space-y-1 mb-1"
                >
                  {processingStep === 'chipping' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p className="text-sm md:text-lg text-white font-semibold">
                        {t('chippingWood')}
                      </p>
                      <p className="text-[10px] md:text-sm text-white/70 font-light">
                        {t('shreddingLogs')}
                      </p>
                    </motion.div>
                  )}
                  {processingStep === 'pulping' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p className="text-sm md:text-lg text-white font-semibold">
                        {t('creatingPulp')}
                      </p>
                      <p className="text-[10px] md:text-sm text-white/70 font-light">
                        {t('mixingWithWater')}
                      </p>
                    </motion.div>
                  )}
                  {processingStep === 'bleaching' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p className="text-sm md:text-lg text-white font-semibold">
                        {t('bleaching')}
                      </p>

                      <p className="text-[10px] md:text-sm text-white/70 font-light">
                        {t('treatingForWhiteness')}
                      </p>
                    </motion.div>
                  )}
                  {processingStep === 'drying' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p className="text-sm md:text-lg text-white font-semibold">
                        {t('dryingPressing')}
                      </p>
                      <p className="text-[10px] md:text-sm text-white/70 font-light">
                        {t('pressingIntoSheets')}
                      </p>
                    </motion.div>
                  )}
                  {processingStep === 'finished' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p className="text-sm md:text-lg text-white font-semibold">
                        {t('paperReady')}
                      </p>
                      <p className="text-[10px] md:text-sm text-white/70 font-light">
                        {t('complete')}
                      </p>
                    </motion.div>
                  )}
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-[180px_1fr_180px] items-center gap-1 md:gap-4 min-h-[200px] md:min-h-[400px] relative">
                  <div className="hidden lg:block"><SideColumn cards={stageLeftCards} align="left" /></div>
                  <div className="flex flex-col items-center justify-center space-y-4 md:space-y-8 relative">
                    <AnimatePresence mode="wait">
                      {processingStep !== 'finished' && (
                        <motion.div
                          key="factory"
                          initial={{ opacity: 0, scale: 0.8, y: 30, rotate: -2 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            rotate: 0
                          }}
                          exit={{
                            x: -600,
                            opacity: 0,
                            scale: 0.75,
                            rotate: -5
                          }}
                          transition={{
                            exit: {
                              duration: 1,
                              ease: [0.25, 0.46, 0.45, 0.94]
                            },
                            animate: {
                              duration: 0.8,
                              type: "spring",
                              stiffness: 150,
                              damping: 15
                            }
                          }}
                          className="w-full max-w-md"
                        >
                          {processingStep === 'pulping' ? (
                            <motion.div
                              animate={{
                                scale: [1, 1.02, 1],
                                rotate: [0, 0.5, -0.5, 0]
                              }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              <PulpSVG className="w-full h-auto" />
                            </motion.div>
                          ) : (
                            <motion.div
                              animate={{
                                y: [0, -2, 0]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              <FactorySVG className="w-full h-auto" />
                            </motion.div>
                          )}
                        </motion.div>
                      )}

                      {processingStep === 'finished' && (
                        <motion.div
                          key="paper"
                          initial={{ x: 600, opacity: 0, scale: 0.7, rotate: 15, y: 20 }}
                          animate={{
                            x: 0,
                            opacity: 1,
                            scale: 1,
                            rotate: 0,
                            y: [0, -5, 0]
                          }}
                          transition={{
                            x: {
                              duration: 1,
                              type: "spring",
                              stiffness: 180,
                              damping: 18
                            },
                            scale: {
                              duration: 0.8,
                              type: "spring",
                              stiffness: 200,
                              damping: 20
                            },
                            rotate: {
                              duration: 0.8,
                              type: "spring",
                              stiffness: 180,
                              damping: 18
                            },
                            y: {
                              duration: 2.5,
                              repeat: Infinity,
                              ease: [0.4, 0, 0.6, 1]
                            }
                          }}
                          className="w-full max-w-md flex justify-center"
                        >
                          <PaperStackSVG className="w-32 h-44 sm:w-40 sm:h-56 md:w-64 md:h-80" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {processingStep !== 'finished' && (
                      <div className="w-full max-w-md space-y-1 md:space-y-2">
                        <div className="flex items-center justify-center gap-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear"
                            }}
                          >
                            <RotateCw className="w-4 h-4 md:w-6 md:h-6 text-[#0ea5e9]" />
                          </motion.div>
                          <span className="text-xs md:text-base font-semibold text-white">
                            {processingStep === 'chipping' && t('chipping')}
                            {processingStep === 'pulping' && t('pulping')}
                            {processingStep === 'bleaching' && t('bleaching')}
                            {processingStep === 'drying' && t('drying')}
                          </span>
                        </div>

                        <div className="w-full bg-white/10 rounded-full h-2 md:h-4 overflow-hidden">
                          <motion.div
                            className="bg-gradient-to-r from-orange-500 to-orange-400 h-full rounded-full"
                            initial={{ width: "0%" }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.1, ease: "linear" }}
                          />
                        </div>
                        <p className="text-[10px] md:text-xs text-gray-500 text-center">
                          {progress}%
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="hidden lg:block"><SideColumn cards={stageRightCards} align="right" /></div>
                </div>

                {/* Mobile: Show right cards */}
                <div className="lg:hidden mt-1 mb-1"><SideColumn cards={stageRightCards} align="right" /></div>
              </motion.div>
            )}

            {/* Stage 5: Impact Dashboard */}
            {/* Stage 5: Impact Dashboard */}
            {stage === 5 && (
              <motion.div
                key="impact"
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                transition={{
                  duration: 0.7,
                  type: "spring",
                  stiffness: 120,
                  damping: 18,
                  opacity: { duration: 0.5 }
                }}
                className="text-center space-y-4"
              >

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: -30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.2,
                    type: "spring",
                    stiffness: 150,
                    damping: 15
                  }}
                  className="text-lg md:text-3xl font-bold text-white"
                >
                  {t('trueCost')}
                </motion.h2>

                {/* Warning Box */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.4,
                    type: "spring",
                    stiffness: 150,
                    damping: 15
                  }}
                  className="bg-red-500/20 backdrop-blur-sm rounded-xl p-4 border border-red-400/30 shadow-lg"
                >
                  <p className="text-sm text-white/90">
                    {t('impactMessage')}
                  </p>
                  <p className="mt-2 text-sm md:text-base font-bold text-green-400 text-center">
                    {t('choosePaperless')}
                  </p>
                </motion.div>

                {/* Center Diagram */}
                <div className="relative flex justify-center py-10">
                  <div className="relative flex items-center">

                    {/* Mobile – Impact Stats (LEFT of paper) */}
                    <div className="md:hidden mr-3 space-y-2 w-28">

                      <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-2 border border-white/20 text-center">
                        <p className="text-[9px] uppercase text-white/70 font-semibold">
                          {t('sheetsProduced')}
                        </p>
                        <p className="text-sm font-bold text-white">
                          ≈ <AnimatedCounter value={8000} />
                        </p>
                      </div>

                      <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-2 border border-white/20 text-center">
                        <p className="text-[9px] uppercase text-white/70 font-semibold">
                          {t('waterConsumed')}
                        </p>
                        <p className="text-sm font-bold text-blue-300">
                          ≈ <AnimatedCounter value={80000} /> L
                        </p>
                      </div>

                      <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-2 border border-white/20 text-center">
                        <p className="text-[9px] uppercase text-white/70 font-semibold">
                          {t('co2Emitted')}
                        </p>
                        <p className="text-sm font-bold text-orange-300">
                          ≈ <AnimatedCounter value={45} /> kg
                        </p>
                      </div>

                    </div>

                    {/* Paper Stack */}
                    <PaperStackSVG className="w-40 md:w-64" />

                    {/* Desktop Floating Cards */}
                    <div className="hidden md:block absolute -left-28 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/20">
                      <p className="text-xs text-white/70">{t('sheetsProduced')}</p>
                      <p className="text-xl font-bold text-white">
                        ≈ <AnimatedCounter value={8000} />
                      </p>
                    </div>

                    <div className="hidden md:block absolute -right-28 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/20">
                      <p className="text-xs text-white/70">{t('waterConsumed')}</p>
                      <p className="text-xl font-bold text-blue-300">
                        ≈ <AnimatedCounter value={80000} /> L
                      </p>
                    </div>

                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2 -bottom-16 bg-white/10 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/20">
                      <p className="text-xs text-white/70">{t('co2Emitted')}</p>
                      <p className="text-xl font-bold text-orange-300">
                        ≈ <AnimatedCounter value={45} /> kg
                      </p>
                    </div>

                  </div>
                </div>


                {/* Realization & Effort Message */}
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.5,
                    type: "spring",
                    stiffness: 120,
                    damping: 15
                  }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 
              border border-white/20 shadow-lg"
                >
                  <div className="space-y-2 md:space-y-3 text-center">

                    <p className="text-sm md:text-base font-semibold text-white">
                      {t('realizeEffort')}
                    </p>

                    <p className="text-sm md:text-base font-light text-white/80">
                      {t('yearsEffort')}
                    </p>

                    <p className="text-sm md:text-base font-light text-white/80">
                      {t('consumptionStats')}
                    </p>

                    <p className="text-xs md:text-sm font-semibold text-green-400 mt-2">
                      {t('chooseDigital')}
                    </p>

                  </div>
                </motion.div>
                {/* Measures Taken by the Plant */}
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.6,
                    type: "spring",
                    stiffness: 120,
                    damping: 15
                  }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 
              border border-white/20 shadow-lg"
                >
                  <h3 className="text-base md:text-xl font-bold text-white mb-3 text-center">
                    {t('measuresTaken')}
                  </h3>

                  <div className="hidden md:grid gap-3 md:grid-cols-3">


                    {/* OCR */}
                    <div className="bg-blue-500/20 rounded-xl p-3 border border-blue-400/30">
                      <p className="font-semibold text-sm text-blue-300 mb-1">
                        {t('ocrTitle')}
                      </p>
                      <p className="text-xs text-white/80">
                        {t('ocrDesc1')}
                      </p>
                      <p className="text-xs text-white/80">
                        {t('ocrDesc2')}
                      </p>
                    </div>

                    {/* QAlert */}
                    <div className="bg-green-500/20 rounded-xl p-3 border border-green-400/30">
                      <p className="font-semibold text-sm text-green-300 mb-1">
                        {t('qalertTitle')}
                      </p>
                      <p className="text-xs text-white/80">
                        {t('qalertDesc1')}
                      </p>
                      <p className="text-xs text-white/80">
                        {t('qalertDesc2')}
                      </p>
                    </div>

                    {/* Shift Handover */}
                    <div className="bg-orange-500/20 rounded-xl p-3 border border-orange-400/30">
                      <p className="font-semibold text-sm text-orange-300 mb-1">
                        {t('shiftHandoverTitle')}
                      </p>
                      <p className="text-xs text-white/80">
                        {t('shiftHandoverDesc1')}
                      </p>
                      <p className="text-xs text-white/80">
                        {t('shiftHandoverDesc2')}
                      </p>
                    </div>

                  </div>
                </motion.div>
                {/* Mobile – Measures Taken */}

                <div className="md:hidden mt-4 space-y-2 px-4">

                  <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-3 border border-white/20">
                    <p className="text-xs font-bold text-blue-300 mb-1">
                      {t('ocrTitle')}
                    </p>
                    <p className="text-[10px] text-white/80">
                      {t('ocrDesc1')}
                    </p>
                    <p className="text-[10px] text-white/80">
                      {t('ocrDesc2')}
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-3 border border-white/20">
                    <p className="text-xs font-bold text-green-300 mb-1">
                      {t('qalertTitle')}
                    </p>
                    <p className="text-[10px] text-white/80">
                      {t('qalertDesc1')}
                    </p>
                    <p className="text-[10px] text-white/80">
                      {t('qalertDesc2')}
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-3 border border-white/20">
                    <p className="text-xs font-bold text-orange-300 mb-1">
                      {t('shiftHandoverTitle')}
                    </p>
                    <p className="text-[10px] text-white/80">
                      {t('shiftHandoverDesc1')}
                    </p>
                    <p className="text-[10px] text-white/80">
                      {t('shiftHandoverDesc2')}
                    </p>
                  </div>

                </div>

                {/* Microsoft Form */}
                <div className="pt-6 border-t">
                  <h3 className="font-bold text-white">{t('shareIdeas')}</h3>
                  <p className="text-sm text-white/80 mb-4">
                    {t('conserveQuestion')}
                  </p>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
                    <iframe
                      src="https://forms.office.com/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAMAADyFwyNUM0E5T0cyS1ZFWTZRRUI2WjFBQ0lLRVgyTC4u&embed=true"
                      className="w-full h-[400px]"
                      title="Paper Conservation Feedback Form"
                    />
                  </div>
                </div>

                {/* Restart */}
                <div className="flex flex-col items-center gap-2 pt-6">
                  <FingerHint />
                  <motion.button
                    onClick={() => setStage(1)}
                    className="px-8 py-3 bg-[#15803d] text-white rounded-lg font-semibold"
                    whileHover={{ scale: 1.05 }}
                  >
                    {t('experienceAgain')}
                  </motion.button>
                </div>

              </motion.div>

            )}

          </AnimatePresence>
        </motion.div>
      </div>
    </div>

  )
}
export default App


