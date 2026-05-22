'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { loginAction, signUpAction } from '@/actions/authActions'

export type User = {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (email: string, name: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const savedUser = localStorage.getItem('authUser') || localStorage.getItem('mockUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = async (email: string, password: string) => {
    const res = await loginAction({ email, password })
    if (res.success && res.user) {
      setUser(res.user)
      localStorage.setItem('authUser', JSON.stringify(res.user))
      localStorage.removeItem('mockUser') // Clean up old mock key
      return { success: true }
    }
    return { success: false, error: res.error }
  }

  const signUp = async (email: string, name: string, password: string) => {
    const res = await signUpAction({ email, name, password })
    if (res.success && res.user) {
      setUser(res.user)
      localStorage.setItem('authUser', JSON.stringify(res.user))
      localStorage.removeItem('mockUser') // Clean up old mock key
      return { success: true }
    }
    return { success: false, error: res.error }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('authUser')
    localStorage.removeItem('mockUser')
  }

  if (!isMounted) return null

  return (
    <AuthContext.Provider value={{ user, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
