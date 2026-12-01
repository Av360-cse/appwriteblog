import React from 'react'
import { Container, PostForm } from '../components'

function AddPost() {
  return (
    <div className="py-10 sm:py-12">
      <Container>
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Create
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Write a New Post
          </h1>
        </div>
        <PostForm />
      </Container>
    </div>
  )
}

export default AddPost
