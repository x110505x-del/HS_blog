'use client'

import React, { useEffect, useState } from 'react'
import './NewsTicker.css'

export default function NewsTicker() {
  const [tickerData, setTickerData] = useState<{ weather: string; news: string[] } | null>(null)

  useEffect(() => {
    const fetchTickerData = async () => {
      try {
        const res = await fetch('/api/ticker')
        const data = await res.json()
        setTickerData(data)
      } catch (err) {
        console.error("Failed to load ticker data", err)
      }
    }
    fetchTickerData()
  }, [])

  if (!tickerData) return null

  // Create a combined array of items to scroll
  const items = [
    <span key="weather" className="ticker-weather">{tickerData.weather}</span>,
    <span key="sep-w" className="ticker-separator">•</span>,
    <span key="news-title" className="ticker-news-title">🔥 실시간 10대 뉴스</span>,
    <span key="sep-t" className="ticker-separator">•</span>,
    ...tickerData.news.flatMap((n, i) => [
      <span key={`news-${i}`} className="ticker-news">
        <span className="ticker-badge">{i + 1}</span> {n}
      </span>,
      <span key={`sep-${i}`} className="ticker-separator">•</span>
    ])
  ]

  return (
    <div className="news-ticker-container">
      <div className="news-ticker-label">LIVE NEWS</div>
      <div className="news-ticker-scroller">
        <div className="news-ticker-content">
          <div className="ticker-block">{items}</div>
          <div className="ticker-block">{items}</div>
        </div>
      </div>
    </div>
  )
}
