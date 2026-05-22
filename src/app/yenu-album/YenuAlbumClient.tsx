'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { createPost, deletePost } from '@/actions/postActions'
import { Plus, Trash2, Image as ImageIcon, Edit, MessageCircle } from 'lucide-react'
import Link from 'next/link'

export default function YenuAlbumClient({ initialPosts }: { initialPosts: any[] }) {
  const router = useRouter()
  const { user } = useAuth()
  const [isWriting, setIsWriting] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newContent, setNewContent] = useState('')
  const [newImageUrl, setNewImageUrl] = useState('')

  const isAdmin = user?.role === 'ADMIN'

  const handleWriteClick = () => {
    if (!isAdmin) {
      alert('관리자 전용 공간입니다. 관리자로 로그인해 주세요.')
      return
    }
    setIsWriting(!isWriting)
  }

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAdmin) return
    await createPost({
      title: newTitle,
      content: newContent,
      category: 'YENU_ALBUM',
      imageUrl: newImageUrl || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=600&auto=format&fit=crop', // default placeholder
      authorId: user.id
    })
    setIsWriting(false)
    setNewTitle('')
    setNewContent('')
    setNewImageUrl('')
    router.refresh()
  }

  const handleDelete = async (id: string) => {
    if (!user) return
    if (confirm('이 사진 기록을 삭제하시겠습니까? (관리자 전용)')) {
      await deletePost(id, user.id)
      router.refresh()
    }
  }

  return (
    <div className="album-client">
      <div className="album-controls">
        <button className="btn-primary add-post-btn" onClick={handleWriteClick}>
          <Edit size={16} /> 작성하기
        </button>
      </div>

      {isWriting && isAdmin && (
        <form className="write-form glass-panel fade-in" onSubmit={handleCreatePost}>
          <input 
            type="text" 
            placeholder="제목을 입력하세요" 
            required 
            className="form-input"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <div className="image-input-wrapper">
            <ImageIcon size={18} className="input-icon" />
            <input 
              type="url" 
              placeholder="이미지 URL (선택사항 - 미입력시 기본이미지 적용)" 
              className="form-input with-icon"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
            />
          </div>
          <textarea 
            placeholder="여기에 소중한 이야기를 기록해 보세요..." 
            required 
            rows={4}
            className="form-input"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
          />
          <div className="form-actions">
            <button type="button" className="btn-outline" onClick={() => setIsWriting(false)}>취소</button>
            <button type="submit" className="btn-primary">기록 남기기</button>
          </div>
        </form>
      )}

      <div className="album-grid">
        {initialPosts.length === 0 ? (
          <div className="no-posts">아직 등록된 기록이 없습니다.</div>
        ) : (
          initialPosts.map(post => {
            const needsExpand = post.content.length > 50;

            return (
              <div key={post.id} className="album-card glass-panel fade-in">
                <Link href={`/yenu-album/${post.id}`} className="album-image-link">
                  <div className="album-image-container">
                    <img src={post.imageUrl} alt={post.title} className="album-image" />
                  </div>
                </Link>
                {isAdmin && (
                  <button 
                    className="btn-danger delete-album-btn" 
                    onClick={(e) => {
                      e.preventDefault();
                      handleDelete(post.id);
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
                <div className="album-content-wrapper">
                  <Link href={`/yenu-album/${post.id}`} className="title-link">
                    <h3 className="album-title">{post.title}</h3>
                  </Link>
                  <div className="album-desc-container">
                    <p className="album-desc">{post.content}</p>
                    {needsExpand && (
                      <Link href={`/yenu-album/${post.id}`} className="read-more">...더보기</Link>
                    )}
                  </div>
                  
                  <div className="post-divider"></div>
                  
                  <div className="album-footer">
                    <Link href={`/yenu-album/${post.id}`} className="comment-link-btn">
                      <MessageCircle size={16} /> 
                      <span>댓글 {post.comments?.length || 0}개</span>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
