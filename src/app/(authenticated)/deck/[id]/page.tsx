'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Plus, Edit, Trash2, Play } from 'lucide-react'
import React from 'react'

export default function DeckDetail({ params }: { params: { id: string } }) {
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const router = useRouter()
  const { id } = params

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLoggedIn = sessionStorage.getItem('isLoggedIn')
      if (!isLoggedIn) {
        router.push('/')
        return
      }
      setUser({ email: sessionStorage.getItem('userEmail') })
    }
  }, [router])

  // Sample deck data
  const deck = {
    id: 1,
    name: 'Spanish Vocabulary',
    description: 'Common Spanish words and phrases',
    category: 'Language',
    cards: 45,
    dueCards: 8,
    progress: 78
  }

  useEffect(() => {
    document.title = `${deck.name} - Super-Memo`;
  }, [deck.name]);

  // Sample cards in the deck
  const cards = [
    { id: 1, question: 'What is the capital of Spain?', answer: 'Madrid', difficulty: 'Easy', dueDate: '2024-01-15' },
    { id: 2, question: 'How do you say "Hello" in Spanish?', answer: 'Hola', difficulty: 'Easy', dueDate: '2024-01-16' },
    { id: 3, question: 'What does "Gracias" mean?', answer: 'Thank you', difficulty: 'Easy', dueDate: '2024-01-17' },
    { id: 4, question: 'Translate: "Where is the bathroom?"', answer: '¿Dónde está el baño?', difficulty: 'Medium', dueDate: '2024-01-18' },
    { id: 5, question: 'What is "water" in Spanish?', answer: 'Agua', difficulty: 'Easy', dueDate: '2024-01-19' }
  ]

  if (!user) return <div>Loading...</div>

  return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/decks" style={{ color: '#666' }}>
            <ArrowLeft size={20} />
          </Link>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <h1 style={{ color: '#333' }}>{deck.name}</h1>
              <span style={{ 
                background: '#e3f2fd', 
                color: '#1976d2', 
                padding: '4px 8px', 
                borderRadius: '4px', 
                fontSize: '12px',
                fontWeight: '500'
              }}>
                {deck.category}
              </span>
            </div>
            <p style={{ color: '#666' }}>{deck.description}</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link href={`/study?deck=${deck.id}`} className="btn btn-primary">
              <Play size={16} style={{ marginRight: '8px' }} />
              Study Now
            </Link>
            <Link href="/create-card" className="btn btn-success">
              <Plus size={16} style={{ marginRight: '8px' }} />
              Add Card
            </Link>
          </div>
        </div>

        {/* Deck Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{deck.cards}</div>
            <div className="stat-label">Total Cards</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: '#dc3545' }}>{deck.dueCards}</div>
            <div className="stat-label">Due Today</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: '#28a745' }}>{deck.progress}%</div>
            <div className="stat-label">Progress</div>
          </div>
        </div>

        {/* Cards List */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ color: '#333' }}>Cards in this deck</h2>
            <span style={{ color: '#666', fontSize: '14px' }}>{cards.length} cards</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {cards.map(card => (
              <div key={card.id} style={{ 
                padding: '16px', 
                border: '1px solid #eee', 
                borderRadius: '8px',
                transition: 'all 0.2s'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ 
                        background: card.difficulty === 'Easy' ? '#e8f5e8' : card.difficulty === 'Medium' ? '#fff3cd' : '#f8d7da', 
                        color: card.difficulty === 'Easy' ? '#155724' : card.difficulty === 'Medium' ? '#856404' : '#721c24', 
                        padding: '2px 8px', 
                        borderRadius: '4px', 
                        fontSize: '11px',
                        fontWeight: '500'
                      }}>
                        {card.difficulty}
                      </span>
                    </div>
                    <h4 style={{ color: '#333', marginBottom: '4px' }}>{card.question}</h4>
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>{card.answer}</p>
                    <p style={{ color: '#999', fontSize: '12px' }}>Due: {card.dueDate}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginLeft: '16px' }}>
                    <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 8px' }}>
                      <Edit size={14} />
                    </button>
                    <button className="btn btn-danger" style={{ fontSize: '12px', padding: '6px 8px' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
  )
}
