import { NextResponse } from 'next/server'

const CITIES = [
  { name: '서울', lat: 37.5665, lon: 126.9780 },
  { name: '부산', lat: 35.1796, lon: 129.0756 },
  { name: '대구', lat: 35.8714, lon: 128.6014 },
  { name: '광주', lat: 35.1595, lon: 126.8526 },
  { name: '대전', lat: 36.3504, lon: 127.3845 },
  { name: '제주', lat: 33.4996, lon: 126.5312 },
]

export async function GET() {
  try {
    // 1. Fetch Weather (Multiple Cities)
    let weatherStr = "현재 날씨 정보 없음"
    try {
      const weatherPromises = CITIES.map(async city => {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`, { next: { revalidate: 1800 } })
        if (res.ok) {
          const data = await res.json()
          return `${city.name} ${data.current_weather.temperature}°C`
        }
        return null
      })
      
      const weatherResults = await Promise.all(weatherPromises)
      const validWeather = weatherResults.filter(Boolean)
      if (validWeather.length > 0) {
        weatherStr = `🌤️ 전국 주요 도시 기온: ${validWeather.join(' / ')}`
      }
    } catch (e) {
      console.error("Weather fetch error", e)
    }

    // 2. Fetch Yonhap News via Google News RSS
    let headlines: string[] = []
    try {
      const newsRes = await fetch('https://news.google.com/rss/search?q=source:연합뉴스&hl=ko&gl=KR&ceid=KR:ko', { next: { revalidate: 1800 } })
      if (newsRes.ok) {
        const xmlText = await newsRes.text()
        const items = xmlText.split('<item>')
        items.shift() // remove channel header
        
        headlines = items.map(item => {
          const match = item.match(/<title>(.*?)<\/title>/)
          if (match) {
            let title = match[1].replace(' - 연합뉴스', '')
            title = title.replace(/<!\[CDATA\[(.*?)\]\]>/, '$1')
            return title.trim()
          }
          return null
        }).filter(Boolean).slice(0, 10) as string[]
      }
    } catch (e) {
      console.error("News fetch error", e)
    }

    return NextResponse.json({
      weather: weatherStr,
      news: headlines.length > 0 ? headlines : ["최신 속보를 불러올 수 없습니다."]
    })
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
