'use client'

import { useState, useRef } from 'react'
import styles from './Button.module.css'

interface ButtonProps {
  children: React.ReactNode
  onClick: () => void
  className?: string
  ariaLabel?: string
}

export default function Button({ children, onClick, className = '', ariaLabel }: ButtonProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([])
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current
    if (!button) return

    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newRipple = { x, y, id: Date.now() }
    setRipples([...ripples, newRipple])

    setTimeout(() => {
      setRipples((prevRipples) => prevRipples.filter((r) => r.id !== newRipple.id))
    }, 600)

    onClick()
  }

  return (
    <button
      ref={buttonRef}
      className={`${styles.button} ${className}`}
      onClick={handleClick}
      aria-label={ariaLabel}
      role="button"
      tabIndex={0}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={styles.ripple}
          style={{
            left: ripple.x,
            top: ripple.y,
          }}
        />
      ))}
      <span className={styles.content}>{children}</span>
    </button>
  )
}
