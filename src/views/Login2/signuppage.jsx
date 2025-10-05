import image6 from "../../Image/signup.jpg"
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signuppage() {
    const navigate = useNavigate();

    const [formstate, setformstate] = useState({
        username: '',
        email_id: '',
        password: '',
    });

    const [errorState, setErrorState] = useState({
        username_err: "",
        email_err: "",
        pass_err: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setformstate((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();

        const { username, email_id, password } = formstate;
        let errors = {
            username_err: "",
            email_err: "",
            pass_err: ""
        };

        if (username.trim() === "") {
            errors.username_err = "Name is required";
        }
        if (email_id.trim() === "") {
            errors.email_err = "Email is required";
        }
        if (password.trim() === "") {
            errors.pass_err = "Password is required";
        }

        setErrorState(errors);

        
        if (!errors.username_err && !errors.email_err && !errors.pass_err) {
            console.log("Form submitted successfully:", formstate);
            navigate("/student");
        }
    };

    return (
        <div className="logincard m-2">
            <div
                className="login-bg"
                style={{ backgroundImage: `url(${image6})` }}
            >
                <div className="d-flex flex-column justify-content-center align-items-center text-white" style={{ paddingTop: "6rem" }}>
                    <h1>Welcome!</h1>
                    <h6 className="mt-1">
                        Fill in your details below to create a new account and get started with our platform instantly
                    </h6>
                </div>

                <div className="card border-0 shadow-sm signincard p-3">
                    <div className="d-flex flex-column justify-content-center align-items-center">
                        <h5 style={{ color: "darkblue" }}>Register with</h5>

                        {/* Name */}
                        <input
                            type="text"
                            className="form-control inputfont mt-4"
                            name="username"
                            placeholder="Name"
                            value={formstate.username}
                            onChange={handleChange}
                        />
                        <p className="text-danger" style={{ fontSize: "10px" }}>
                            {errorState.username_err}
                        </p>

                        {/* Email */}
                        <input
                            type="text"
                            className="form-control inputfont"
                            name="email_id"
                            placeholder="Email"
                            value={formstate.email_id}
                            onChange={handleChange}
                        />
                        <p className="text-danger" style={{ fontSize: "10px" }}>
                            {errorState.email_err}
                        </p>

                        {/* Password */}
                        <input
                            type="password"
                            className="form-control inputfont"
                            name="password"
                            placeholder="Password"
                            value={formstate.password}
                            onChange={handleChange}
                        />
                        <p className="text-danger" style={{ fontSize: "10px" }}>
                            {errorState.pass_err}
                        </p>

                        {/* Sign Up Button */}
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="btn loginbtn signout text-white mt-4 pt-2 bg-primary w-100"
                        >
                            Sign Up
                        </button>

                        {/* Already have an account? */}
                        <p className="p-0 m-0 text-muted mt-3" style={{ fontSize: "15px" }}>
                            Already have an account?{" "}
                            <Link
                                to="/login2"
                                className="text-decoration-none"
                                style={{ color: "darkblue" }}
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
