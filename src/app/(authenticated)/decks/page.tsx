'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, BookOpen, Calendar, TrendingUp } from 'lucide-react'
import React from 'react'

export default function Decks() {
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const router = useRouter()

  useEffect(() => {
    document.title = 'Decks - Super-Memo';
    if (typeof window !== 'undefined') {
      const isLoggedIn = sessionStorage.getItem('isLoggedIn')
      if (!isLoggedIn) {
        router.push('/')
        return
      }
      setUser({ email: sessionStorage.getItem('userEmail') })
    }
  }, [router])

  if (!user) return <div>Loading...</div>

  const decks = [
    { 
      id: 1, 
      name: 'Spanish Vocabulary', 
      description: 'Common Spanish words and phrases',
      cards: 45, 
      dueCards: 8, 
      progress: 78,
      lastStudied: '2 hours ago',
      category: 'Language'
    },
    { 
      id: 2, 
      name: 'Programming Concepts', 
      description: 'Data structures, algorithms, and programming principles',
      cards: 67, 
      dueCards: 3, 
      progress: 92,
      lastStudied: '1 day ago',
      category: 'Technology'
    },
    { 
      id: 3, 
      name: 'History Facts', 
      description: 'Important historical events and dates',
      cards: 89, 
      dueCards: 15, 
      progress: 45,
      lastStudied: '3 days ago',
      category: 'Education'
    },
    { 
      id: 4, 
      name: 'Medical Terms', 
      description: 'Medical terminology and definitions',
      cards: 156, 
      dueCards: 23, 
      progress: 67,
      lastStudied: '5 days ago',
      category: 'Medicine'
    }
  ]

  return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ color: '#333', marginBottom: '8px' }}>My Decks</h1>
            <p style={{ color: '#666' }}>Manage your flashcard collections</p>
          </div>
          <Link href="/create-deck" className="btn btn-primary">
            <Plus size={16} style={{ marginRight: '8px' }} />
            New Deck
          </Link>
        </div>

        <div className="grid grid-2">
          {decks.map(deck => (
            <div key={deck.id} className="card" style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                <div>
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
                {deck.dueCards > 0 && (
                  <span style={{ 
                    background: '#ffebee', 
                    color: '#c62828', 
                    padding: '4px 8px', 
                    borderRadius: '12px', 
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    {deck.dueCards} due
                  </span>
                )}
              </div>

              <h3 style={{ color: '#333', marginBottom: '8px' }}>{deck.name}</h3>
              <p style={{ color: '#666', fontSize: '14px', marginBottom: '16px' }}>
                {deck.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', fontSize: '14px', color: '#666' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <BookOpen size={16} />
                  {deck.cards} cards
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <TrendingUp size={16} />
                  {deck.progress}% complete
                </div>
              </div>

              {/* Progress Bar */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ 
                  background: '#f0f0f0', 
                  borderRadius: '4px', 
                  height: '6px',
                  overflow: 'hidden'
                }}>
                  <div style={{ 
                    background: '#28a745', 
                    height: '100%', 
                    width: `${deck.progress}%`,
                    transition: 'width 0.3s'
                  }}></div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: '#999' }}>
                  Last studied: {deck.lastStudied}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link href={`/deck/${deck.id}`} className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                    Edit
                  </Link>
                  <Link href={`/study?deck=${deck.id}`} className="btn btn-primary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                    Study
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
  )
}
