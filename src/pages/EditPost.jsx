import React, { useState, useEffect } from 'react'
import { Container, PostForm } from '../components'
import service from '../appwrite/configure'
import { useNavigate, useParams } from 'react-router-dom'

function EditPost() {
  const [post, setPosts] = useState(null)
  const { slug } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if (slug) {
      service.getPost(slug).then((post) => {
        if (post) {
          setPosts(post)
        }
      })
    } else {
      navigate('/')
    }
  }, [slug, navigate])

  return post ? (
    <div className="py-10 sm:py-12">
      <Container>
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Update
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Edit Post
          </h1>
        </div>
        <PostForm post={post} />
      </Container>
    </div>
  ) : null
}

export default EditPost
