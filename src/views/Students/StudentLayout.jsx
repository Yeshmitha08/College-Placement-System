import { Outlet, useNavigate } from "react-router-dom";
import Chatbot from "./chatbot";

export default function StudentLayout() {
    const navigate = useNavigate();
    return (
        <>
            <div className="row p-0 m-0">
                <div className="col-12 m-0 p-0">
                    <div className="card p-3">
                        <div className="d-flex justify-content-between">
                            <div className="d-flex gap-3">
                                <div className="profile">
                                    <p className="d-flex justify-content-center align-items-center pt-2 text-white" style={{ fontSize: "15px" }}>JD</p>
                                </div>
                                <div>
                                    <p className="p-0 m-0">Welcome back, John Dalina</p>
                                    <p className="p-0 m-0 text-muted" style={{ fontSize: "12px" }}>Student dashboard</p>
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

          
            <Chatbot role="student" />
        </>
    );
}
