import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminPasswordHash = await bcrypt.hash('admin123', 10)
  const userPasswordHash = await bcrypt.hash('user123', 10)

  // Create an admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@blog.com' },
    update: {
      password: adminPasswordHash,
    },
    create: {
      email: 'admin@blog.com',
      name: '현숙',
      role: 'ADMIN',
      password: adminPasswordHash,
    },
  })

  // Create x110505x@gmail.com admin user
  const adminG = await prisma.user.upsert({
    where: { email: 'x110505x@gmail.com' },
    update: {
      password: adminPasswordHash,
      role: 'ADMIN',
    },
    create: {
      email: 'x110505x@gmail.com',
      name: '현숙(구글)',
      role: 'ADMIN',
      password: adminPasswordHash,
    },
  })

  // Create a regular user
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {
      password: userPasswordHash,
    },
    create: {
      email: 'user@example.com',
      name: '일반 챌린저',
      role: 'USER',
      password: userPasswordHash,
    },
  })

  // Create user@gmail.com regular user
  const userG = await prisma.user.upsert({
    where: { email: 'user@gmail.com' },
    update: {
      password: userPasswordHash,
    },
    create: {
      email: 'user@gmail.com',
      name: '구글 챌린저',
      role: 'USER',
      password: userPasswordHash,
    },
  })

  // Dummy posts for Morning Salon
  const posts = [
    { title: '오늘 아침 6시 기상 성공!', content: '벌써 3일째 6시 기상입니다. 상쾌하네요.', category: 'MORNING_SALON', authorId: user.id },
    { title: '명상으로 하루를 시작합니다.', content: '마음이 차분해지고 오늘 하루를 어떻게 보낼지 계획을 세웠습니다.', category: 'MORNING_SALON', authorId: admin.id },
    { title: '독서 30분 완료', content: '새로운 지식을 얻는 것은 언제나 즐겁습니다.', category: 'MORNING_SALON', authorId: user.id },
    { title: '조깅 다녀왔어요', content: '아침 공기가 많이 차갑지만 기분은 최고!', category: 'MORNING_SALON', authorId: user.id },
    { title: '성공 일기 작성', content: '어제의 작은 성공들을 돌아보며 오늘도 힘내봅니다.', category: 'MORNING_SALON', authorId: admin.id },
  ]

  for (const p of posts) {
    await prisma.post.create({
      data: p
    })
  }
  
  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
