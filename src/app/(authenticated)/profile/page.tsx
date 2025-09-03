'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { User, Mail, Calendar, Award, TrendingUp } from 'lucide-react'
import React from 'react'

export default function Profile() {
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const router = useRouter()

  useEffect(() => {
    document.title = 'Profile - Super-Memo';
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

  const achievements = [
    { name: 'First Steps', description: 'Created your first deck', earned: true },
    { name: 'Consistent Learner', description: 'Studied for 7 days straight', earned: true },
    { name: 'Card Master', description: 'Created 100+ cards', earned: false },
    { name: 'Speed Demon', description: 'Completed 50 cards in one session', earned: false }
  ]

  return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ color: '#333', marginBottom: '8px' }}>Profile</h1>
          <p style={{ color: '#666' }}>Your learning journey and achievements</p>
        </div>

        <div className="grid grid-2">
          {/* User Info */}
          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: '#007bff', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontSize: '32px',
                fontWeight: 'bold',
                margin: '0 auto 16px'
              }}>
                <User size={32} />
              </div>
              <h2 style={{ color: '#333', marginBottom: '8px' }}>User Profile</h2>
              <p style={{ color: '#666', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Mail size={16} />
                {user.email}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Member since:</span>
                <span style={{ color: '#333', fontWeight: '500' }}>January 2024</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Total study time:</span>
                <span style={{ color: '#333', fontWeight: '500' }}>47.5 hours</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Cards mastered:</span>
                <span style={{ color: '#333', fontWeight: '500' }}>156</span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="card">
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Achievements</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {achievements.map((achievement, index) => (
                <div key={index} style={{ 
                  padding: '16px', 
                  border: `1px solid ${achievement.earned ? '#28a745' : '#eee'}`,
                  borderRadius: '8px',
                  background: achievement.earned ? '#f8fff8' : '#f8f9fa',
                  opacity: achievement.earned ? 1 : 0.6
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '50%', 
                      background: achievement.earned ? '#28a745' : '#ccc', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: 'white'
                    }}>
                      <Award size={20} />
                    </div>
                    <div>
                      <h4 style={{ color: '#333', marginBottom: '4px' }}>{achievement.name}</h4>
                      <p style={{ color: '#666', fontSize: '14px' }}>{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Stats */}
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: '#333' }}>Learning Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <TrendingUp size={24} color="#007bff" style={{ marginBottom: '12px' }} />
              <div className="stat-number">87%</div>
              <div className="stat-label">Average Accuracy</div>
            </div>
            <div className="stat-card">
              <Calendar size={24} color="#28a745" style={{ marginBottom: '12px' }} />
              <div className="stat-number">12</div>
              <div className="stat-label">Current Streak</div>
            </div>
            <div className="stat-card">
              <Award size={24} color="#ffc107" style={{ marginBottom: '12px' }} />
              <div className="stat-number">2</div>
              <div className="stat-label">Achievements</div>
            </div>
            <div className="stat-card">
              <User size={24} color="#6f42c1" style={{ marginBottom: '12px' }} />
              <div className="stat-number">47.5h</div>
              <div className="stat-label">Total Study Time</div>
            </div>
          </div>
        </div>
      </div>
  )
}
