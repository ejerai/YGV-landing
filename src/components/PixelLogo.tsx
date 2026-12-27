import { motion } from 'motion/react'

// logo YG versi piksel: [kolom, baris, warna]
const pixels: [number, number, string][] = [
  [0,0,'#ffffff'], [1,0,'#ffffff'], [2,0,'#fcfcfd'], [3,0,'#f8f9fa'], [9,0,'#9bf0fc'], [10,0,'#aef3fd'], [11,0,'#c0f6ff'], [12,0,'#a8d3e7'], [13,0,'#538abc'], [14,0,'#4a8ec0'], [15,0,'#5ca9d2'], [16,0,'#6fc5e4'], [17,0,'#81dff5'], [1,1,'#f7f8fa'], [2,1,'#f5f5f8'], [3,1,'#f1f2f6'], [4,1,'#edeef4'], [8,1,'#6fe9fa'], [9,1,'#81ecfc'], [10,1,'#92effd'], [11,1,'#92dcf0'], [12,1,'#2c60a2'], [13,1,'#3772ae'], [14,1,'#4a8ec0'], [15,1,'#5da9d2'], [16,1,'#70c5e4'], [17,1,'#7edbf3'], [2,2,'#edeef4'], [3,2,'#e9ebf1'], [4,2,'#e6e8ef'], [8,2,'#53e4fa'], [9,2,'#64e7fb'], [10,2,'#75e9fb'], [11,2,'#316ba9'], [12,2,'#24579c'], [13,2,'#3772ae'], [14,2,'#4a8ec0'], [15,2,'#5ca8d1'], [16,2,'#6ec2e2'], [2,3,'#e5e8ef'], [3,3,'#e2e4ed'], [4,3,'#dee1ea'], [5,3,'#dadee8'], [7,3,'#24ddf8'], [8,3,'#36e0fa'], [9,3,'#48e3fa'], [10,3,'#40add5'], [3,4,'#d9dce7'], [4,4,'#d6dae5'], [5,4,'#d3d7e3'], [6,4,'#49d2f0'], [7,4,'#0dd7f8'], [8,4,'#1adbf9'], [9,4,'#2cdef9'], [3,5,'#d2d6e3'], [4,5,'#cfd3e1'], [5,5,'#8ecae5'], [6,5,'#0fc5f2'], [7,5,'#0dccf4'], [8,5,'#0ad3f6'], [4,6,'#b7c9dd'], [5,6,'#25b3eb'], [6,6,'#14b9ee'], [7,6,'#11c0f1'], [8,6,'#0ec7f2'], [13,6,'#63af57'], [14,6,'#6fbb5c'], [15,6,'#7cc761'], [16,6,'#88d267'], [17,6,'#95df6b'], [5,7,'#1ca5e8'], [6,7,'#19adea'], [7,7,'#36bdee'], [12,7,'#4c994e'], [13,7,'#58a654'], [14,7,'#65b159'], [15,7,'#72bd5e'], [16,7,'#7ec963'], [17,7,'#8bd568'], [5,8,'#2099e4'], [6,8,'#1fa1e7'], [7,8,'#b7daef'], [11,8,'#378445'], [12,8,'#41904a'], [13,8,'#4e9c50'], [14,8,'#5aa855'], [15,8,'#67b35a'], [16,8,'#74bf5f'], [17,8,'#80cb63'], [5,9,'#258de1'], [6,9,'#6daee0'], [7,9,'#e2e5ee'], [14,9,'#52a152'], [15,9,'#5daa55'], [16,9,'#69b55a'], [17,9,'#76c15f'], [5,10,'#3d89da'], [6,10,'#bac4d8'], [7,10,'#e2e5ee'], [8,10,'#3f6c55'], [14,10,'#48964d'], [15,10,'#52a051'], [16,10,'#5fab56'], [17,10,'#6bb75b'], [5,11,'#869dc7'], [6,11,'#bec5d7'], [7,11,'#e2e5ee'], [8,11,'#335f4b'], [9,11,'#184f31'], [14,11,'#3b8947'], [15,11,'#47964d'], [16,11,'#54a152'], [17,11,'#60ad57'], [5,12,'#9aa5c0'], [6,12,'#bec5d7'], [7,12,'#e2e5ee'], [8,12,'#2f5748'], [9,12,'#14472e'], [10,12,'#1a5332'], [11,12,'#215e37'], [12,12,'#28693b'], [13,12,'#2e7540'], [14,12,'#358044'], [15,12,'#3d8c49'], [16,12,'#49974e'], [17,12,'#56a352'], [6,13,'#bfc6d7'], [7,13,'#e2e5ee'], [8,13,'#3a5c52'], [9,13,'#0e3e2a'], [10,13,'#15492f'], [11,13,'#1b5433'], [12,13,'#226038'], [13,13,'#296b3c'], [14,13,'#307740'], [15,13,'#368245'], [16,13,'#3f8d49'], [8,14,'#6e8680'], [9,14,'#093526'], [10,14,'#0e402a'], [11,14,'#164b2f'], [12,14,'#1c5633'], [13,14,'#236238'], [14,14,'#2a6d3d'],
]
// piksel lepas di sekitar logo
const sparks: [number, number, string][] = [[-2, 13, '#08d8f8'], [-4, 14, '#9fe870'], [-1, 10, '#ffffff'], [17, -2, '#ffffff'], [15, -4, '#9fe870']]

// rest = logo utuh, hover = piksel berhamburan lalu terakit lagi
const cell = {
  rest: { opacity: 1, x: 0, y: 0, transition: { duration: 0.25 } },
  hover: ([col, row]: number[]) => ({
    opacity: [0, 1],
    x: [((col * 7 + row * 3) % 11) - 5, 0],
    y: [((col * 5 + row * 9) % 13) - 6, 0],
    transition: { duration: 0.5, delay: (col + row) * 0.02 },
  }),
}

// saat hover: logo mengambang pelan dan piksel kecil terbang ke atas
const float = {
  rest: { y: 0 },
  hover: { y: [0, -0.7, 0], transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.9 } },
}
const bubble = {
  rest: { opacity: 0, y: 0, transition: { duration: 0.3 } },
  hover: (i: number) => ({ opacity: [0, 1, 0], y: [0, -7], transition: { duration: 4, repeat: Infinity, delay: 0.6 + i * 0.5, ease: 'linear' as const } }),
}
const bubbles: [number, number, string][] = [[2, 2, '#9fe870'], [15, 0, '#08d8f8'], [8, -1, '#ffffff'], [17, 6, '#9fe870'], [-1, 8, '#08d8f8'], [12, 1, '#ffffff'], [5, 3, '#9fe870'], [16, 3, '#ffffff']]

export function PixelLogo({ className }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 18 15" aria-hidden="true" variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }} style={{ originX: 1, originY: 1 }} className={`absolute overflow-visible ${className}`}>
      <motion.g variants={float}>
        {[...pixels, ...sparks].map(([x, y, fill]) => (
          <motion.rect key={`${x}-${y}`} x={x} y={y} width={0.88} height={0.88} rx={0.18} fill={fill} custom={[x, y]} variants={cell} />
        ))}
      </motion.g>
      {bubbles.map(([x, y, fill], i) => (
        <motion.rect key={`b${i}`} x={x} y={y} width={0.9} height={0.9} rx={0.2} fill={fill} custom={i} variants={bubble} />
      ))}
    </motion.svg>
  )
}
