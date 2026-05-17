import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const morningImages = [
  'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80', // Coffee & Journal
  'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=80', // Sunrise Nature
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=500&q=80', // Morning Run
  'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?auto=format&fit=crop&w=500&q=80', // Book & Tea
  'https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&w=500&q=80', // Healthy Breakfast
]

async function main() {
  const posts = await prisma.post.findMany({
    where: { 
      category: 'MORNING_SALON',
      imageUrl: null
    }
  })

  console.log(`Found ${posts.length} Morning Salon posts without images. Updating...`)

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i]
    const imageUrl = morningImages[i % morningImages.length]
    
    await prisma.post.update({
      where: { id: post.id },
      data: { imageUrl }
    })
    console.log(`Updated post: ${post.title}`)
  }

  console.log('Update complete!')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
