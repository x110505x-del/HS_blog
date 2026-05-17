import { prisma } from '@/lib/prisma'
import MorningSalonClient from './MorningSalonClient'
import './morning-salon.css'

export default async function MorningSalonPage() {
  const posts = await prisma.post.findMany({
    where: { category: 'MORNING_SALON' },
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
    <div className="container salon-page fade-in">
      <div className="page-header">
        <h1 className="page-title gradient-text">Morning Salon</h1>
        <p className="page-subtitle">스스로를 일으킨 그대의 기록을 공유하는 공간, 여러분의 기록을 공유해주세요.</p>
      </div>
      <MorningSalonClient initialPosts={posts} />
    </div>
  )
}
