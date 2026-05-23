import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import cookie from "js-cookie"

function Login() {
    return (
        <div>
            <LoginForm />
        </div>
    )
}

function LoginForm() {

    let [user, setUser] = useState({
        email: "",
        password: ""
    })

    let navigate = useNavigate();

    let handelInputChange = (e) => {
        setUser((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    let handelSubmit = async (e) => {
        e.preventDefault();

        try {
            let response = await axios.post("https://salon-project-backend.onrender.com/login", user);
            console.log(response.data);

            let role = response.data.userData.session.role;
            if (role == "Admin") {
                alert("Login Successful")
                cookie.set("token", response.data.token);
                navigate("/dashboard");

            } else {
                alert("Admin Access Only")
                navigate("/");

            }

        } catch (e) {
            alert("Invalid Details")
            navigate("/");
        }
    }




    return (
        <>
            <div className="wrapper vh-100">
                <div className="row align-items-center h-100">
                    <form className="col-lg-3 col-md-4 col-10 mx-auto text-center" onSubmit={handelSubmit}>
                        <a className="navbar-brand mx-auto mt-2 flex-fill text-center" href="./index.html" >
                            <svg version="1.1" id="logo" className="navbar-brand-img brand-md" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 120 120" xmlSpace="preserve">
                                <g>
                                    <polygon className="st0" points="78,105 15,105 24,87 87,87 	" />
                                    <polygon className="st0" points="96,69 33,69 42,51 105,51 	" />
                                    <polygon className="st0" points="78,33 15,33 24,15 87,15 	" />
                                </g>
                            </svg>
                        </a>
                        <h1 className="h6 mb-3">Sign in</h1>
                        <div className="form-group">
                            <label htmlFor="inputEmail" className="sr-only">Email address</label>
                            <input type="email" id="inputEmail" name='email' onChange={handelInputChange} value={user.email} className="form-control form-control-lg" placeholder="Email address" required autofocus />
                        </div>
                        <div className="form-group">
                            <label htmlFor="inputPassword" className="sr-only">Password</label>
                            <input type="password" id="inputPassword" name='password' onChange={handelInputChange} value={user.password} className="form-control form-control-lg" placeholder="Password" required />
                        </div>
                        <div className="checkbox mb-3">
                            <label>
                                <input type="checkbox" defaultValue="remember-me" /> Stay logged in </label>
                        </div>
                        <button className="btn btn-lg btn-primary btn-block" type="submit">Let me in</button>
                        <p className="mt-5 mb-3 text-muted">© 2020</p>
                    </form>
                </div>
            </div>

        </>
    )
}

export default Login
