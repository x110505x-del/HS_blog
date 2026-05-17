'use client'

import React, { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { createComment, updateComment, deleteComment } from '@/actions/postActions'
import { Edit2, Trash2, Check, X } from 'lucide-react'
import './CommentSection.css'

export default function CommentSection({ post, comments }: { post: any, comments: any[] }) {
  const { user } = useAuth()
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return alert('로그인이 필요합니다.')
    if (!content.trim()) return

    setIsSubmitting(true)
    await createComment({
      content,
      postId: post.id,
      authorId: user.id
    })
    setContent('')
    setIsSubmitting(false)
  }

  const handleDelete = async (commentId: string) => {
    if (confirm('댓글을 삭제하시겠습니까?')) {
      await deleteComment(commentId)
    }
  }

  const handleUpdate = async (commentId: string) => {
    if (!editContent.trim()) return
    await updateComment(commentId, { content: editContent })
    setEditingId(null)
    setEditContent('')
  }

  return (
    <div className="comment-section">
      <div className="comments-list">
        {comments.map((comment) => {
          const canEdit = user?.role === 'ADMIN' || (user && user.email === comment.author.email)
          const isEditing = editingId === comment.id

          return (
            <div key={comment.id} className="comment-item">
              <div className="comment-header">
                <span className="comment-author">{comment.author.name}</span>
                <span className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</span>
              </div>
              
              {isEditing ? (
                <div className="comment-edit-form">
                  <input 
                    type="text" 
                    className="form-input" 
                    value={editContent} 
                    onChange={e => setEditContent(e.target.value)} 
                    autoFocus
                  />
                  <div className="comment-actions">
                    <button className="icon-btn text-success" onClick={() => handleUpdate(comment.id)}><Check size={14}/></button>
                    <button className="icon-btn text-muted" onClick={() => setEditingId(null)}><X size={14}/></button>
                  </div>
                </div>
              ) : (
                <div className="comment-body">
                  <span className="comment-content">{comment.content}</span>
                  {canEdit && (
                    <div className="comment-actions">
                      <button className="icon-btn text-muted" onClick={() => {
                        setEditingId(comment.id)
                        setEditContent(comment.content)
                      }}>
                        <Edit2 size={12} />
                      </button>
                      <button className="icon-btn text-danger" onClick={() => handleDelete(comment.id)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {user ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="comment-input"
            placeholder="댓글을 남겨보세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isSubmitting}
          />
          <button type="submit" className="btn-primary comment-submit" disabled={isSubmitting || !content.trim()}>
            등록
          </button>
        </form>
      ) : (
        <div className="comment-login-prompt">
          댓글을 작성하려면 로그인이 필요합니다.
        </div>
      )}
    </div>
  )
}
