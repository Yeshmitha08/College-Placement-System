import { Link, useNavigate } from "react-router-dom"

import googleImg from "../../Image/google.svg"
import facebookImg from "../../Image/facebook.svg"
import twitterImg from "../../Image/twitter.svg"
import { useState } from "react";

export default function Login() {
    const navigate = useNavigate();
    const [formstate, setformstate] = useState({
        email_id: '',
        password: '',
    })

    const handlelogin = (e) => {
        e.preventDefault();
        console.log(formstate)
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setformstate((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    const [errorState, setErrorState] = useState({
        email_err: "",
        pass_err: ""
    })
    const handleSubmit = (e) => {
        e.preventDefault();
        const {
            email_id,
            password,
        } = formstate
        console.log(email_id, password, "hgvjh")

        let errors = {
            email_err: "",
            pass_err: ""
        };

        if (email_id.trim() === "") {
            errors.email_err = "Email is required";
        }

        if (password.trim() === "") {
            errors.pass_err = "Password is required";
        }

        setErrorState(errors);
    }
    const handleSelect = (e) => {
        const value = e.target.value;
        if (value) {
            navigate(value); // navigate to that page
        }
    };

    return <>
        <div className="row d-flex flex-column   ">
            <div className="col-12 mt-5">
                <div className="text-center mt-2">
                    <h5>College Placement System</h5>
                    <p className="text-muted p-0" style={{ fontSize: "12px" }}>Welcome back! Please sign in to continue</p>
                    {/* <p className="text-muted" style={{ fontSize: "13px" }}>Welcome back, before logging in,<br /> make sure you enter the account correctly.</p> */}
                </div>

            </div>


            <div className="col-12">

                <div className="mainlogin-body d-flex justify-content-center w-100 ">
                    <div className="card border-0 p- gap-2 mt-3" style={{ width: "25rem" }}>
                        {/* <div className="col-auto">
                            <select
                                className="form-select form-select-sm"
                                onChange={handleChange}
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select Option
                                </option>
                                <option value="/employeehist">Student</option>
                                <option value="/payslip">Admin</option>

                            </select>
                        </div> */}
                        {/* <label className="labelfont" >Login as:</label>
                        <input type="text" className="form-control inputfont" placeholder="email" /> */}

                        <label className="labelfont">Login as:</label>
                        <select
                            className="form-control inputfont"
                            defaultValue=""
                            onChange={handleSelect}
                        >
                            <option value="" disabled>
                                Select Role
                            </option>
                            <option value="/admin/adminoverview">Admin</option>
                            <option value="/student">Student</option>
                           
                        </select>




                        <label className="labelfont" >Email:</label>
                        <input type="text" className="form-control inputfont" name="email_id" placeholder="email" value={formstate?.email_id} onChange={handleChange} />

                        <p className="text-danger" style={{ fontSize: "10px" }}>{errorState?.email_err}</p>


                        <label className="labelfont" >Password:</label>
                        <input type="password" className="form-control inputfont" name="password" placeholder="Password" value={formstate?.password} onChange={handleChange} />
                        <p className="text-danger" style={{ fontSize: "10px" }}>{errorState?.pass_err}</p>


                        <Link className="ms-2 text-decoration-none" style={{ fontSize: "12px" }} >Forgot your Password?</Link>
                        <button type="submit" onClick={handleSubmit} className="btn loginbtn text-white mt-4 pt-2 bg-primary">Login in</button>




                    </div>

                </div>
            </div>
            <div className="col-12  mt-1">
                <div className="logfooter">
                    <div className="login-footer d-flex flex-column gap-4">
                        <div className="d-flex justify-content-center gap-2">
                            <hr className="hr1" /><span className="text-muted mt-1">or</span>
                            <hr className="hr1 " />

                        </div>


                        {/* <div className="d-flex justify-content-center gap-3 ">
                            <div className="socials mx-2">
                                <img src={googleImg} />

                            </div>
                            <div className="socials px-3 mx-2 ">
                                <img src={facebookImg} />

                            </div>
                            <div className="socials mx-2  ">
                                <img src={twitterImg} />

                            </div>



                        </div> */}
                        <div className="signup text-center ">
                            <p style={{ fontSize: "13px" }}>Don't have an account yet?<Link to="create" className="text-decoration-none">Sign Up</Link></p>
                        </div>
                    </div>

                </div>
            </div>
        </div>


    </>
}