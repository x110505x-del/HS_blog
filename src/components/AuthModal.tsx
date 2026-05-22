'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { X, Mail, Lock, User as UserIcon, Loader2, ShieldAlert } from 'lucide-react'
import './AuthModal.css'

type AuthModalProps = {
  isOpen: boolean
  onClose: () => void
  initialMode: 'login' | 'signUp'
  isAdminMode?: boolean
}

const GOOGLE_DEFAULT_PASS = 'google-auth-secured-password-2026'

export default function AuthModal({ isOpen, onClose, initialMode, isAdminMode = false }: AuthModalProps) {
  const { login, signUp } = useAuth()
  const [mode, setMode] = useState<'login' | 'signUp'>(initialMode)
  
  // Normal form states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [loadingText, setLoadingText] = useState('')

  // Google Simulator states
  const [showGoogleChooser, setShowGoogleChooser] = useState(false)
  const [isAddingGoogle, setIsAddingGoogle] = useState(false)
  const [googleEmail, setGoogleEmail] = useState('')
  const [googleName, setGoogleName] = useState('')

  // Simulated Google One-Click Auth (1초만에 가입/로그인)
  const handleGoogleAuth = async (selectedEmail: string, selectedName: string) => {
    setError('')
    setIsLoading(true)
    setLoadingText('Google 계정 인증 중...')

    try {
      // 1. Try to login first (1초 대기 효과)
      await new Promise(resolve => setTimeout(resolve, 600))
      setLoadingText('데이터베이스 동기화 중...')
      
      const loginRes = await login(selectedEmail, GOOGLE_DEFAULT_PASS)
      
      if (loginRes.success) {
        await new Promise(resolve => setTimeout(resolve, 400))
        onClose()
      } else {
        // 2. If login fails (user does not exist), register the user instantly
        setLoadingText('1초만에 가입 완료 중...')
        const signUpRes = await signUp(selectedEmail, selectedName, GOOGLE_DEFAULT_PASS)
        
        if (signUpRes.success) {
          await new Promise(resolve => setTimeout(resolve, 400))
          onClose()
        } else {
          setError(signUpRes.error || 'Google 가입에 실패했습니다.')
        }
      }
    } catch (err) {
      setError('Google 로그인 처리 중 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
      setLoadingText('')
    }
  }

  // Reset state when modal opens/changes mode
  useEffect(() => {
    setMode(initialMode)
    setError('')
    setEmail('')
    setPassword('')
    setShowGoogleChooser(false)
    setIsAddingGoogle(false)
    setGoogleEmail('')
    setGoogleName('')

    if (isOpen && isAdminMode) {
      handleGoogleAuth('x110505x@gmail.com', '현숙')
    }
  }, [isOpen, initialMode, isAdminMode])

  if (!isOpen) return null

  const handleAddGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!googleEmail.trim() || !googleName.trim()) {
      setError('이메일과 이름을 모두 입력해주세요.')
      return
    }
    if (!googleEmail.endsWith('@gmail.com')) {
      setError('구글 이메일 주소(@gmail.com)만 사용 가능합니다.')
      return
    }
    handleGoogleAuth(googleEmail, googleName)
  }

  const handleNormalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('이메일과 비밀번호를 모두 입력해주세요.')
      return
    }

    setIsLoading(true)
    setLoadingText('로그인 중...')

    try {
      const res = await login(email, password)
      if (res.success) {
        onClose()
      } else {
        setError(res.error || '로그인에 실패했습니다.')
      }
    } catch (err) {
      setError('서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsLoading(false)
      setLoadingText('')
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content glass-panel fade-in" 
        onClick={e => e.stopPropagation()}
        id="auth-modal"
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {isLoading ? (
          // Beautiful Loading State (1초 애니메이션)
          <div className="modal-loading-container fade-in">
            <Loader2 size={48} className="spinner loading-spinner" />
            <h3 className="loading-title">{loadingText || '처리 중...'}</h3>
            <p className="loading-subtitle">잠시만 기다려주세요.</p>
          </div>
        ) : showGoogleChooser ? (
          // Google Account Selection Screen
          <div className="google-chooser-container fade-in">
            <div className="google-header">
              <svg className="google-logo" viewBox="0 0 24 24" width="24" height="24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <h3>구글 계정 선택</h3>
            </div>
            <p className="google-subtitle">연결할 구글 계정을 선택해주세요.</p>

            {error && (
              <div className="modal-error-alert">
                <ShieldAlert size={16} />
                <span>{error}</span>
              </div>
            )}

            {!isAddingGoogle ? (
              <div className="google-account-list">
                <button 
                  className="google-account-item"
                  onClick={() => handleGoogleAuth('user@gmail.com', '구글 챌린저')}
                >
                  <div className="avatar user-avatar">G</div>
                  <div className="account-info">
                    <span className="account-name">구글 챌린저</span>
                    <span className="account-email">user@gmail.com</span>
                  </div>
                </button>

                <button 
                  className="google-account-item add-account-btn"
                  onClick={() => { setIsAddingGoogle(true); setError(''); }}
                >
                  <div className="avatar add-avatar">+</div>
                  <div className="account-info">
                    <span className="account-name">다른 구글 계정으로 로그인</span>
                  </div>
                </button>
              </div>
            ) : (
              <form onSubmit={handleAddGoogleSubmit} className="google-add-form fade-in">
                <div className="form-group">
                  <label htmlFor="googleEmail">구글 이메일 주소</label>
                  <input 
                    id="googleEmail"
                    type="email" 
                    placeholder="your-name@gmail.com" 
                    required
                    className="form-input no-left-padding"
                    value={googleEmail}
                    onChange={e => setGoogleEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="googleName">이름 (닉네임)</label>
                  <input 
                    id="googleName"
                    type="text" 
                    placeholder="홍길동" 
                    required
                    className="form-input no-left-padding"
                    value={googleName}
                    onChange={e => setGoogleName(e.target.value)}
                  />
                </div>
                <div className="google-add-actions">
                  <button type="button" className="btn-outline" onClick={() => setIsAddingGoogle(false)}>뒤로가기</button>
                  <button type="submit" className="btn-primary">1초만에 가입 완료</button>
                </div>
              </form>
            )}

            <button className="google-cancel-btn" onClick={() => setShowGoogleChooser(false)}>
              취소
            </button>
          </div>
        ) : (
          // Main Form Screen (Login Form or Signup Form)
          <>
            <h2 className="modal-title gradient-text">
              {mode === 'login' ? (isAdminMode ? '관리자 로그인' : '로그인') : '1초만에 가입하기'}
            </h2>
            <p className="modal-subtitle">
              {mode === 'login' ? '오늘 하루의 첫 시작을 기록해보세요' : '구글 계정으로 1초만에 회원가입과 로그인을 진행하세요!'}
            </p>

            {error && (
              <div className="modal-error-alert">
                <ShieldAlert size={16} />
                <span>{error}</span>
              </div>
            )}

            {mode === 'signUp' ? (
              // Sign Up Mode: Just one prominent Google button
              <div className="signup-google-container fade-in">
                <button 
                  type="button" 
                  className="btn-google-large"
                  onClick={() => setShowGoogleChooser(true)}
                >
                  <svg className="google-logo" viewBox="0 0 24 24" width="20" height="20">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Google 계정으로 1초만에 가입하기</span>
                </button>
                <p className="signup-notice">구글 메일 주소(@gmail.com)로만 가입 및 연동이 완료됩니다.</p>
              </div>
            ) : (
              // Login Mode: Regular Email Form + Google Login Button
              <div className="login-container fade-in">
                <button 
                  type="button" 
                  className="btn-google-large btn-google-login"
                  onClick={() => setShowGoogleChooser(true)}
                >
                  <svg className="google-logo" viewBox="0 0 24 24" width="20" height="20">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Google로 로그인하기</span>
                </button>

                <div className="divider-text">
                  <span>또는 기존 이메일로 로그인</span>
                </div>

                <form onSubmit={handleNormalSubmit} className="modal-form">
                  <div className="form-group">
                    <label htmlFor="email">이메일 주소</label>
                    <div className="input-with-icon">
                      <Mail size={18} className="input-icon" />
                      <input 
                        id="email"
                        type="email" 
                        placeholder="example@email.com" 
                        required
                        className="form-input"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="password">비밀번호</label>
                    <div className="input-with-icon">
                      <Lock size={18} className="input-icon" />
                      <input 
                        id="password"
                        type="password" 
                        placeholder="••••••" 
                        required
                        className="form-input"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary modal-submit-btn">
                    <span>로그인하기</span>
                  </button>
                </form>
              </div>
            )}

            <div className="modal-footer">
              {mode === 'login' ? (
                <p>
                  아직 계정이 없으신가요?{' '}
                  <button className="text-link" onClick={() => { setMode('signUp'); setError(''); }}>
                    1초만에 가입하기
                  </button>
                </p>
              ) : (
                <p>
                  이미 계정이 있으신가요?{' '}
                  <button className="text-link" onClick={() => { setMode('login'); setError(''); }}>
                    기존 계정으로 로그인
                  </button>
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
