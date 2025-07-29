
import axios from 'axios';
import React, { useState } from 'react';
import Swal from 'sweetalert2';
import Editor from '../Components/Editor';
import HtmlRender from '../Components/HtmlRender';




const AddBlog = () => {
    const [image, setImage] = useState('')
    const [blogDescription, setBlogDescription] = useState('');

    const handelImg = async (e) => {
        const file = e.target.files[0];
        const formdata = new FormData();
        formdata.append('file', file);
        formdata.append('upload_preset', 'regester-img')
        formdata.append('cloud_name', 'dcc3yu4ae')


        try {
            const res = await axios.post(`https://api.cloudinary.com/v1_1/dcc3yu4ae/image/upload`, formdata)
            // console.log(res);
            if (res.data.secure_url) {
                setImage(res.data.secure_url); // Use secure_url
                // console.log('Image uploaded:', res.data.secure_url);
            } else {
                console.error('Image upload failed:', res.data);
            }
        } catch (err) {
            console.log(err);
        }

    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        data.thumbnail = image;
        data.status = "draft";
        data.content = blogDescription // Default status for new blogs

        const res = await axios.post(`https://assignment-12-server-six-dusky.vercel.app/addblog`, data)
        if (res.data.acknowledged) {
            Swal.fire({
                title: "Blog posted successfully!",
                icon: "success",
                draggable: true
            });
            e.target.reset();
        }

    };


    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Add New Blog</h1>
            {/* <HtmlRender content={blogDescription} /> */}
            <div className="card bg-base-100 shadow-xl p-6">
                <form onSubmit={handleSubmit}>
                    <div className="form-control mb-4">
                        <label className="label"><span className="label-text">Blog Title</span></label>
                        <input type="text" name="title" placeholder="Title" className="input input-bordered"  />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label"><span className="label-text">Thumbnail Image</span></label>
                        <input type="file" onChange={handelImg} name="thumbnail" className="file-input file-input-bordered w-full max-w-xs"  />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label"><span className="label-text">Content</span></label>
                        {/* <textarea name="content" placeholder="Blog content" className="textarea textarea-bordered h-48" required></textarea> */}
                        <Editor content={blogDescription} setContent={setBlogDescription}></Editor>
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
