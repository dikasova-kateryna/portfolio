import { useState } from 'react'
import type { CSSProperties } from 'react'
import Button from '../components/Button.tsx'
import Stats from '../components/Stats.tsx'

/** Blocks that appear like the ones on the pages (useReveal.ts and reveal.css) and numbers that run. */
export default function MotionDemo({ label }: { label: string }) {
  const [round, setRound] = useState(0)

  return (
    <div className="sg-component">
      <Button icon="none" onClick={() => setRound(round + 1)}>
        {label}
      </Button>
      {/* The key makes new blocks, so that they appear again. */}
      <div className="sg-filters" key={round}>
        {[0, 1, 2, 3].map((order) => (
          <div
            className="sg-shadow"
            key={order}
            data-reveal="shown"
            style={{ '--reveal-order': order, boxShadow: 'var(--shadow-card)' } as CSSProperties}
          >
            {order + 1}
          </div>
        ))}
      </div>
      <Stats
        key={`numbers-${round}`}
        items={['20+', '3×', '-50%', '500+'].map((value) => ({ value, label: '' }))}
      />
    </div>
  )
}
