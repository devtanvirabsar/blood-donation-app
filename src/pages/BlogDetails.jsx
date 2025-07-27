import React  from 'react';
import Loading from '../Components/Loading';
import { useLoaderData } from 'react-router';

const BlogDetails = () => {
    const blog = useLoaderData()
    console.log(blog);
    if (!blog) {
        return <Loading></Loading>
    }

    return (
        <div className="container mx-auto py-12 px-4">
            <img src={blog.thumbnail} alt={blog.title} className="w-full h-96 object-cover mb-8 rounded-lg" />
            <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
            <p className="text-lg leading-relaxed">{blog.content}</p>
        </div>
    );
};

export default BlogDetails;
