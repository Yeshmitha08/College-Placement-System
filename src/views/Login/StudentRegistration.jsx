import { Link, useNavigate } from "react-router-dom"
import Login from "./LoginLayout"
import googleImg from "../../Image/google.svg"
import facebookImg from "../../Image/facebook.svg"
import twitterImg from "../../Image/twitter.svg"
import { useEffect, useState } from "react"

export default function StudentRegistration() {
     const navigate = useNavigate();
     const [formstate, setformstate] = useState({
          registerno: "",
          studentname: "",
          department: "",
          phoneno: "",
          email: "",
          password: "",
          confirm_password: ""
     })
     const [errorState, setErrorState] = useState({
          regno_err: "",
          studentname_err: "",
          department_err: "",
          phoneno_err: "",
          email_err: "",
          password_err: "",
          confirmpass_err: ""


     });

     useEffect(() => {
          console.log(formstate, "cxzxzcz")
     }, [formstate])

     const handleChange = (e) => {
          e.preventDefault();
          let { name, value } = e.target;
          if (name === 'phoneno') {
               value = value.replace(/[^0-9]/g, '')
          }
          if (name === 'registerno') {
               value = value.toUpperCase();
          }
          setformstate((prev) => ({
               ...prev,
               [name]: value
          }));

     };

     const handleSubmit = () => {
          const { registerno,
               studentname,
               department,
               phoneno,
               email,
               password,
               confirm_password } = formstate;

          let errors = {
               regno_err: "",
               studentname_err: "",
               department_err: "",
               phoneno_err: "",
               email_err: "",
               password_err:"",
               confirmpass_err:""
    };

          if (registerno === "") {
               errors.regno_err= "Reg no is required"
          }
          if (studentname === "") {
               errors.studentname_err= "Student Name is required"
          }
          if (department === "") {
               errors.department_err= "Department is required"
               
          }
          if (phoneno === "") {
               errors.phoneno_err= "Phone no is required"
             
          }
          if (email === "") {
               errors.email_err= "Email is required"
          }
          if (password === "") {
               errors.password_err= "Password is required"
               
          }
          if (confirm_password === "") {
               errors.confirmpass_err= "Confirm is required"
               
          }

          setErrorState(errors)

     }

     return <>
          <div className="row vh-100 overflow-auto">
               <div className="col-12 mt-4">
                    <div className="text-center">
                         <h3>Create new account</h3>
                         <p className="text-muted" style={{ fontSize: "13px" }}>Welcome, please enter your detail. </p>
                    </div>

               </div>
               <div className="col-12 d-flex justify-content-center mt-4">
                    <div className="card border-0 p-2 gap-1 d-flex" style={{ width: "23rem" }}>
                         <label className="labelfont" >Register Number :</label>
                         <input type="text" className="form-control inputfont" name="registerno" onChange={handleChange} value={formstate?.registerno} placeholder="Enter your Register number" />
                         <p className="text-danger" style={{ fontSize: "12px" }}>{errorState?.regno_err}</p>



                         <label className="labelfont" >Student Name:</label>
                         <input type="text" className="form-control inputfont" name="studentname" onChange={handleChange} value={formstate?.studentname} placeholder="Enter Student Name" />
                         <p className="text-danger" style={{ fontSize: "12px" }}>{errorState?.studentname_err}</p>


                         <label className="labelfont" >Department:</label>
                         <input type="text" className="form-control inputfont" name="department" onChange={handleChange} value={formstate?.department} placeholder="Enter Department" />
                         <p className="text-danger" style={{ fontSize: "12px" }}>{errorState?.department_err}</p>

                         <label className="labelfont" >Phone Number:</label>
                         <input type="text" className="form-control inputfont" name="phoneno" onChange={handleChange} value={formstate?.phoneno} placeholder="Enter Phone Number" />
                         <p className="text-danger" style={{ fontSize: "12px" }}>{errorState?.phoneno_err}</p>

                         <label className="labelfont" >Email:</label>
                         <input type="email" className="form-control inputfont" name="email" value={formstate?.email} onChange={handleChange} placeholder="Enter Email" />
                         <p className="text-danger" style={{ fontSize: "12px" }}>{errorState?.email_err}</p>


                         <label className="labelfont" >Create Password:</label>
                         <input type="password" className="form-control inputfont" placeholder="Create Password" name="password" onChange={handleChange} value={formstate?.password} />
                         <p className="text-danger" style={{ fontSize: "12px" }}>{errorState?.password_err}</p>

                         <label className="labelfont" >Confirm Password:</label>
                         <input type="password" className="form-control inputfont" placeholder="Confirm Password" name="confirm_password" onChange={handleChange} value={formstate?.confirm_password} />
                         <p className="text-danger" style={{ fontSize: "12px" }}>{errorState?.confirmpass_err}</p>


                         <p className="text-center" style={{ fontSize: "12px" }}>I hereby agree to all the contents of the <a className="text-decoration-none" href="#">Terms of use</a> and <a className="text-decoration-none" href="#">Privacy Policy</a> </p>
                         <button type="button" className="btn loginbtn text-white bg-primary" onClick={handleSubmit}>Sign Up</button>

                    </div>

               </div>
               <div className="col-12 mt-1">
                    <div className="logfooter">
                         <div className="login-footer d-flex flex-column gap-3">
                              <div className="d-flex justify-content-center gap-2">
                                   <hr className="hr1" /><span className="text-muted mt-1">or</span>
                                   <hr className="hr1 " />  

                              </div>


                              {/* <div className="d-flex justify-content-center gap-3">
                                   <div className="socials mx-2">
                                        <img src={googleImg} />

                                   </div>
                                   <div className="socials px-3 mx-2">
                                        <img src={facebookImg} />

                                   </div>
                                   <div className="socials mx-2  ">
                                        <img src={twitterImg} />

                                   </div>



                              </div> */}
                              <div className="signup text-center ">
                                   <p style={{ fontSize: "13px" }}>Already have an account?<Link to="/" className="text-decoration-none">Sign In</Link></p>
                              </div>
                         </div>

                    </div>
               </div>

          </div>



     </>



}