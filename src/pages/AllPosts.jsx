import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button, Container, PostCard } from '../components'
import service from "../appwrite/configure";

function AllPosts() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    service.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents)
      }
    })
  }, [])

  return (
    <div className="py-10 sm:py-12 w-full">
      <Container>
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Archive
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              All Posts
              <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-200 text-slate-700 align-middle">
                {posts.length}
              </span>
            </h1>
          </div>
          <Link to="/add-post">
            <Button>+ Write Story</Button>
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
            <p className="text-slate-500 mb-4">No posts found yet.</p>
            <Link to="/add-post">
              <Button>Create First Post</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.$id} {...post} />
            ))}
          </div>
        )}
      </Container>
    </div>
  )
}

export default AllPosts
