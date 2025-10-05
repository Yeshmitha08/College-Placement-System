import { useState } from "react";
import { useNavigate } from "react-router-dom"
import image10 from "../../Image/girlprofile.svg"
import image20 from "../../Image/s/oapp.svg"
import image21 from "../../Image/s/intervew.svg"
import image22 from "../../Image/s/profile.svg"
import image23 from "../../Image/s/offers.svg"
// import "../assets/chatbox.css";
// import "../../assets/chatbox.css";
// import "./chatbox.css";
import "../../assests/chatbox.css";
// import "./"



import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";
import React, { useEffect } from "react";






export default function Overview() {
    const navigate = useNavigate();
    const data = [
        { name: "Jan", Applied: 4, Interview: 1, Offered: 1, Rejected: 1 },
        { name: "Feb", Applied: 6, Interview: 2, Offered: 1, Rejected: 2 },
        { name: "Mar", Applied: 3, Interview: 1, Offered: 0, Rejected: 1 },
        { name: "Apr", Applied: 5, Interview: 2, Offered: 1, Rejected: 1 },
    ];
    const conversation = [
        { sender: "Ravi", text: "Hey, did you check the TCS placement drive details?" },
        { sender: "You", text: "Yeah, I saw it. The test is on Monday, right?" },
        { sender: "Ravi", text: "Yes, at 10 AM in Lab 3. Make sure you bring your ID card." },
        { sender: "You", text: "Got it ✅ Did you start practicing aptitude questions?" },
        { sender: "Ravi", text: "Yes, I'm using IndiaBix and some coding problems from LeetCode." },
        { sender: "You", text: "Great! Let’s practice together this weekend." },
        { sender: "Ravi", text: "Sure! That will help us both. See you then! 🚀" }
    ];

    const [messages, setMessages] = useState([]);
    const [index, setIndex] = useState(0);

    // show messages one by one
    useEffect(() => {
        if (index < conversation.length) {
            const timer = setTimeout(() => {
                setMessages((prev) => [...prev, conversation[index]]);
                setIndex((prev) => prev + 1);
            }, 1500); // delay between messages
            return () => clearTimeout(timer);
        }
    }, [index]);

    return <>

        <ul class="nav justify-content-start ">
            <li class="nav-item">
                <a class="nav-link active" aria-current="page" onClick={() => navigate('/student')} >Overview</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" onClick={() => navigate('/student/profile')}>Profile</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" onClick={() => navigate('/student/jobs')}>Jobs</a>
            </li>
            <li class="nav-item">
                <a class="nav-link " aria-disabled="true" onClick={() => navigate('/student/applications')}>Application</a>
            </li>
        </ul>


        {/* First row */}



        <div className="row mt-3 m-0">

            <div className="col-6  ">
                <div className="row p-3">
                    <div className="col-6">
                        <div>

                            <div className="card card-effect border-0 shadow ">
                                <div>
                                    <img />


                                    <div className="ps-2 d-flex flex-row justify-content-between pe-3 ">
                                        <div>
                                            <p className="text-muted p-0 m-0 mb-2" style={{ fontSize: "13px" }}>Applications</p>
                                            <p style={{ fontSize: "25px" }}>12</p>
                                        </div>

                                        <img className="iconstyle mt-1" src={image20} />
                                    </div>
                                </div>
                            </div>
                            <div className="card card-effect border-0 shadow mt-3">
                                <div>
                                    <img />

                                    <div className="ps-2 d-flex flex-row justify-content-between pe-3">
                                        <div>
                                            <p className="text-muted p-0 m-0 mb-2" style={{ fontSize: "13px" }}>Interviews</p>
                                            <p style={{ fontSize: "25px" }}>3</p>
                                        </div>

                                        <img className="iconstyle mt-1" src={image21} />
                                    </div>

                                </div>
                            </div>
                        </div>


                    </div>
                    <div className="col-6">
                        <div className="card card-effect border-0 shadow">
                            <div>
                                <img />
                                <div className="ps-2 d-flex flex-row justify-content-between pe-3">
                                    <div>
                                        <p className="text-muted p-0 m-0 mb-2" style={{ fontSize: "13px" }}>Profile</p>
                                        <p style={{ fontSize: "25px" }}>85%</p>
                                    </div>

                                    <img className="iconstyle mt-1" src={image22} />
                                </div>

                            </div>
                        </div>
                        <div className="card card-effect border-0 shadow mt-3">
                            <div>
                                <img />
                                <div className="ps-2 d-flex flex-row justify-content-between pe-3">
                                    <div>
                                        <p className="text-muted p-0 m-0 mb-2" style={{ fontSize: "13px" }}>Offers</p>
                                        <p style={{ fontSize: "25px" }}>1</p>
                                    </div>

                                    <img className="iconstyle mt-1" src={image23} />


                                </div>

                            </div>
                        </div>

                    </div>

                </div>
                <div className="col-12">
                    <div className="card mt-3 m-2 p-3 border-0 shadow">
                        <p className="p-0 m-0" style={{ fontSize: "16px" }} >Recent Activity</p>
                        <p className="p-0 m-0 text-muted" style={{ fontSize: "14px" }}>Your latest placement activities</p>

                        <div className="card  p-3 mt-3 border-0 shadow">
                            <div className="d-flex justify-content-between">
                                <div className="d-flex">
                                    <img />
                                    <div>
                                        <p className="p-0 m-0" style={{ fontSize: "12px" }}>Software Engineer</p>
                                        <p className="p-0 m-0 text-muted" style={{ fontSize: "12px" }}>Google</p>
                                    </div>

                                </div>
                                <div className="d-flex gap-2 mt-2">
                                    <span className="badge bg-secondary fontsmall d-flex align-items-center justify-content-between ">Submitted</span>
                                    <p className="p-0 m-0 text-muted mt-1" style={{ fontSize: "12px" }}>2024-01-15</p>

                                </div>
                            </div>

                        </div>

                        <div className="card  p-3 mt-2 border-0 shadow">
                            <div className="d-flex justify-content-between">
                                <div className="d-flex">
                                    <img />
                                    <div>
                                        <p className="p-0 m-0" style={{ fontSize: "12px" }}>Frontend Developer</p>
                                        <p className="p-0 m-0 text-muted" style={{ fontSize: "12px" }}>Microsoft</p>
                                    </div>

                                </div>
                                <div className="d-flex gap-2 mt-2">
                                    <span className="badge bg-secondary fontsmall d-flex align-items-center justify-content-between ">Scheduled</span>
                                    <p className="p-0 m-0 text-muted mt-1" style={{ fontSize: "12px" }}>2024-01-14</p>

                                </div>
                            </div>

                        </div>

                        <div className="card  p-3 mt-2 border-0 shadow">
                            <div className="d-flex justify-content-between">
                                <div className="d-flex">
                                    <img />
                                    <div>
                                        <p className="p-0 m-0" style={{ fontSize: "12px" }}>Full Stack Developer</p>
                                        <p className="p-0 m-0 text-muted" style={{ fontSize: "12px" }}>Amazon</p>
                                    </div>

                                </div>
                                <div className="d-flex gap-2 mt-2">
                                    <span className="badge bg-primary fontsmall d-flex align-items-center justify-content-between ">Received</span>
                                    <p className="p-0 m-0 text-muted mt-1" style={{ fontSize: "12px" }}>2024-01-12</p>

                                </div>
                            </div>

                        </div>

                        <div className="card  p-3 mt-2 border-0 shadow">
                            <div className="d-flex justify-content-between">
                                <div className="d-flex">
                                    <img />
                                    <div>
                                        <p className="p-0 m-0" style={{ fontSize: "12px" }}>iOS Developer</p>
                                        <p className="p-0 m-0 text-muted" style={{ fontSize: "12px" }}>Apple</p>
                                    </div>

                                </div>
                                <div className="d-flex gap-2 mt-2">
                                    <span className="badge bg-secondary fontsmall d-flex align-items-center justify-content-between ">reviewed</span>
                                    <p className="p-0 m-0 text-muted mt-1" style={{ fontSize: "12px" }}>2024-01-10</p>

                                </div>
                            </div>

                        </div>

                    </div>

                </div>




            </div>


            <div className="col-6">

                {/* <img src={image10} style={{ height: "43rem", width: "40rem" }} /> */}
                <div className="chat-wrapper">
                    <h3 className="chat-title">Placement Chat 💬</h3>
                    <div className="chat-container">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`chat-bubble ${msg.sender === "You" ? "sent" : "received"}`}
                            >
                                <span className="sender">{msg.sender}</span>
                                <p>{msg.text}</p>
                            </div>
                        ))}
                    </div>
                </div>


            </div>
        </div>

        {/* Second row */}
        <div className="col-12 p-3 mb-4">
            <div className="row">


                <div className="col-6 ">

                    <div className="card  border-0 shadow h-100 ">
                        <div className="p-3">
                            <p className="p-0 m-0" style={{ fontSize: "16px" }}>Recent Jobs</p>
                            <p className="p-0 m-0 text-muted" style={{ fontSize: "14px" }}>Your latest job postings and updates</p>

                        </div>

                        <div className="row">

                            <div className="col-6">
                                {/* Google - Software Engineer Intern */}
                                <div className="card m-3 p-4 border-0 shadow">
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <div className="d-flex gap-2">
                                                <p className="m-0" style={{ fontSize: "14px" }}>Software Engineer Intern</p>

                                            </div>
                                            <div className="d-flex justify-content-between mt-1">

                                                <span className="text-dark  pt-2  ">$8,000/month</span>

                                            </div>

                                            <div className="d-flex gap-3 mt-2 text-muted fontsmall">

                                                <span>Internship . Mountain View, CA</span>


                                            </div>
                                        </div>


                                    </div>
                                    <div className="d-flex  gap-2 mt-3">
                                        <button className="btn btn-secondary   btn-sm w-50" data-bs-toggle="modal" data-bs-target="#googleModal">View</button>
                                        <button className="btn btn-primary btn-sm w-50">Apply</button>
                                    </div>

                                </div>

                                {/* Modal - Google */}
                                <div className="modal fade" id="googleModal" tabindex="-1">
                                    <div className="modal-dialog modal-dialog-centered">
                                        <div className="modal-content p-3">
                                            <h6>Software Engineer Intern</h6>
                                            <p className="text-muted fontsmall">Google • Mountain View, CA</p>
                                            <p className="fontsmall">Join our engineering team and build innovative solutions.</p>
                                            <p className="fontsmall"><b>Skills:</b> JavaScript, React, Node.js, Python</p>
                                            <p className="fontsmall"><b>Salary:</b> $8,000/month</p>
                                            <div className="text-end">
                                                <button className="btn btn-secondary btn-sm me-2" data-bs-dismiss="modal">Close</button>
                                                <button className="btn btn-primary btn-sm">Apply</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Microsoft - Frontend Developer */}

                                <div className="card m-3 p-4 border-0 shadow">
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <div className="d-flex gap-2">
                                                <p className="m-0" style={{ fontSize: "14px" }}>Frontend Developer</p>

                                            </div>
                                            <div className="d-flex justify-content-between mt-1">

                                                <span className="text-dark  pt-2  ">$120,000/year</span>

                                            </div>

                                            <div className="d-flex gap-3 mt-2 text-muted fontsmall">

                                                <span>Full-Time .Seattle, WA</span>


                                            </div>
                                        </div>


                                    </div>
                                    <div className="d-flex  gap-2 mt-3">
                                        <button className="btn btn-secondary btn-sm w-50" data-bs-toggle="modal" data-bs-target="#microsoftModal">View</button>
                                        <button className="btn btn-primary btn-sm w-50">Apply</button>
                                    </div>

                                </div>


                                {/* Modal - Microsoft */}
                                <div className="modal fade" id="microsoftModal" tabindex="-1">
                                    <div className="modal-dialog modal-dialog-centered">
                                        <div className="modal-content p-3">
                                            <h6>Frontend Developer</h6>
                                            <p className="text-muted fontsmall">Microsoft • Seattle, WA</p>
                                            <p className="fontsmall">Work on scalable frontends for millions of users.</p>
                                            <p className="fontsmall"><b>Skills:</b> React, TypeScript, CSS, Azure</p>
                                            <p className="fontsmall"><b>Salary:</b> $120,000/year</p>
                                            <div className="text-end">
                                                <button className="btn btn-secondary btn-sm me-2" data-bs-dismiss="modal">Close</button>
                                                <button className="btn btn-primary btn-sm">Apply</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            <div className="col-6">
                                {/* Netflix - Data Science Intern */}



                                <div className="card m-3 p-4 border-0 shadow">
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <div className="d-flex gap-2">
                                                <p className="m-0" style={{ fontSize: "14px" }}>Data Science Intern</p>

                                            </div>
                                            <div className="d-flex justify-content-between mt-1">

                                                <span className="text-dark  pt-2  ">$7,500/month</span>

                                            </div>

                                            <div className="d-flex gap-3 mt-2 text-muted fontsmall">

                                                <span>Internship . Los Gatos, CA</span>


                                            </div>
                                        </div>


                                    </div>
                                    <div className="d-flex  gap-2 mt-3">
                                        <button className="btn btn-secondary btn-sm w-50" data-bs-toggle="modal" data-bs-target="#netflixModal">View</button>
                                        <button className="btn btn-primary btn-sm w-50">Apply</button>
                                    </div>

                                </div>

                                {/* Modal - Netflix */}
                                <div className="modal fade" id="netflixModal" tabindex="-1">
                                    <div className="modal-dialog modal-dialog-centered">
                                        <div className="modal-content p-3">
                                            <h6>Data Science Intern</h6>
                                            <p className="text-muted fontsmall">Netflix • Los Gatos, CA</p>
                                            <p className="fontsmall">Analyze user behavior and optimize ML models.</p>
                                            <p className="fontsmall"><b>Skills:</b> Python, SQL, Machine Learning, Statistics</p>
                                            <p className="fontsmall"><b>Salary:</b> $7,500/month</p>
                                            <div className="text-end">
                                                <button className="btn btn-secondary btn-sm me-2" data-bs-dismiss="modal">Close</button>
                                                <button className="btn btn-primary btn-sm">Apply</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card m-3 p-4 border-0 shadow">
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <div className="d-flex gap-2">
                                                <p className="m-0" style={{ fontSize: "14px" }}>UI/UX Designer</p>
                                            </div>
                                            <div className="d-flex justify-content-between mt-1">
                                                <span className="text-dark pt-2 ">$95,000/year</span>
                                            </div>
                                            <div className="d-flex gap-3 mt-2 text-muted fontsmall">
                                                <span>Full-Time • San Jose, CA</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-3">
                                        <button className="btn btn-secondary btn-sm w-50" data-bs-toggle="modal" data-bs-target="#adobeModal">View</button>
                                        <button className="btn btn-primary btn-sm w-50">Apply</button>
                                    </div>
                                </div>

                                {/* Modal - Adobe */}
                                <div className="modal fade" id="adobeModal" tabIndex="-1">
                                    <div className="modal-dialog modal-dialog-centered">
                                        <div className="modal-content p-3">
                                            <h6>UI/UX Designer</h6>
                                            <p className="text-muted fontsmall">Adobe • San Jose, CA</p>
                                            <p className="fontsmall">Design user-friendly interfaces for creative cloud applications used by millions worldwide.</p>
                                            <p className="fontsmall"><b>Skills:</b> Figma, Adobe XD, HTML/CSS, Prototyping</p>
                                            <p className="fontsmall"><b>Salary:</b> $95,000/year</p>
                                            <div className="text-end ">
                                                <button className="btn btn-secondary btn-sm me-2" data-bs-dismiss="modal">Close</button>
                                                <button className="btn btn-primary btn-sm">Apply</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                        <div className="d-flex justify-content-center align-items-center">
                            <button type="button" className="btn btn-primary w-25 my-4" onClick={() => navigate('/student/jobs')}>View More</button>

                        </div>




                    </div>










                </div>
                <div className="col-6 ">
                    <div className="card  p-3 border-0 shadow h-100">
                        <p className="p-0 m-0 mb-3" style={{ fontSize: "16px" }}>Application Overview</p>

                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="Applied" stroke="#007bff" />
                                <Line type="monotone" dataKey="Interview" stroke="#ffc107" />
                                <Line type="monotone" dataKey="Offered" stroke="#28a745" />
                                <Line type="monotone" dataKey="Rejected" stroke="#dc3545" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>




    </>
}