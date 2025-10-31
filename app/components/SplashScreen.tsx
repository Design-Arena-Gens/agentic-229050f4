'use client'

import { useEffect, useRef } from 'react'
import styles from './SplashScreen.module.css'

export default function SplashScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 200
    canvas.height = 200

    let rotation = 0
    let scale = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(rotation)
      ctx.scale(scale, scale)

      // Draw fox-like calculator icon
      ctx.fillStyle = '#FF7043'
      ctx.beginPath()
      ctx.roundRect(-40, -30, 80, 60, 15)
      ctx.fill()

      // Display screen
      ctx.fillStyle = '#263238'
      ctx.beginPath()
      ctx.roundRect(-30, -20, 60, 20, 5)
      ctx.fill()

      // Buttons grid
      ctx.fillStyle = '#455A64'
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          ctx.beginPath()
          ctx.roundRect(-25 + j * 18, 5 + i * 15, 14, 12, 3)
          ctx.fill()
        }
      }

      // Fox ears
      ctx.fillStyle = '#FF7043'
      ctx.beginPath()
      ctx.moveTo(-35, -30)
      ctx.lineTo(-45, -50)
      ctx.lineTo(-25, -35)
      ctx.fill()

      ctx.beginPath()
      ctx.moveTo(35, -30)
      ctx.lineTo(45, -50)
      ctx.lineTo(25, -35)
      ctx.fill()

      ctx.restore()

      rotation += 0.02
      if (scale < 1) {
        scale += 0.02
      }

      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <div className={styles.splash}>
      <canvas ref={canvasRef} className={styles.animation} />
      <h1 className={styles.title}>CalcFox</h1>
      <p className={styles.subtitle}>Smart & Beautiful Calculator</p>
    </div>
  )
}
