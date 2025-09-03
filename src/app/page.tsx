'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    document.title = 'Super-Memo - Login';
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simple authentication check
    if (email === 'test@gmail.com' && password === 'test@123') {
      // Store login state in sessionStorage
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('isLoggedIn', 'true')
        sessionStorage.setItem('userEmail', email)
      }
      router.push('/dashboard')
    } else {
      alert('Invalid credentials. Use test@gmail.com / test@123')
    }
    
    setIsLoading(false)
  }

  return (
    <>
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{ color: '#333', marginBottom: '8px' }}>Super-Memo</h1>
            <p style={{ color: '#666' }}>Sign in to your account</p>
          </div>
          
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Email
              </label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Password
              </label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '16px' }}
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          
          <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#666' }}>
            Demo credentials: test@gmail.com / test@123
          </div>
        </div>
      </div>
    </>
  )
}