import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const BlogDetails = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);

    useEffect(() => {
        fetch('/blogs.json')
            .then(res => res.json())
            .then(data => {
                const foundBlog = data.find(b => b.id === id);
                setBlog(foundBlog);
            });
    }, [id]);

    if (!blog) {
        return <div className="text-center py-12">Loading...</div>;
    }

    return (
        <div className="container mx-auto py-12 px-4">
            <img src={blog.image} alt={blog.title} className="w-full h-96 object-cover mb-8 rounded-lg" />
            <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
            <p className="text-lg leading-relaxed">{blog.long_description}</p>
        </div>
    );
};

export default BlogDetails;
