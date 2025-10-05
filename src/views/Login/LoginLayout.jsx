import { Outlet } from "react-router-dom"

export default function LoginLayout({children}) {
    return <>

        {/* <div className="row min-vh-100 d-flex m-0 p-0">
            <div className="col-7">
                <div className="row  login-left min-vh-100"></div>
            </div>
            <div className="col-5 ">
                <div className="row d-flex flex-column justify-content-center align-items-center ">
                    <div className="col-3 bg-primar d-flex flex-column ">
                        <p className="d-flex justify-content-end mt-5 pe-2 me-2">English</p>
                        <img className="login-header me-2" src={image1}/>
                        <div className="text-center my-5">
                              <h3>Hello again</h3>
                              <p className="text-muted" style={{fontSize:"13px"}}>Welcome back, before logging in, make sure<br/> you enter the account correctly.</p>
                        <p></p>

                        </div>
                      
                    </div>
                    <div className="col-3 " >
                        <Outlet/>
                          

                    </div>
                    <div className="col-3 d-flex justify-content-center">
                
                        <div className="login-footer mt-4">
                            <div className="d-flex gap-2">
                                 <hr className="hr1"/><span className="text-muted mt-1">or</span>
                            <hr className="hr1 "/>

                            </div>
                
                           
                            <div className="d-flex justify-content-center gap-3 mt-4 ">
                                <div className="socials mx-2 ">
                                     <img src={image2}/>

                                </div>
                                <div  className="socials px-3 mx-2 ">
                                     <img src={image3}/>

                                </div>
                                <div  className="socials mx-2 p- ">
                                     <img src={image4}/>

                                </div>
                                
                               
                        
                            </div>
                            <div className="signup text-center mt-4 ">
                                <p style={{fontSize:"13px"}}>Don't have an account yet?<a href="#" className="text-decoration-none">Sign Up</a></p>
                            </div>
                        </div>  
                    </div>
                </div>
            </div>
        </div> */}

        {/* <div className="row p-0 m-0 vh-100">
            <div className="col-7 ">
                <div className="row bg-primary vh-100 "></div>
            </div>
            <div className="col-5  overflow-auto min-vh-100" >
                <div className="row d-flex flex-column">
                    <div className="col-3 bg-danger">
                        <div className="text-center7">
                              <h3>Hello again</h3>
                              <p className="text-muted" style={{fontSize:"13px"}}>Welcome back, before logging in, make sure<br/> you enter the account correctly.</p>
                        <p></p>

                        </div>
                    </div>
                    <div className="col-4 d-flex justify-content-center p-4">
                        {children}
                    </div>
                    <div className="col-4 logfooter bg-warning">
                          <div className="login-footer d-flex flex-column gap-4">
                            <div className="d-flex gap-2">
                                 <hr className="hr1"/><span className="text-muted mt-1">or</span>
                            <hr className="hr1 "/>

                            </div>
                
                           
                            <div className="d-flex justify-content-center gap-3 ">
                                <div className="socials mx-2 ">
                                     <img src={image2}/>

                                </div>
                                <div  className="socials px-3 mx-2 ">
                                     <img src={image3}/>

                                </div>
                                <div  className="socials mx-2  ">
                                     <img src={image4}/>

                                </div>
                                
                               
                        
                            </div>
                            <div className="signup text-center ">
                                <p style={{fontSize:"13px"}}>Don't have an account yet?<a href="#" className="text-decoration-none">Sign Up</a></p>
                            </div>
                        </div>  

                    </div>
                </div>
            </div>
        </div> */}

        <div className="row p-0 m-0">
            <div className="col-6 login-left vh-100 ">


            </div>
            <div className="col-6">
                <Outlet/>
                
            </div>
        </div>
    </>

}
