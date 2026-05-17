'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import './NavBar.css'
import { LogIn, User, LogOut, ShieldCheck } from 'lucide-react'

export default function NavBar() {
  const { user, loginAsUser, loginAsAdmin, logout } = useAuth()

  return (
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
              <button onClick={loginAsAdmin} className="btn-outline login-btn admin-login-btn">
                <ShieldCheck size={16} /> 관리자 로그인
              </button>
              <button onClick={loginAsUser} className="btn-primary login-btn">
                <User size={16} /> 로그인
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
