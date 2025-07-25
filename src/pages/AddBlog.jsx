
import axios from 'axios';
import React, { useState } from 'react';

// const url = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_blog_img_key}`


const AddBlog = () => {
const [image, setImage] = useState('')


    const handelImg = async (e) => {
       const file = e.target.files[0];
        const formdata = new FormData();
        formdata.append('image', file);
        const url = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_blog_img_key}`
        await axios.post(url, formdata)
            .then(res => {
                console.log(res)
                setImage(res.data.data.url);
              
                if (res.data.success) {
                    console.log('Image uploaded ');
                } else {
                    console.error('Image upload failed:', res.data.message);
                }
            })
            .catch(err => {
                console.error('Error uploading image:', err);
            });
    }
    console.log(image);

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
                        <input type="file" onChange={handelImg} name="thumbnail" className="file-input file-input-bordered w-full max-w-xs" required />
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
