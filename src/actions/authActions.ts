'use server'

import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function signUpAction(data: { email: string; name: string; password: string }) {
  try {
    const email = data.email.trim().toLowerCase()
    const name = data.name.trim()
    const password = data.password

    if (!email || !name || !password) {
      return { success: false, error: '모든 필드를 입력해주세요.' }
    }

    // Google mail verification
    if (!email.endsWith('@gmail.com')) {
      return { success: false, error: '구글 메일 주소(@gmail.com)로만 가입하실 수 있습니다.' }
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return { success: false, error: '이미 가입된 이메일 주소입니다.' }
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Determine role (x110505x@gmail.com is automatically ADMIN)
    const role = email === 'x110505x@gmail.com' ? 'ADMIN' : 'USER'

    // Create the user
    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role,
      },
    })

    return {
      success: true,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name || '',
        role: newUser.role as 'USER' | 'ADMIN',
      },
    }
  } catch (error: any) {
    console.error('Sign up error:', error)
    return { success: false, error: '회원가입 처리 중 오류가 발생했습니다.' }
  }
}

export async function loginAction(data: { email: string; password: string }) {
  try {
    const email = data.email.trim().toLowerCase()
    const password = data.password

    if (!email || !password) {
      return { success: false, error: '이메일과 비밀번호를 입력해주세요.' }
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user || !user.password) {
      return { success: false, error: '이메일 또는 비밀번호가 올바르지 않습니다.' }
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return { success: false, error: '이메일 또는 비밀번호가 올바르지 않습니다.' }
    }

    // Auto-promote x110505x@gmail.com to ADMIN if it is not already
    let userRole = user.role
    if (email === 'x110505x@gmail.com' && user.role !== 'ADMIN') {
      const updatedUser = await prisma.user.update({
        where: { email },
        data: { role: 'ADMIN' },
      })
      userRole = updatedUser.role
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name || '',
        role: userRole as 'USER' | 'ADMIN',
      },
    }
  } catch (error: any) {
    console.error('Login error:', error)
    return { success: false, error: '로그인 처리 중 오류가 발생했습니다.' }
  }
}
