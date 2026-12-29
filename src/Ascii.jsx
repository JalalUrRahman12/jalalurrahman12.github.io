import { useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Use one sample per glyph. The small sampling canvas never leaves this browser.
// The glyph layer is rendered only once per activation, not on every mouse move.
export default function Ascii({ photo, active }) {
  const canvas = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!active) return
    const image = photo.current
    function paint() {
      const cols = 130,
        rows = 101
      const samples = document.createElement('canvas')
      samples.width = cols
      samples.height = rows
      const reader = samples.getContext('2d')
      reader.drawImage(image, 0, 0, cols, rows)
      const pixels = reader.getImageData(0, 0, cols, rows).data
      const c = canvas.current
      c.width = cols * 10
      c.height = rows * 16
      const ctx = c.getContext('2d')
      const glyphs = ' .:!+~c*/0X#%&@'
      ctx.font = 'bold 16px monospace'
      ctx.textBaseline = 'top'
      for (let i = 0; i < pixels.length; i += 4) {
        const [r, g, b, alpha] = pixels.subarray(i, i + 4)
        if (alpha < 40) continue
        const light = (r * 0.25 + g * 0.62 + b * 0.13) / 255
        const col = (i / 4) % cols,
          row = Math.floor(i / 4 / cols)
        const char =
          glyphs[Math.min(glyphs.length - 1, Math.floor(Math.sqrt(light) * glyphs.length))]
        ctx.fillStyle = '#0d0d0d'
        ctx.fillRect(col * 10, row * 16, 10, 16)
        ctx.fillStyle =
          r > g * 1.4 ? '#ff5827' : light > 0.5 ? '#fffaf0' : light > 0.22 ? '#ffb18a' : '#bb542c'
        ctx.fillText(char, col * 10, row * 16)
      }
    }
    if (image.complete && image.naturalWidth) paint()
    else image.addEventListener('load', paint)
    return () => image.removeEventListener('load', paint)
  }, [active, photo])
  return (
    <motion.canvas
      ref={canvas}
      className="characters"
      initial={false}
      animate={{ clipPath: active ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)' }}
      transition={{ duration: reduce ? 0 : 0.78, ease: [0.75, 0, 0.25, 1] }}
    />
  )
}
