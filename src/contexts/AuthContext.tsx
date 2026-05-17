'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type MockUser = {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

type AuthContextType = {
  user: MockUser | null
  loginAsUser: () => void
  loginAsAdmin: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const savedUser = localStorage.getItem('mockUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const loginAsUser = () => {
    const mockUser: MockUser = {
      id: 'mock-user-id',
      email: 'user@example.com',
      name: '일반 챌린저',
      role: 'USER',
    }
    setUser(mockUser)
    localStorage.setItem('mockUser', JSON.stringify(mockUser))
  }

  const loginAsAdmin = () => {
    const mockAdmin: MockUser = {
      id: 'mock-admin-id',
      email: 'admin@blog.com',
      name: '현숙',
      role: 'ADMIN',
    }
    setUser(mockAdmin)
    localStorage.setItem('mockUser', JSON.stringify(mockAdmin))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('mockUser')
  }

  if (!isMounted) return null

  return (
    <AuthContext.Provider value={{ user, loginAsUser, loginAsAdmin, logout }}>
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
