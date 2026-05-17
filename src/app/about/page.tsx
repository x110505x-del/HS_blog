import './about.css'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="container fade-in">
      <div className="about-header">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} /> 홈으로 돌아가기
        </Link>
      </div>
      <div className="about-content glass-panel">
        <h1 className="about-title gradient-text">나의 소개</h1>
        <div className="about-text">
          <p>
            해병대에서 22년째 복무 중 현재 육아휴직 중<br/>
            아이들에게 온전히 엄마로서 집중하며, <br/>
            전역 후 두번째 인생을 어떻게 살아갈지 고민하며 공부하는 중
          </p>
        </div>
      </div>
    </div>
  )
}
