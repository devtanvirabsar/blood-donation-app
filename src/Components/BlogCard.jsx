import React from 'react';
import { Link } from 'react-router';

const BlogCard = ({blog}) => {
    console.log(blog);
    return (
        <div className="card bg-base-100 shadow-xl">
            <figure><img src={blog.thumbnail} alt={blog.title} className="w-full h-48 object-cover" /></figure>
            <div className="card-body">
                <h2 className="card-title">{blog.title}</h2>
                <p>{blog.short_description}</p>
                <div className="card-actions justify-end">
                    <Link to={`/blog/${blog._id}`} className="btn btn-primary">Read More</Link>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;