'use client'

import { useState, useEffect } from 'react'

function TypingAnimation({ text, className }: { text: string; className?: string }) {
  const [displayText, setDisplayText] = useState('')
  const [dotsCount, setDotsCount] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'dots-looping'>('typing')
  const staticText = 'next party tbd'

  useEffect(() => {
    if (phase === 'typing' && displayText.length < staticText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(staticText.slice(0, displayText.length + 1))
      }, 120) // Slightly slower for the main text

      return () => clearTimeout(timeout)
    } else if (phase === 'typing' && displayText.length === staticText.length) {
      // Move to dots looping phase
      setPhase('dots-looping')
    }
  }, [displayText, phase])

  // Loop the dots continuously
  useEffect(() => {
    if (phase === 'dots-looping') {
      const dotsInterval = setInterval(() => {
        setDotsCount(prev => {
          if (prev >= 3) {
            return 0 // Reset to 0 dots after 3
          }
          return prev + 1
        })
      }, 500) // Change dots every 500ms

      return () => clearInterval(dotsInterval)
    }
  }, [phase])

  return (
    <span className={className}>
      {displayText}
      {phase === 'typing' && <span className="typing-cursor">|</span>}
      {phase === 'dots-looping' && (
        <span className="dots-animation">
          {'.'.repeat(dotsCount)}
        </span>
      )}
    </span>
  )
}

export default function StickyBoys() {
  return (
    <div className="stickyboys-container">
      <div className="content-wrapper">
        <h1 className="stickyboys-title">stickboys</h1>
        <p className="stickyboys-subtitle">
          <TypingAnimation 
            text="next party tbd..." 
            className="typing-text"
          />
        </p>
        
        {/* Atmospheric elements */}
        <div className="floating-elements">
          <div className="element element-1"></div>
          <div className="element element-2"></div>
          <div className="element element-3"></div>
        </div>
      </div>
    </div>
  )
}