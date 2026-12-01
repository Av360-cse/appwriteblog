import React, { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Input, RTE, Select } from "..";
import service from "../../appwrite/configure.js"
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function PostForm({ post }) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        control,
        getValues,
        formState: { errors },
    } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const submit = async (data) => {
        setError("");
        setSubmitting(true);
        try {
            if (post) {
                const file = data.image?.[0] ? await service.uploadFile(data.image[0]) : null;
                if (file) {
                    service.deleteFile(post.featuredImage);
                }
                const dbPost = await service.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? file.$id : post.featuredImage,
                });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            } else {
                if (!userData?.$id) {
                    setError("User session not found. Please log out and log in again.");
                    return;
                }
                if (!data.image?.[0]) {
                    setError("Please select a featured image.");
                    return;
                }

                const file = await service.uploadFile(data.image[0]);

                if (file) {
                    const fileId = file.$id;
                    data.featuredImage = fileId;
                    const dbPost = await service.createPost({ ...data, userId: userData.$id });

                    if (dbPost) {
                        navigate(`/post/${dbPost.$id}`);
                    }
                }
            }
        } catch (err) {
            console.error("PostForm submit error:", err);
            setError(err?.message || "Failed to save post. Check console for details.");
        } finally {
            setSubmitting(false);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s+/g, "-")
                .replace(/^-+|-+$/g, "")
                .slice(0, 36);

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)} className="space-y-6">
            {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700 font-medium">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
                    <div>
                        <Input
                            label="Title"
                            placeholder="Give your story a compelling title..."
                            {...register("title", { required: "Title is required" })}
                        />
                        {errors.title && (
                            <p className="text-rose-600 text-xs font-medium mt-1.5">{errors.title.message}</p>
                        )}
                    </div>

                    <div>
                        <Input
                            label="Slug"
                            placeholder="url-friendly-slug"
                            {...register("slug", { required: "Slug is required" })}
                            onInput={(e) => {
                                setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                            }}
                        />
                        {errors.slug && (
                            <p className="text-rose-600 text-xs font-medium mt-1.5">{errors.slug.message}</p>
                        )}
                    </div>

                    <RTE
                        label="Content"
                        name="content"
                        control={control}
                        defaultValue={getValues("content")}
                    />
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
                    <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                        Publish Settings
                    </h3>

                    <div>
                        <Input
                            label="Featured Image"
                            type="file"
                            accept="image/png, image/jpg, image/jpeg, image/gif"
                            {...register("image", { required: !post ? "Featured image is required" : false })}
                        />
                        {errors.image && (
                            <p className="text-rose-600 text-xs font-medium mt-1.5">{errors.image.message}</p>
                        )}
                    </div>

                    {post && (
                        <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                            <img
                                src={service.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                className="w-full h-44 object-cover"
                            />
                        </div>
                    )}

                    <Select
                        options={["active", "inactive"]}
                        label="Status"
                        {...register("status", { required: "Status is required" })}
                    />

                    <Button
                        type="submit"
                        disabled={submitting}
                        bgColor={post ? "bg-emerald-600 hover:bg-emerald-700" : "bg-indigo-600 hover:bg-indigo-700"}
                        className="w-full py-3"
                    >
                        {submitting
                            ? post ? "Updating Post..." : "Publishing..."
                            : post ? "Update Post" : "Publish Post"}
                    </Button>
                </div>
            </div>
        </form>
    );
}
