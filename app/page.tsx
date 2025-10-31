'use client'

import { useState, useEffect } from 'react'
import Calculator from './components/Calculator'
import SplashScreen from './components/SplashScreen'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {showSplash ? <SplashScreen /> : <Calculator />}
    </>
  )
}
