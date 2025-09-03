'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Calendar, BookOpen, TrendingUp, Clock } from 'lucide-react'
import React from 'react'

export default function Dashboard() {
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const router = useRouter()

  useEffect(() => {
    document.title = 'Dashboard - Super-Memo';
    if (typeof window !== 'undefined') {
      const isLoggedIn = sessionStorage.getItem('isLoggedIn')
      const userEmail = sessionStorage.getItem('userEmail')
      
      if (!isLoggedIn) {
        router.push('/')
        return
      }
      
      setUser({ email: userEmail })
    }
  }, [router])

  if (!user) return <div>Loading...</div>

  const stats = [
    { icon: BookOpen, label: 'Total Cards', value: '234', color: '#007bff' },
    { icon: Calendar, label: 'Due Today', value: '12', color: '#28a745' },
    { icon: TrendingUp, label: 'Streak', value: '7 days', color: '#ffc107' },
    { icon: Clock, label: 'Study Time', value: '2.5h', color: '#dc3545' }
  ]

  const recentDecks = [
    { id: 1, name: 'Spanish Vocabulary', cards: 45, dueCards: 8, lastStudied: '2 hours ago' },
    { id: 2, name: 'Programming Concepts', cards: 67, dueCards: 3, lastStudied: '1 day ago' },
    { id: 3, name: 'History Facts', cards: 89, dueCards: 15, lastStudied: '3 days ago' }
  ]

  return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ color: '#333', marginBottom: '8px' }}>Welcome back!</h1>
          <p style={{ color: '#666' }}>Ready to continue your learning journey?</p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <stat.icon size={24} color={stat.color} style={{ marginBottom: '12px' }} />
              <div className="stat-number" style={{ color: stat.color }}>{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-2">
          {/* Quick Actions */}
          <div className="card">
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Quick Actions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link href="/study" className="btn btn-primary">
                Start Study Session
              </Link>
              <Link href="/decks" className="btn btn-secondary">
                Browse Decks
              </Link>
              <Link href="/create-card" className="btn btn-success">
                Create New Card
              </Link>
            </div>
          </div>

          {/* Recent Decks */}
          <div className="card">
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Recent Decks</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentDecks.map(deck => (
                <div key={deck.id} style={{ 
                  padding: '16px', 
                  border: '1px solid #eee', 
                  borderRadius: '8px',
                  transition: 'all 0.2s'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <h3 style={{ color: '#333', marginBottom: '4px' }}>{deck.name}</h3>
                      <p style={{ color: '#666', fontSize: '14px' }}>
                        {deck.cards} cards • {deck.dueCards} due
                      </p>
                      <p style={{ color: '#999', fontSize: '12px' }}>
                        Last studied: {deck.lastStudied}
                      </p>
                    </div>
                    <Link href={`/study?deck=${deck.id}`} className="btn btn-primary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                      Study
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Chart */}
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: '#333' }}>Weekly Progress</h2>
          <div style={{ 
            height: '200px', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666'
          }}>
            📊 Progress Chart Placeholder
            <br />
            <small>Cards studied over the last 7 days</small>
          </div>
        </div>
      </div>
  )
}
