import React, {  } from 'react';

const AddBlog = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        data.status = "draft"; // Default status for new blogs
        console.log("New Blog Data:", data);
        alert("Blog added successfully!");
        e.target.reset();
    };

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Add New Blog</h1>
            <div className="card bg-base-100 shadow-xl p-6">
                <form onSubmit={handleSubmit}>
                    <div className="form-control mb-4">
                        <label className="label"><span className="label-text">Blog Title</span></label>
                        <input type="text" name="title" placeholder="Title" className="input input-bordered" required />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label"><span className="label-text">Thumbnail Image</span></label>
                        <input type="file" name="thumbnail" className="file-input file-input-bordered w-full max-w-xs" />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label"><span className="label-text">Content</span></label>
                        <textarea name="content" placeholder="Blog content" className="textarea textarea-bordered h-48" required></textarea>
                    </div>
                    <div className="form-control mt-6">
                        <button type="submit" className="btn btn-primary">Create Blog</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBlog;
