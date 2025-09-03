'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { RotateCcw, Eye, EyeOff, CheckCircle, XCircle, ArrowLeft } from 'lucide-react'
import React from 'react'

export default function Study() {
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const [currentCard, setCurrentCard] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const deck = searchParams.get('deck')

  useEffect(() => {
    document.title = 'Study Session - Super-Memo';
    if (typeof window !== 'undefined') {
      const isLoggedIn = sessionStorage.getItem('isLoggedIn')
      if (!isLoggedIn) {
        router.push('/')
        return
      }
      setUser({ email: sessionStorage.getItem('userEmail') })
    }
  }, [router])

  // Sample cards for study session
  const cards = [
    { 
      id: 1, 
      question: 'What is the capital of Spain?', 
      answer: 'Madrid',
      difficulty: 'Easy'
    },
    { 
      id: 2, 
      question: 'How do you say "Hello" in Spanish?', 
      answer: 'Hola',
      difficulty: 'Easy'
    },
    { 
      id: 3, 
      question: 'What does "Gracias" mean in English?', 
      answer: 'Thank you',
      difficulty: 'Easy'
    },
    { 
      id: 4, 
      question: 'Translate: "Where is the bathroom?"', 
      answer: '¿Dónde está el baño?',
      difficulty: 'Medium'
    }
  ]

  const handleAnswer = (quality: string) => {
    if (currentCard < cards.length - 1) {
      setCurrentCard(currentCard + 1)
      setShowAnswer(false)
    } else {
      setIsComplete(true)
    }
  }

  const restartSession = () => {
    setCurrentCard(0)
    setShowAnswer(false)
    setIsComplete(false)
  }

  if (!user) return <div>Loading...</div>

  if (isComplete) {
    return (
        <div className="container" style={{ paddingTop: '24px' }}>
          <div className="card" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
            <CheckCircle size={64} color="#28a745" style={{ margin: '0 auto 24px' }} />
            <h1 style={{ color: '#333', marginBottom: '16px' }}>Study Session Complete!</h1>
            <p style={{ color: '#666', marginBottom: '32px' }}>
              You've completed {cards.length} cards. Great job!
            </p>
            
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button onClick={restartSession} className="btn btn-secondary">
                <RotateCcw size={16} style={{ marginRight: '8px' }} />
                Study Again
              </button>
              <Link href="/dashboard" className="btn btn-primary">
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
    )
  }

  const card = cards[currentCard]

  return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/dashboard" style={{ color: '#666' }}>
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 style={{ color: '#333' }}>Study Session</h1>
            <p style={{ color: '#666' }}>
              Card {currentCard + 1} of {cards.length}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ 
            background: '#f0f0f0', 
            borderRadius: '4px', 
            height: '8px',
            overflow: 'hidden'
          }}>
            <div style={{ 
              background: '#007bff', 
              height: '100%', 
              width: `${((currentCard + 1) / cards.length) * 100}%`,
              transition: 'width 0.3s'
            }}></div>
          </div>
        </div>

        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ marginBottom: '24px' }}>
            <span style={{ 
              background: card.difficulty === 'Easy' ? '#e8f5e8' : '#fff3cd', 
              color: card.difficulty === 'Easy' ? '#155724' : '#856404', 
              padding: '4px 12px', 
              borderRadius: '12px', 
              fontSize: '12px',
              fontWeight: '500'
            }}>
              {card.difficulty}
            </span>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ color: '#333', marginBottom: '24px', fontSize: '24px' }}>
              {card.question}
            </h2>
            
            {showAnswer ? (
              <div style={{ 
                background: '#f8f9fa', 
                padding: '24px', 
                borderRadius: '8px',
                marginBottom: '24px'
              }}>
                <h3 style={{ color: '#28a745', marginBottom: '8px' }}>Answer:</h3>
                <p style={{ color: '#333', fontSize: '18px' }}>{card.answer}</p>
              </div>
            ) : (
              <div style={{ 
                background: '#f8f9fa', 
                padding: '24px', 
                borderRadius: '8px',
                marginBottom: '24px',
                color: '#666'
              }}>
                Click "Show Answer" to reveal the answer
              </div>
            )}
          </div>

          {!showAnswer ? (
            <button 
              onClick={() => setShowAnswer(true)} 
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}
            >
              <Eye size={16} />
              Show Answer
            </button>
          ) : (
            <div>
              <p style={{ color: '#666', marginBottom: '16px' }}>How well did you know this?</p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button 
                  onClick={() => handleAnswer('again')} 
                  className="btn btn-danger"
                >
                  <XCircle size={16} style={{ marginRight: '8px' }} />
                  Again
                </button>
                <button 
                  onClick={() => handleAnswer('hard')} 
                  className="btn btn-secondary"
                >
                  Hard
                </button>
                <button 
                  onClick={() => handleAnswer('good')} 
                  className="btn btn-primary"
                >
                  Good
                </button>
                <button 
                  onClick={() => handleAnswer('easy')} 
                  className="btn btn-success"
                >
                  <CheckCircle size={16} style={{ marginRight: '8px' }} />
                  Easy
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
  )
}
