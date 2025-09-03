'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, BookOpen, BarChart3, Settings, User } from 'lucide-react'
import React from 'react'

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/decks', label: 'Decks', icon: BookOpen },
    { href: '/create-card', label: 'Create Card', icon: BookOpen },
    { href: '/study', label: 'Study', icon: BookOpen },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/settings', label: 'Settings', icon: Settings }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <Link href="/dashboard" style={{ fontSize: '20px', fontWeight: 'bold', color: '#007bff' }}>
              Super-Memo
            </Link>
            
            <div className="nav-links">
              {navItems.map(item => (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  className="nav-link"
                  style={{ 
                    color: pathname === item.href ? '#007bff' : '#666',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <item.icon size={16} />
                  {item.label}
                </Link>
              ))}
              
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: '#007bff', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                <User size={16} />
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      <main>
        {children}
      </main>
    </div>
  )
}
