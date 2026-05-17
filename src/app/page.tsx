import './page.css'
import Link from 'next/link'
import { User, Sun, Image as ImageIcon, Mail } from 'lucide-react'
import { FiInstagram, FiFacebook } from 'react-icons/fi'

import NewsTicker from '@/components/NewsTicker'

export default function Home() {
  return (
    <div className="home-container container fade-in">
      <section className="hero-section">
        <h1 className="hero-title">
          <span className="gradient-text">HS, The Second Season</span>
        </h1>
        <p className="hero-subtitle">
          내가 시작한 오늘이 가장 좋은 때
        </p>

        <div className="nav-cards-container">
          <Link href="/about" className="nav-card glass-panel">
            <div className="card-icon"><User size={32} /></div>
            <h2 className="card-title">나의 소개</h2>
            <p className="card-desc">Who am I?</p>
          </Link>

          <Link href="/yenu-album" className="nav-card glass-panel">
            <div className="card-icon"><ImageIcon size={32} /></div>
            <h2 className="card-title">HS's Story</h2>
            <p className="card-desc">그동안의 삶을 기록중인 Photo Note.</p>
          </Link>

          <Link href="/morning-salon" className="nav-card glass-panel">
            <div className="card-icon"><Sun size={32} /></div>
            <h2 className="card-title">Morning Salon</h2>
            <p className="card-desc">스스로를 일으킨 그대의 기록을 공유하는 챌린지 게시판</p>
          </Link>
        </div>

        <NewsTicker />

        <div className="contact-footer">
          <div className="contact-links">
            <a href="https://instagram.com/hs_second_season" target="_blank" rel="noopener noreferrer" className="contact-item">
              <FiInstagram size={18} />
              <span>@hs_second_season</span>
            </a>
            <a href="https://facebook.com/hs_second_season" target="_blank" rel="noopener noreferrer" className="contact-item">
              <FiFacebook size={18} />
              <span>@hs_second_season</span>
            </a>
            <a href="mailto:hsss@gmail.com" className="contact-item">
              <Mail size={18} />
              <span>hsss@gmail.com</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
