'use client'

import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { createPost, deletePost } from '@/actions/postActions'
import { Search, Plus, Trash2, Edit, Image as ImageIcon, Upload } from 'lucide-react'
import CommentSection from '@/components/CommentSection'

export default function MorningSalonClient({ initialPosts }: { initialPosts: any[] }) {
  const router = useRouter()
  const { user } = useAuth()
  const [filterType, setFilterType] = useState('title') // 'title' or 'author'
  const [searchQuery, setSearchQuery] = useState('')
  const [isWriting, setIsWriting] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newContent, setNewContent] = useState('')
  const [newImageUrl, setNewImageUrl] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredPosts = initialPosts.filter(post => {
    if (!searchQuery) return true
    if (filterType === 'title') {
      return post.title.toLowerCase().includes(searchQuery.toLowerCase())
    } else {
      return post.author.name?.toLowerCase().includes(searchQuery.toLowerCase())
    }
  })

  const handleWriteClick = () => {
    if (!user) {
      alert('로그인이 필요합니다. 우측 상단에서 로그인해 주세요.')
      return
    }
    setIsWriting(!isWriting)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      if (!res.ok) throw new Error('Upload failed')
      const data = await res.json()
      setNewImageUrl(data.url)
    } catch (err) {
      console.error(err)
      alert('이미지 업로드에 실패했습니다.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    await createPost({
      title: newTitle,
      content: newContent,
      category: 'MORNING_SALON',
      imageUrl: newImageUrl,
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
    if (confirm('정말로 이 포스트를 삭제하시겠습니까? (관리자 전용)')) {
      await deletePost(id, user.id)
      router.refresh()
    }
  }

  return (
    <div className="salon-client">
      <div className="salon-controls">
        <div className="search-bar">
          <select 
            className="filter-select" 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="title">제목</option>
            <option value="author">작성자</option>
          </select>
          <div className="search-input-wrapper">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="검색어를 입력하세요..." 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <button className="btn-primary add-post-btn" onClick={handleWriteClick}>
          <Edit size={16} /> 작성하기
        </button>
      </div>

      {isWriting && user && (
        <form className="write-form glass-panel fade-in" onSubmit={handleCreatePost}>
          <input 
            type="text" 
            placeholder="제목을 입력하세요" 
            required 
            className="form-input"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <div className="upload-section">
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
            <button 
              type="button" 
              className="btn-outline upload-btn" 
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
            >
              <Upload size={16} /> {isUploading ? '업로드 중...' : '기기에서 이미지 선택'}
            </button>
            <div className="image-input-wrapper flex-1">
              <ImageIcon size={18} className="input-icon" />
              <input 
                type="url" 
                placeholder="또는 이미지 URL 직접 입력" 
                className="form-input with-icon"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
              />
            </div>
          </div>
          {newImageUrl && (
            <div className="preview-image-container">
              <img src={newImageUrl} alt="Preview" className="preview-image" />
              <button type="button" className="btn-danger remove-preview-btn" onClick={() => setNewImageUrl('')}>삭제</button>
            </div>
          )}
          <textarea 
            placeholder="오늘 아침의 성공 기록을 공유해주세요!" 
            required 
            rows={5}
            className="form-input"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
          />
          <div className="form-actions">
            <button type="button" className="btn-outline" onClick={() => setIsWriting(false)}>취소</button>
            <button type="submit" className="btn-primary" disabled={isUploading}>등록하기</button>
          </div>
        </form>
      )}

      <div className="posts-list">
        {filteredPosts.length === 0 ? (
          <div className="no-posts">검색 결과가 없습니다.</div>
        ) : (
          filteredPosts.map(post => (
            <div key={post.id} className="post-card glass-panel fade-in">
              <div className="post-main-content">
                <div className="post-text-content">
                  <div className="post-header">
                    <h3 className="post-title">{post.title}</h3>
                    {user?.role === 'ADMIN' && (
                      <button className="btn-danger icon-btn" onClick={() => handleDelete(post.id)}>
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <div className="post-meta">
                    <span className="post-author">{post.author.name}</span>
                    <span className="post-date">{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="post-content">{post.content}</p>
                </div>
                
                {post.imageUrl && (
                  <div className="post-thumbnail-container">
                    <img src={post.imageUrl} alt={post.title} className="post-thumbnail" />
                  </div>
                )}
              </div>
              
              <div className="post-divider"></div>
              
              <CommentSection post={post} comments={post.comments} />
            </div>
          ))
        )}
      </div>
    </div>
  )
}
