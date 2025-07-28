import { createBrowserRouter } from "react-router";
import MainLayout from "../pages/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Registration from "../pages/Registration";
import Blog from "../pages/Blog";
import BlogDetails from "../pages/BlogDetails";
import DashboardLayout from "../Layouts/DashboardLayout";
import Profile from "../pages/Profile";
import DonorDashboardHome from "../pages/DonorDashboardHome";
import MyDonationRequests from "../pages/MyDonationRequests";
import CreateDonationRequest from "../pages/CreateDonationRequest";
import AdminDashboardHome from "../pages/AdminDashboardHome";
import AllUsers from "../pages/AllUsers";
import ContentManagement from "../pages/ContentManagement";
import AddBlog from "../pages/AddBlog";
import DashboardHome from "../pages/DashboardHome";
import PrivateRoute from '../AuthProvider/PrivateRoute'
import UpdateRequest from "../Components/UpdateRequest";
import Loading from "../Components/Loading";
import RequestDetailes from "../pages/RequestDetails";
import AllDonationReq from "../Components/AllDonationReq";
import DonationRequests from "../pages/DonationRequests";
import EditBlog from "../Components/EditBlog";


// https://github.com/Programming-Hero-Web-Course4/b11a12-client-side-devtanvirabsar.git
const route = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/login',
                Component: Login
            },
            {
                path: '/register',
                Component: Registration
            },
            {
                path: '/donation-requests',
                loader: ()=> fetch('http://localhost:5000/donationRequests'),
                Component: DonationRequests
            },
            {
                path: '/donation-requests/Detailes/:id',
                loader: ({params}) => fetch(`http://localhost:5000/donation-reqest/${params.id}`),
                element: <PrivateRoute><RequestDetailes></RequestDetailes></PrivateRoute>,
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: '/blogs',
                loader: ()=> fetch('http://localhost:5000/blogs'),
                Component: Blog
            },
            {
                path: '/blog/:id',
                loader: ({params}) => fetch(`http://localhost:5000/blogs/${params.id}`),
                Component: BlogDetails
            }
        ]
    },
    {
        path: '/dashboard',
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        children: [
            {
                index: true,
                loader: ()=> fetch('http://localhost:5000/donationRequests'),
                Component: DashboardHome
            },
            {
                path: 'profile',
                Component: Profile
            },
            
            {
                path: 'all-users',
                Component: AllUsers
            },
            {
                path: 'all-blood-donation-request',
                Component: AllDonationReq // Admin has same view as donor for this
            },
            {
                path: 'content-management',
                Component: ContentManagement
            },
            {
                path: 'content-management/add-blog',
                Component: AddBlog
            },
            {
                path: 'content-management/edit-blog/:id',
                Component: EditBlog
            },
            {
                path: 'create-donation-request',
                Component: CreateDonationRequest
            },
            {
                path: 'my-donation-requests',
                Component: MyDonationRequests
            },
            {
                path: 'update-donation-request/:id',
                loader: ({params}) => fetch(`http://localhost:5000/donation-reqest/${params.id}`),
                Component: UpdateRequest,
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: 'request-details/:id',
                loader: ({params}) => fetch(`http://localhost:5000/donation-reqest/${params.id}`),
                Component: RequestDetailes
            }
        ]
    }
])

export default route;