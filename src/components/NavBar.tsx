'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import AuthModal from './AuthModal'
import './NavBar.css'
import { User, LogOut, ShieldCheck } from 'lucide-react'

export default function NavBar() {
  const { user, logout } = useAuth()
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signUp'>('login')
  const [isAdminMode, setIsAdminMode] = useState(false)

  const handleOpenLogin = () => {
    setAuthModalMode('login')
    setIsAdminMode(false)
    setIsAuthModalOpen(true)
  }

  const handleOpenAdminLogin = () => {
    setAuthModalMode('login')
    setIsAdminMode(true)
    setIsAuthModalOpen(true)
  }

  return (
    <>
      <nav className="navbar">
        <div className="container navbar-container">
          <Link href="/" className="logo">
            HS, The Second Season
          </Link>
          <div className="nav-links">
            <Link href="/about">나의 소개</Link>
            <Link href="/yenu-album">HS's Story</Link>
            <Link href="/morning-salon">Morning Salon</Link>
          </div>
          <div className="auth-section">
            {user ? (
              <div className="user-menu">
                <span className="user-greeting">
                  {user.role === 'ADMIN' ? <ShieldCheck size={18} /> : <User size={18} />}
                  {user.name}님
                </span>
                <button onClick={logout} className="btn-outline logout-btn">
                  <LogOut size={16} /> 로그아웃
                </button>
              </div>
            ) : (
              <div className="login-buttons">
                <button onClick={handleOpenAdminLogin} className="btn-outline login-btn admin-login-btn">
                  <ShieldCheck size={16} /> 관리자 로그인
                </button>
                <button onClick={handleOpenLogin} className="btn-primary login-btn">
                  <User size={16} /> 로그인
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        isAdminMode={isAdminMode}
      />
    </>
  )
}
