import { Outlet, useNavigate } from "react-router-dom";
import Chatbot from "../Students/chatbot";   
           

export default function AdminLayout() {
    const navigate = useNavigate();

    return (
        <>
            <div className="row p-0 m-0">
                <div className="col-12 m-0 p-0">
                    <div className="card p-3">
                        <div className="d-flex justify-content-between">
                            <div className="d-flex gap-3">
                                <div className="adminprofile">
                                    <p 
                                      className="d-flex justify-content-center align-items-center pt-2 text-white" 
                                      style={{ fontSize: "15px" }}
                                    >
                                      JD
                                    </p>
                                </div>
                                <div>
                                    <p className="p-0 m-0">Welcome back, Admin User</p>
                                    <p className="p-0 m-0 text-muted" style={{ fontSize: "12px" }}>
                                        System Administrator
                                    </p>
                                </div>
                            </div>
                            <div className="d-flex justify-content-end">
                                <button 
                                  type="button" 
                                  className="btn border-dark" 
                                  style={{ fontSize: "13px" }} 
                                  onClick={() => navigate('/login2')}
                                >
                                  Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row p-0 m-0">
                <div className="col-12 m-0 p-0 outletbg layout-scroll">
                    <Outlet />
                </div>
            </div>

            {/* Chatbot floating at bottom-right */}
            <Chatbot role="admin" />
        </>
    );
}
