import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const admin = await prisma.user.findUnique({
    where: { email: 'admin@blog.com' }
  })

  if (!admin) {
    console.error('Admin user not found')
    return
  }

  // 기존 YENU_ALBUM 포스트 삭제
  await prisma.post.deleteMany({
    where: { category: 'YENU_ALBUM' }
  })

  const posts = [
    {
      title: '포항 해병대 훈련단, 그 시절의 땀방울',
      content: '처음 입소하던 날의 긴장감, 그리고 무사히 훈련을 마치고 빨간 명찰을 달았던 그 날의 기억이 아직도 생생합니다.',
      category: 'YENU_ALBUM',
      imageUrl: '/images/marine_training.png',
      authorId: admin.id,
    },
    {
      title: '서해 최전방 백령도에서의 임무',
      content: '거친 파도와 안개 속에서도 흔들림 없이 해안을 수호했던 백령도 근무 시절. 동기들과의 끈끈한 전우애가 빛났던 곳입니다.',
      category: 'YENU_ALBUM',
      imageUrl: '/images/baengnyeongdo_coast.png',
      authorId: admin.id,
    },
    {
      title: '천자봉 행군, 한계에 도전하다',
      content: '무거운 군장을 메고 험난한 산길을 오르며 내 자신의 한계를 시험했던 천자봉 행군. 정상에서의 성취감은 잊을 수 없습니다.',
      category: 'YENU_ALBUM',
      imageUrl: '/images/mountain_march.png',
      authorId: admin.id,
    },
    {
      title: '해병대 부사관으로서의 첫 발령',
      content: '초임 부사관 시절, 수많은 후배들을 이끌며 진정한 리더십의 의미를 깨달아가던 소중한 시간들이었습니다.',
      category: 'YENU_ALBUM',
      imageUrl: '/images/nco_leadership.png',
      authorId: admin.id,
    },
    {
      title: '22년 군 생활을 마무리하며',
      content: '나의 청춘과 열정을 다 바쳤던 해병대. 이제는 새로운 계절을 맞이하기 위해 정든 군복을 잠시 벗어둡니다. 한번 해병은 영원한 해병!',
      category: 'YENU_ALBUM',
      imageUrl: '/images/marine_farewell.png',
      authorId: admin.id,
    }
  ];

  for (const post of posts) {
    await prisma.post.create({ data: post })
  }
  console.log('5 HS Story posts created successfully with local images!')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
