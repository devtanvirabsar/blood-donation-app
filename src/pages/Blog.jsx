import React from 'react';
import { useLoaderData } from 'react-router';
import { Link } from 'react-router-dom';
import BlogCard from '../Components/BlogCard';

const Blog = () => {
    const blogs = useLoaderData()
    
    // const [blogs, setBlogs] = useState([]);

    // useEffect(() => {
    //     fetch('/blogs.json')
    //         .then(res => res.json())
    //         .then(data => setBlogs(data));
    // }, []);

    return (
        <div className="py-12">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">Our Blog</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map(blog => <BlogCard blog={blog}></BlogCard>)}
                </div>
            </div>
        </div>
    );
};

export default Blog;
