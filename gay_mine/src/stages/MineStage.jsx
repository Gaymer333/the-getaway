import { useEffect, useState, useCallback } from 'react'

const KEYS = ['a', 's', 'd', 'w']

const KEY_META = {
  w: { letter: 'W', arrow: '↑' },
  a: { letter: 'A', arrow: '←' },
  s: { letter: 'S', arrow: '↓' },
  d: { letter: 'D', arrow: '→' },
}

const ARROW_TO_KEY = {
  ArrowUp: 'w',
  ArrowLeft: 'a',
  ArrowDown: 's',
  ArrowRight: 'd',
}

function randomSequence() {
  return Array.from({ length: 3 }, () => KEYS[Math.floor(Math.random() * KEYS.length)])
}

export function MineStage() {
  const [sequence, setSequence] = useState(randomSequence)
  const [progress, setProgress] = useState(0)
  const [score, setScore] = useState(0)
  const [flash, setFlash] = useState(null)

  const fullSequence = [...sequence, ' ']

  const triggerFlash = useCallback((type) => {
    setFlash(type)
    setTimeout(() => setFlash(null), 300)
  }, [])

  useEffect(() => {
    function onKeyDown(e) {
      const key = ARROW_TO_KEY[e.key] ?? (e.key === ' ' ? ' ' : e.key.toLowerCase())
      const expected = fullSequence[progress]

      if (key !== expected) {
        triggerFlash('fail')
        setProgress(0)
        return
      }

      const next = progress + 1

      if (next === fullSequence.length) {
        setScore(s => s + 1)
        triggerFlash('success')
        setSequence(randomSequence())
        setProgress(0)
      } else {
        setProgress(next)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [progress, fullSequence, triggerFlash])

  const bgColor = flash === 'success' ? '#1a3a1a' : flash === 'fail' ? '#3a1a1a' : '#222'

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: bgColor,
      transition: 'background 0.1s',
      gap: '48px',
      fontFamily: 'monospace',
    }}>
      <div style={{ color: '#888', fontSize: '18px', letterSpacing: '2px' }}>
        SCORE: <span style={{ color: '#fff' }}>{score}</span>
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        {fullSequence.map((key, i) => {
          const done = i < progress
          const active = i === progress
          const isSpace = key === ' '
          const meta = KEY_META[key]

          return (
            <Key
              key={i}
              letter={isSpace ? null : meta.letter}
              arrow={isSpace ? null : meta.arrow}
              done={done}
              active={active}
              wide={isSpace}
            />
          )
        })}
      </div>
    </div>
  )
}

function Key({ letter, arrow, done, active, wide }) {
  const bg = done ? '#2a5a2a' : active ? '#c8a400' : '#333'
  const color = done ? '#5f5' : active ? '#111' : '#666'
  const border = active ? '2px solid #ffd700' : '2px solid transparent'

  return (
    <div style={{
      width: wide ? '120px' : '72px',
      height: '72px',
      background: bg,
      border,
      borderRadius: '8px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color,
      fontFamily: 'monospace',
      fontWeight: 'bold',
      transition: 'all 0.1s',
      gap: '2px',
    }}>
      {wide ? (
        <span style={{ fontSize: '14px' }}>SPACE</span>
      ) : (
        <>
          <span style={{ fontSize: '22px', lineHeight: 1 }}>{arrow}</span>
          <span style={{ fontSize: '12px', lineHeight: 1, opacity: 0.8 }}>{letter}</span>
        </>
      )}
    </div>
  )
}
