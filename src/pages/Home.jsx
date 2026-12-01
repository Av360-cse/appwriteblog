import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import service from '../appwrite/configure'
import { Button, Container, PostCard } from '../components'

function Home() {
    const [posts, setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        service.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

    if (posts.length === 0) {
        return (
            <div className="w-full py-20 px-4">
                <Container>
                    <div className="max-w-2xl mx-auto text-center bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50 p-10 sm:p-14">
                        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-indigo-50 text-indigo-700 mb-4">
                            Welcome to MegaBlog
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                            {authStatus
                                ? "No stories published yet"
                                : "Discover stories, ideas, and perspectives"}
                        </h1>
                        <p className="mt-4 text-slate-500 text-base leading-relaxed">
                            {authStatus
                                ? "Start sharing your thoughts with the community by creating your first blog post."
                                : "Sign in or create an account to read full articles and publish your own stories."}
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            {authStatus ? (
                                <Link to="/add-post">
                                    <Button className="px-6 py-3">Write Your First Post</Button>
                                </Link>
                            ) : (
                                <>
                                    <Link to="/login">
                                        <Button className="px-6 py-3">Sign In to Read</Button>
                                    </Link>
                                    <Link to="/signup">
                                        <Button
                                            bgColor="bg-slate-100 hover:bg-slate-200"
                                            textColor="text-slate-800"
                                            className="px-6 py-3"
                                        >
                                            Create Account
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className="w-full py-10 sm:py-12">
            <Container>
                <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                            Editorial Feed
                        </span>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                            Latest Stories
                        </h1>
                    </div>
                    {authStatus && (
                        <Link to="/add-post">
                            <Button>+ New Story</Button>
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
