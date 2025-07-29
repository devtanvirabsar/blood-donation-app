import React  from 'react';
import Loading from '../Components/Loading';
import { NavLink, useLoaderData } from 'react-router';
import HtmlRender from '../Components/HtmlRender';

const BlogDetails = () => {
    const blog = useLoaderData()
    
    if (!blog) {
        return <Loading></Loading>
    }

    return (
        <div className="container mx-auto py-12 px-4">
            <img src={blog.thumbnail} alt={blog.title} className="w-full h-96 object-cover mb-8 rounded-lg" />
            <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
            <HtmlRender content={blog.content}></HtmlRender>
            {/* <p className="text-lg leading-relaxed">{blog.content}</p> */}

            <NavLink to={'/blogs'} className={'btn btn-accent mt-5'}>Back to blog page</NavLink>
        </div>
    );
};

export default BlogDetails;
