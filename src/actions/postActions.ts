'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createPost(data: { title: string; content: string; category: string; authorId: string; imageUrl?: string }) {
  let dbAuthorId = data.authorId;
  if (data.authorId === 'mock-admin-id') {
    const admin = await prisma.user.findUnique({ where: { email: 'admin@blog.com' } });
    if (admin) dbAuthorId = admin.id;
  } else if (data.authorId === 'mock-user-id') {
    const user = await prisma.user.findUnique({ where: { email: 'user@example.com' } });
    if (user) dbAuthorId = user.id;
  }

  await prisma.post.create({
    data: { ...data, authorId: dbAuthorId },
  })
  revalidatePath('/morning-salon')
  revalidatePath('/yenu-album')
}

export async function updatePost(id: string, data: { title: string; content: string; imageUrl?: string }) {
  await prisma.post.update({
    where: { id },
    data,
  })
  revalidatePath('/morning-salon')
  revalidatePath('/yenu-album')
  revalidatePath(`/yenu-album/${id}`)
}

export async function deletePost(id: string, requesterId: string) {
  let dbRequesterId = requesterId;
  if (requesterId === 'mock-admin-id') {
    const admin = await prisma.user.findUnique({ where: { email: 'admin@blog.com' } });
    if (admin) dbRequesterId = admin.id;
  }

  const requester = await prisma.user.findUnique({
    where: { id: dbRequesterId }
  })

  if (!requester || requester.role !== 'ADMIN') {
    throw new Error('포스트 삭제 권한이 없습니다. 관리자만 삭제 가능합니다.')
  }

  await prisma.post.delete({
    where: { id }
  })
  revalidatePath('/morning-salon')
  revalidatePath('/yenu-album')
}

export async function createComment(data: { content: string; postId: string; authorId: string }) {
  let dbAuthorId = data.authorId;
  if (data.authorId === 'mock-admin-id') {
    const admin = await prisma.user.findUnique({ where: { email: 'admin@blog.com' } });
    if (admin) dbAuthorId = admin.id;
  } else if (data.authorId === 'mock-user-id') {
    const user = await prisma.user.findUnique({ where: { email: 'user@example.com' } });
    if (user) dbAuthorId = user.id;
  }

  await prisma.comment.create({
    data: { ...data, authorId: dbAuthorId },
  })
  revalidatePath('/morning-salon')
  revalidatePath('/yenu-album')
}

export async function deleteComment(id: string) {
  await prisma.comment.delete({ where: { id } })
  revalidatePath('/morning-salon')
  revalidatePath('/yenu-album')
}

export async function updateComment(id: string, data: { content: string }) {
  await prisma.comment.update({
    where: { id },
    data,
  })
  revalidatePath('/morning-salon')
  revalidatePath('/yenu-album')
}
