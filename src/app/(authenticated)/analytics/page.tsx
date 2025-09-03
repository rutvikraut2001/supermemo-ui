'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { TrendingUp, Calendar, Target, Clock } from 'lucide-react'
import React from 'react'

export default function Analytics() {
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const router = useRouter()

  useEffect(() => {
    document.title = 'Analytics - Super-Memo';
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

  const stats = [
    { icon: Target, label: 'Accuracy Rate', value: '87%', color: '#28a745' },
    { icon: Clock, label: 'Avg. Study Time', value: '25 min', color: '#007bff' },
    { icon: Calendar, label: 'Study Streak', value: '12 days', color: '#ffc107' },
    { icon: TrendingUp, label: 'Cards Mastered', value: '156', color: '#6f42c1' }
  ]

  const weeklyData = [
    { day: 'Mon', cards: 15, time: 30 },
    { day: 'Tue', cards: 22, time: 45 },
    { day: 'Wed', cards: 18, time: 35 },
    { day: 'Thu', cards: 25, time: 50 },
    { day: 'Fri', cards: 20, time: 40 },
    { day: 'Sat', cards: 12, time: 25 },
    { day: 'Sun', cards: 8, time: 20 }
  ]

  return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ color: '#333', marginBottom: '8px' }}>Analytics</h1>
          <p style={{ color: '#666' }}>Track your learning progress and performance</p>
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
          {/* Weekly Activity */}
          <div className="card">
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Weekly Activity</h2>
            <div style={{ height: '200px', position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'end', height: '150px', gap: '8px', marginBottom: '16px' }}>
                {weeklyData.map((data, index) => (
                  <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div 
                      style={{ 
                        background: '#007bff', 
                        width: '100%', 
                        borderRadius: '4px 4px 0 0',
                        height: `${(data.cards / 25) * 100}%`,
                        minHeight: '4px',
                        marginBottom: '8px'
                      }}
                    ></div>
                    <span style={{ fontSize: '12px', color: '#666' }}>{data.day}</span>
                  </div>
                ))}
              </div>
              <p style={{ textAlign: 'center', color: '#666', fontSize: '14px' }}>Cards studied per day</p>
            </div>
          </div>

          {/* Performance Breakdown */}
          <div className="card">
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Performance Breakdown</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: '#333' }}>Easy Cards</span>
                  <span style={{ color: '#28a745', fontWeight: '500' }}>65%</span>
                </div>
                <div style={{ background: '#f0f0f0', borderRadius: '4px', height: '8px' }}>
                  <div style={{ background: '#28a745', height: '100%', width: '65%', borderRadius: '4px' }}></div>
                </div>
              </div>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: '#333' }}>Good Cards</span>
                  <span style={{ color: '#007bff', fontWeight: '500' }}>25%</span>
                </div>
                <div style={{ background: '#f0f0f0', borderRadius: '4px', height: '8px' }}>
                  <div style={{ background: '#007bff', height: '100%', width: '25%', borderRadius: '4px' }}></div>
                </div>
              </div>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: '#333' }}>Hard Cards</span>
                  <span style={{ color: '#ffc107', fontWeight: '500' }}>10%</span>
                </div>
                <div style={{ background: '#f0f0f0', borderRadius: '4px', height: '8px' }}>
                  <div style={{ background: '#ffc107', height: '100%', width: '10%', borderRadius: '4px' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Study Heatmap */}
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: '#333' }}>Study Heatmap</h2>
          <div style={{ 
            height: '150px', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666'
          }}>
            📅 Study Heatmap Placeholder
            <br />
            <small>Your study activity over the past months</small>
          </div>
        </div>
      </div>
  )
}
