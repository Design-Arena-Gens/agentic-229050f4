'use client'

import { useState, useEffect } from 'react'
import styles from './Calculator.module.css'
import Button from './Button'

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleNumberClick(e.key)
      } else if (e.key === '.') {
        handleDecimal()
      } else if (['+', '-', '*', '/'].includes(e.key)) {
        handleOperationClick(e.key)
      } else if (e.key === 'Enter' || e.key === '=') {
        handleEquals()
      } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        handleClear()
      } else if (e.key === 'Backspace') {
        handleBackspace()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [display, previousValue, operation, waitingForNewValue])

  const handleNumberClick = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num)
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const handleOperationClick = (op: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(display)
    } else if (operation) {
      const result = performCalculation()
      setDisplay(String(result))
      setPreviousValue(String(result))
    }

    setWaitingForNewValue(true)
    setOperation(op)
  }

  const performCalculation = (): number => {
    const prev = parseFloat(previousValue || '0')
    const current = parseFloat(display)

    switch (operation) {
      case '+':
        return prev + current
      case '-':
        return prev - current
      case '*':
        return prev * current
      case '/':
        return current !== 0 ? prev / current : 0
      default:
        return current
    }
  }

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const result = performCalculation()
      const resultString = Number.isInteger(result)
        ? String(result)
        : parseFloat(result.toFixed(8)).toString()

      setDisplay(resultString)
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const handlePlusMinus = () => {
    const value = parseFloat(display)
    setDisplay(String(value * -1))
  }

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }

  const handlePercent = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  return (
    <div className={styles.calculatorContainer}>
      <div className={styles.calculator}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🦊</span>
            <span className={styles.logoText}>CalcFox</span>
          </div>
        </div>

        <div className={styles.displayContainer}>
          <div className={styles.operation}>
            {previousValue && operation ? `${previousValue} ${operation}` : '\u00A0'}
          </div>
          <div className={styles.display} aria-live="polite" aria-atomic="true">
            {display}
          </div>
        </div>

        <div className={styles.buttonGrid}>
          <Button onClick={handleClear} className={styles.btnFunction} ariaLabel="Clear">
            C
          </Button>
          <Button onClick={handlePlusMinus} className={styles.btnFunction} ariaLabel="Plus minus">
            ±
          </Button>
          <Button onClick={handlePercent} className={styles.btnFunction} ariaLabel="Percent">
            %
          </Button>
          <Button
            onClick={() => handleOperationClick('/')}
            className={styles.btnOperator}
            ariaLabel="Divide"
          >
            ÷
          </Button>

          <Button onClick={() => handleNumberClick('7')} ariaLabel="7">7</Button>
          <Button onClick={() => handleNumberClick('8')} ariaLabel="8">8</Button>
          <Button onClick={() => handleNumberClick('9')} ariaLabel="9">9</Button>
          <Button
            onClick={() => handleOperationClick('*')}
            className={styles.btnOperator}
            ariaLabel="Multiply"
          >
            ×
          </Button>

          <Button onClick={() => handleNumberClick('4')} ariaLabel="4">4</Button>
          <Button onClick={() => handleNumberClick('5')} ariaLabel="5">5</Button>
          <Button onClick={() => handleNumberClick('6')} ariaLabel="6">6</Button>
          <Button
            onClick={() => handleOperationClick('-')}
            className={styles.btnOperator}
            ariaLabel="Subtract"
          >
            −
          </Button>

          <Button onClick={() => handleNumberClick('1')} ariaLabel="1">1</Button>
          <Button onClick={() => handleNumberClick('2')} ariaLabel="2">2</Button>
          <Button onClick={() => handleNumberClick('3')} ariaLabel="3">3</Button>
          <Button
            onClick={() => handleOperationClick('+')}
            className={styles.btnOperator}
            ariaLabel="Add"
          >
            +
          </Button>

          <Button
            onClick={() => handleNumberClick('0')}
            className={styles.btnZero}
            ariaLabel="0"
          >
            0
          </Button>
          <Button onClick={handleDecimal} ariaLabel="Decimal point">.</Button>
          <Button onClick={handleEquals} className={styles.btnEquals} ariaLabel="Equals">
            =
          </Button>
        </div>
      </div>
    </div>
  )
}
