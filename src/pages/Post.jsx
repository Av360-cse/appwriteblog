import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import service from '../appwrite/configure';
import { Button, Container } from '../components';
import parse from "html-react-parser"
import { useSelector } from 'react-redux';

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);
    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        service.deletePost(post.$id).then((status) => {
            if (status) {
                service.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-10 sm:py-12">
            <Container>
                <article className="max-w-4xl mx-auto">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
                        >
                            ← Back to stories
                        </Link>

                        {isAuthor && (
                            <div className="flex items-center gap-2.5">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-emerald-600 hover:bg-emerald-700">
                                        Edit Post
                                    </Button>
                                </Link>
                                <Button bgColor="bg-rose-600 hover:bg-rose-700" onClick={deletePost}>
                                    Delete
                                </Button>
                            </div>
                        )}
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                        {post.title}
                    </h1>

                    <div className="w-full mb-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md">
                        <img
                            src={service.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="w-full max-h-[480px] object-cover"
                        />
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-sm">
                        <div className="browser-css">
                            {parse(post.content)}
                        </div>
                    </div>
                </article>
            </Container>
        </div>
    ) : null;
}
