import { motion } from 'motion/react'

// satu periode = 1440, digambar dua kali agar putarannya tidak terputus
const shape = 'M0 100C240 40 480 40 720 100S1200 160 1440 100S1920 40 2160 100S2640 160 2880 100V200H0Z'

const layers = [
  { fill: 'url(#ygv-wave)', opacity: 0.35, duration: 18, from: '0%', to: '-50%', position: 'bottom-10' },
  { fill: 'url(#ygv-wave)', opacity: 0.6, duration: 13, from: '-50%', to: '0%', position: 'bottom-4' },
  { fill: '#050b24', opacity: 1, duration: 9, from: '0%', to: '-50%', position: '-bottom-px' },
]

export function Waves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-56">
      {layers.map(({ fill, opacity, duration, from, to, position }) => (
        <motion.svg
          key={duration}
          viewBox="0 0 2880 200"
          preserveAspectRatio="none"
          className={`absolute left-0 h-32 w-[200%] md:h-44 ${position}`}
          style={{ opacity }}
          initial={{ x: from }}
          animate={{ x: to }}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          <defs>
            <linearGradient id="ygv-wave" gradientUnits="userSpaceOnUse" x1="0" x2="1440" spreadMethod="repeat">
              <stop offset="0" stopColor="#326bd6" />
              <stop offset="0.35" stopColor="#08d8f8" />
              <stop offset="0.65" stopColor="#9fe870" />
              <stop offset="1" stopColor="#326bd6" />
            </linearGradient>
          </defs>
          <path d={shape} fill={fill} />
        </motion.svg>
      ))}
    </div>
  )
}
