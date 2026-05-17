import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import PostDetailClient from './PostDetailClient'
import './post-detail.css'

export default async function YenuAlbumPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: true,
      comments: {
        include: { author: true },
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!post || post.category !== 'YENU_ALBUM') {
    notFound()
  }

  return <PostDetailClient post={post} />
}
