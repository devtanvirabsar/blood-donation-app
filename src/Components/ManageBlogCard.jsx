import React from 'react';
import { Link } from 'react-router';

const ManageBlogCard = ({handlePublish,blog,handleUnpublish,handleDelete}) => {
    return (
        <div className="card bg-base-100 shadow-xl">
            <figure><img src={blog.thumbnail} alt={blog.title} className="w-full h-48 object-cover" /></figure>
            <div className="card-body">
                <h2 className="card-title">{blog.title}</h2>
                <p>Status: {blog.status}</p>
                <div className="card-actions justify-end mt-4">
                    {blog.status === 'draft' ? (
                        <button onClick={() => handlePublish(blog._id)} className="btn btn-sm btn-success">Publish</button>
                    ) : (
                        <button onClick={() => handleUnpublish(blog._id)} className="btn btn-sm btn-warning">Unpublish</button>
                    )}
                    <button onClick={() => handleDelete(blog._id)} className="btn btn-sm btn-error">Delete</button>
                    {/* Optional: Edit button */}
                    <Link to={`/dashboard/content-management/edit-blog/${blog._id}`} className="btn btn-sm btn-info">Edit</Link>
                </div>
            </div>
        </div>
    );
};

export default ManageBlogCard;