import { useQuery, useQueryClient } from '@tanstack/react-query';
import React, { use, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../Components/Loading';
import axios from 'axios';
import ManageBlogCard from '../Components/ManageBlogCard';
import Swal from 'sweetalert2';
import { AuthContext } from '../AuthProvider/AuthProvider';

const ContentManagement = () => {
    const [mainuser, setMainUser] = useState({})
    const {user} = use(AuthContext)
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');

    const queryClient = useQueryClient();

    const { data: blogs = [], isLoading } = useQuery({
        queryKey: ['blogs'],
        queryFn: async () => {
            const res = await axios.get('https://assignment-12-server-six-dusky.vercel.app/blogs');
            return res.data
        }
    })

    
    useEffect(()=>{
        axios.get(`https://assignment-12-server-six-dusky.vercel.app/user?email=${user?.email}`)
        .then(res => {
            setMainUser(res.data.role);
        })
    },[user])

    

    useEffect(() => {
        if (filterStatus === 'all') {
            setFilteredBlogs(blogs);
        } else {
            setFilteredBlogs(blogs.filter(blog => blog.status === filterStatus));
        }
    }, [blogs, filterStatus]);

    const handlePublish = async (id) => {
        const res = await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-post?status=publish&id=${id}`)
        if (res.data.acknowledged) {
            Swal.fire({
                title: "Blog updated successfully!",
                icon: "success",
                draggable: true
            })
        }
        queryClient.invalidateQueries(['blogs']);

    };

    const handleUnpublish = async (id) => {
        const res = await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-post?status=draft&id=${id}`)
        if (res.data.acknowledged) {
            Swal.fire({
                title: "Blog updated successfully!",
                icon: "success",
                draggable: true
            })
        }
        queryClient.invalidateQueries(['blogs']);
    };

    const handleDelete = async(id) => {
         const res = await axios.delete(`https://assignment-12-server-six-dusky.vercel.app/delete/blog/${id}`)
        //  console.log(res.data);
        if (res.data.acknowledged) {
            Swal.fire({
                title: "Blog updated successfully!",
                icon: "success",
                draggable: true
            })
        }
        queryClient.invalidateQueries(['blogs']);
        

    };

    if (isLoading) return <Loading></Loading>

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
                    <option value="publish">Published</option>
                    <option value="draft">Draft</option>
                </select>
            </div>

            {filteredBlogs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredBlogs.map(blog => <ManageBlogCard
                        key={blog._id}
                        blog={blog}
                        handlePublish={handlePublish}
                        handleUnpublish={handleUnpublish}
                        handleDelete={handleDelete}
                        role={mainuser}
                    ></ManageBlogCard>)}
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
