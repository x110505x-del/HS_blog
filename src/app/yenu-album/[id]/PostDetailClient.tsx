'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { updatePost, deletePost } from '@/actions/postActions'
import { Trash2, Edit, ArrowLeft, Image as ImageIcon, Save, X } from 'lucide-react'
import CommentSection from '@/components/CommentSection'
import Link from 'next/link'

export default function PostDetailClient({ post }: { post: any }) {
  const router = useRouter()
  const { user } = useAuth()
  const isAdmin = user?.role === 'ADMIN'

  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(post.title)
  const [editContent, setEditContent] = useState(post.content)
  const [editImageUrl, setEditImageUrl] = useState(post.imageUrl || '')

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAdmin) return
    await updatePost(post.id, {
      title: editTitle,
      content: editContent,
      imageUrl: editImageUrl
    })
    setIsEditing(false)
    router.refresh()
  }

  const handleDelete = async () => {
    if (!user) return
    if (confirm('이 사진 기록을 삭제하시겠습니까? (관리자 전용)')) {
      await deletePost(post.id, user.id)
      router.push('/yenu-album')
    }
  }

  return (
    <div className="container post-detail-page fade-in">
      <Link href="/yenu-album" className="back-link">
        <ArrowLeft size={16} /> 사진첩으로 돌아가기
      </Link>

      <div className="post-detail-container glass-panel">
        {isEditing ? (
          <form className="edit-form fade-in" onSubmit={handleUpdate}>
            <input 
              type="text" 
              required 
              className="form-input title-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <div className="image-input-wrapper">
              <ImageIcon size={18} className="input-icon" />
              <input 
                type="url" 
                placeholder="이미지 URL" 
                className="form-input with-icon"
                value={editImageUrl}
                onChange={(e) => setEditImageUrl(e.target.value)}
              />
            </div>
            <textarea 
              required 
              rows={10}
              className="form-input content-textarea"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
            />
            <div className="form-actions">
              <button type="button" className="btn-outline" onClick={() => setIsEditing(false)}>
                <X size={16} /> 취소
              </button>
              <button type="submit" className="btn-primary">
                <Save size={16} /> 저장하기
              </button>
            </div>
          </form>
        ) : (
          <div className="post-content-view fade-in">
            <div className="detail-image-container">
              <img src={post.imageUrl} alt={post.title} className="detail-image" />
            </div>
            <div className="detail-text-container">
              <div className="detail-header">
                <h1 className="detail-title">{post.title}</h1>
                {isAdmin && (
                  <div className="detail-actions">
                    <button className="btn-outline icon-btn" onClick={() => setIsEditing(true)}>
                      <Edit size={16} /> 수정
                    </button>
                    <button className="btn-danger icon-btn" onClick={handleDelete}>
                      <Trash2 size={16} /> 삭제
                    </button>
                  </div>
                )}
              </div>
              <p className="detail-date">{new Date(post.createdAt).toLocaleDateString()}</p>
              <div className="detail-body">
                {post.content.split('\n').map((line: string, i: number) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="post-divider"></div>
        
        <div className="detail-comments">
          <h3>댓글 남기기</h3>
          <CommentSection post={post} comments={post.comments} />
        </div>
      </div>
    </div>
  )
}
