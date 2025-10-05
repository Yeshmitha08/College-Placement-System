import image6 from "../../Image/signup.jpg"
import image7 from "../../Image/signin.jpg"
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Loginpage() {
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
            navigate(value);
        }
    };
    return <>
        <div className="logincard m-2">
            <div className="login-bg" style={{ backgroundImage: `url(${image7})` }}>
                <div className="d-flex flex-column justify-content-center align-items-center  text-white " style={{ paddingTop: "6rem" }}>
                    <h1>Welcome!</h1>
                    <h6 className="mt-1">Enter your credentials below to log in and continue where you left off.</h6>
                </div>
                <div className="card  border-0 shadow-sm signincard p-3">
                    <div className="d-flex flex-column justify-content-center align-items-center">
                        <h5 style={{ color: "darkblue" }}>Sign in</h5>


                        <input type="text" className="form-control inputfont mt-4" name="email_id" placeholder="Email" value={formstate?.email_id} onChange={handleChange} />

                        <p className="text-danger" style={{ fontSize: "10px" }}>{errorState?.email_err}</p>

                        <input type="password" className="form-control inputfont" name="password" placeholder="Password" value={formstate?.password} onChange={handleChange} />
                        <p className="text-danger" style={{ fontSize: "10px" }}>{errorState?.pass_err}</p>
                        {/* <Link className="ms-2 text-decoration-none" style={{ fontSize: "12px" }} >Forgot your Password?</Link> */}
                        <button type="submit" onClick={handleSubmit} className="btn loginbtn signin text-white mt-4 pt-2 bg-primary w-100"  >Sign in</button>
                        <div className="d-flex justify-content-center gap-2 mt-2">
                            <hr className="hr1" /><span className="text-muted mt-1">or</span>
                            <hr className="hr1 " />

                        </div>
                        <button type="button" onClick={() => {
                            navigate("/signup");
                        }} className="btn loginbtn signout text-white mt-4 pt-2 bg-primary w-100" >Sign Up</button>


                    </div>

                </div>
            </div>
        </div>
    </>
}