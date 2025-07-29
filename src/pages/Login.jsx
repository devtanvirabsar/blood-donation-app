import React, { use } from 'react';
import { useForm } from 'react-hook-form';
import { NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';
import { useLocation } from 'react-router';
import Swal from 'sweetalert2';



const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { login } = use(AuthContext)
    const navigate = useNavigate();
    const location = useLocation()
    const onsubmit = (data) => {
        login(data.email, data.password)
            .then(() => {
                //
                navigate(`${location.state ? location.state : '/'}`);

            })
            .catch((error) => {
                Swal.fire({
                    icon: "error",
                    title: "wrong password...",
                    text: "Write right password!",
                    footer: '<a href="#">Why do I have this issue?</a>'
                });
                console.error("Login failed:", error);
            })
    }


    return (
        <div className="hero min-h-screen bg-base-200">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Login now!</h1>
                    <p className="py-6"></p>
                </div>
                <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
                    <form onSubmit={handleSubmit(onsubmit)} className="card-body">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input
                                {...register("email", { required: true })}
                                type="email" placeholder="email" className="input input-bordered" required />
                            {errors.email && <span className="text-red-500">This field is required</span>}
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input
                                {...register("password", { required: true })}
                                type="password" placeholder="password" className="input input-bordered" required />
                            {errors.password && <span className="text-red-500">This field is required</span>}
                            <label className="label">
                                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                            </label>
                        </div>
                        <p className='text-center mb-4'>Don't have any account? <NavLink to='/register' className='text-primary'>Ragister</NavLink></p>
                        <div className="form-control mt-6">
                            <button className="btn btn-primary">Login</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
