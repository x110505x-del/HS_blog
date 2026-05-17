import { prisma } from '@/lib/prisma'
import YenuAlbumClient from './YenuAlbumClient'
import './yenu-album.css'

export default async function YenuAlbumPage() {
  const posts = await prisma.post.findMany({
    where: { category: 'YENU_ALBUM' },
    orderBy: { createdAt: 'desc' },
    include: {
      author: true,
      comments: {
        include: {
          author: true
        },
        orderBy: { createdAt: 'asc' }
      }
    }
  })

  return (
    <div className="container album-page fade-in">
      <div className="page-header">
        <h1 className="page-title gradient-text">HS's Story</h1>
        <p className="page-subtitle">그동안의 삶을 기록중인 Photo Note.</p>
      </div>
      <YenuAlbumClient initialPosts={posts} />
    </div>
  )
}
