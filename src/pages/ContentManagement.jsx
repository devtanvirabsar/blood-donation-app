import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ContentManagement = () => {
    const [blogs, setBlogs] = useState([]);
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        fetch('/blogs.json') // Using the same fake blogs data
            .then(res => res.json())
            .then(data => {
                setBlogs(data);
                setFilteredBlogs(data);
            });
    }, []);

    useEffect(() => {
        if (filterStatus === 'all') {
            setFilteredBlogs(blogs);
        } else {
            setFilteredBlogs(blogs.filter(blog => blog.status === filterStatus));
        }
    }, [filterStatus, blogs]);

    const handlePublish = (id) => {
        console.log(`Blog ${id} published`);
        // In a real app, update status in backend
        setBlogs(prevBlogs => prevBlogs.map(blog =>
            blog.id === id ? { ...blog, status: 'published' } : blog
        ));
    };

    const handleUnpublish = (id) => {
        console.log(`Blog ${id} unpublished`);
        // In a real app, update status in backend
        setBlogs(prevBlogs => prevBlogs.map(blog =>
            blog.id === id ? { ...blog, status: 'draft' } : blog
        ));
    };

    const handleDelete = (id) => {
        console.log(`Blog ${id} deleted`);
        // In a real app, delete from backend
        setBlogs(prevBlogs => prevBlogs.filter(blog => blog.id !== id));
    };

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Content Management</h1>
                <Link to="/dashboard/content-management/add-blog" className="btn btn-primary">Add Blog</Link>
            </div>

            <div className="mb-4">
                <label htmlFor="filterStatus" className="label-text mr-2">Filter by Status:</label>
                <select
                    id="filterStatus"
                    className="select select-bordered"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                </select>
            </div>

            {filteredBlogs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredBlogs.map(blog => (
                        <div key={blog.id} className="card bg-base-100 shadow-xl">
                            <figure><img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" /></figure>
                            <div className="card-body">
                                <h2 className="card-title">{blog.title}</h2>
                                <p>Status: {blog.status}</p>
                                <div className="card-actions justify-end mt-4">
                                    {blog.status === 'draft' ? (
                                        <button onClick={() => handlePublish(blog.id)} className="btn btn-sm btn-success">Publish</button>
                                    ) : (
                                        <button onClick={() => handleUnpublish(blog.id)} className="btn btn-sm btn-warning">Unpublish</button>
                                    )}
                                    <button onClick={() => handleDelete(blog.id)} className="btn btn-sm btn-error">Delete</button>
                                    {/* Optional: Edit button */}
                                    <Link to={`/dashboard/content-management/edit-blog/${blog.id}`} className="btn btn-sm btn-info">Edit</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="alert alert-info">
                    No blogs found for the selected filter.
                </div>
            )}
        </div>
    );
};

export default ContentManagement;
