'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Save, LogOut, Bell, Moon, Calendar } from 'lucide-react'
import React from 'react'

export default function Settings() {
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [studyReminders, setStudyReminders] = useState(true)
  const [language, setLanguage] = useState('en')
  const router = useRouter()

  useEffect(() => {
    document.title = 'Settings - Super-Memo';
    if (typeof window !== 'undefined') {
      const isLoggedIn = sessionStorage.getItem('isLoggedIn')
      if (!isLoggedIn) {
        router.push('/')
        return
      }
      setUser({ email: sessionStorage.getItem('userEmail') })
    }
  }, [router])

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('isLoggedIn')
      sessionStorage.removeItem('userEmail')
    }
    router.push('/')
  }

  const handleSave = () => {
    alert('Settings saved successfully!')
  }

  if (!user) return <div>Loading...</div>

  return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ color: '#333', marginBottom: '8px' }}>Settings</h1>
          <p style={{ color: '#666' }}>Customize your Super-Memo experience</p>
        </div>

        <div style={{ maxWidth: '600px' }}>
          {/* Account Settings */}
          <div className="card">
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Account</h2>
            
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Email
              </label>
              <input
                type="email"
                className="form-control"
                value={user.email || ''}
                disabled
                style={{ background: '#f8f9fa' }}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Language
              </label>
              <select 
                className="form-control"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
            </div>
          </div>

          {/* Study Settings */}
          <div className="card">
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Study Preferences</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Bell size={18} color="#666" />
                  <span style={{ color: '#333' }}>Push Notifications</span>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: notifications ? '#007bff' : '#ccc',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      content: '',
                      height: '18px',
                      width: '18px',
                      left: notifications ? '26px' : '3px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      transition: '0.4s'
                    }}></span>
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Moon size={18} color="#666" />
                  <span style={{ color: '#333' }}>Dark Mode</span>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={(e) => setDarkMode(e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: darkMode ? '#007bff' : '#ccc',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      content: '',
                      height: '18px',
                      width: '18px',
                      left: darkMode ? '26px' : '3px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      transition: '0.4s'
                    }}></span>
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={18} color="#666" />
                  <span style={{ color: '#333' }}>Daily Study Reminders</span>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={studyReminders}
                    onChange={(e) => setStudyReminders(e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: studyReminders ? '#007bff' : '#ccc',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      content: '',
                      height: '18px',
                      width: '18px',
                      left: studyReminders ? '26px' : '3px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      transition: '0.4s'
                    }}></span>
                  </span>
                </label>
              </div>
            </div>

            <button onClick={handleSave} className="btn btn-primary" style={{ marginTop: '24px' }}>
              <Save size={16} style={{ marginRight: '8px' }} />
              Save Settings
            </button>
          </div>

          {/* Danger Zone */}
          <div className="card" style={{ borderLeft: '4px solid #dc3545' }}>
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Danger Zone</h2>
            <p style={{ color: '#666', marginBottom: '16px' }}>
              Once you logout, you'll need to sign in again to access your data.
            </p>
            <button onClick={handleLogout} className="btn btn-danger">
              <LogOut size={16} style={{ marginRight: '8px' }} />
              Logout
            </button>
          </div>
        </div>
      </div>
  )
}
