import { useNavigate } from "react-router-dom"

export default function Jobs() {
    const navigate = useNavigate()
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


        <div class="card shadow-sm border-0 p-3 profilelabel m-3 p-4">
            <div class="d-flex flex-wrap align-items-center gap-2">

                <input
                    type="text"
                    className="form-control flex-grow-1 mb-2"
                    placeholder="Search jobs, companies, or skills..."
                />

                <div class="profilelabel ">

                    <select className="form-select  form-control" id="jobType" style={{ width: "10rem", fontSize: "13px" }}  >
                        <option selected>All Types</option>
                        <option value="full-time" >Full-time</option>
                        <option value="internship">Internship</option>
                        <option value="part-time">Part-time</option>
                    </select>
                </div>


                <div class="profilelabel">

                    <select className="form-select  form-control" id="jobType" style={{ width: "10rem", fontSize: "13px" }}  >
                        <option selected>All Levels</option>
                        <option value="full-time" >Entry Level</option>
                        <option value="internship">Mid Level</option>
                        <option value="part-time">Senior Level</option>
                    </select>
                </div>


                
            </div>
        </div>







        <div className="m-1 p-4">
            <div className="row">
                <div className="col-4">
                    <div className="card  border-0 shadow p-1 h-100">
                        <div className="card  border-0 orangecard p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>20 May,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0 " style={{ fontSize: "14px" }}>Amazon</p>
                                <h6>Senior UI/UX Designer</h6>

                            </div>

                            <div className="d-flex gap-2">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center  " style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Part Time</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center  " style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Senior Level </p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center  " style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Distant</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center  " style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Project Work</p>


                            </div>

                        </div>
                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$250/hr</b>
                                <p className="p-0 m-0 fontsmall">San Francisco,CA</p>
                            </div>

                            <div>
                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsModal" style={{ borderRadius: "7px" }}>Details</button>
                            </div>
                            <div className="modal fade" id="jobDetailsModal" tabIndex="-1" aria-labelledby="jobDetailsModalLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title" id="jobDetailsModalLabel">Senior UI/UX Designer - Amazon</h5>
                                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div className="modal-body">
                                            <p><strong>Job Type:</strong> Part Time, Senior Level, Remote/Project Work</p>
                                            <p><strong>Location:</strong> San Francisco, CA</p>
                                            <p><strong>Pay:</strong> $250/hr</p>
                                            <p><strong>Description:</strong> We are looking for a creative UI/UX designer with experience in designing modern, user-friendly applications. You will work closely with our product team to deliver engaging digital experiences.</p>
                                            <ul>
                                                <li>Collaborate with developers and product managers</li>
                                                <li>Design wireframes, prototypes, and mockups</li>
                                                <li>Ensure consistent brand experience</li>
                                            </ul>
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                            <button type="button" className="btn btn-primary">Apply Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="col-4">
                    <div className="card  border-0 shadow p-1 h-100">
                        <div className="card border-0 greencard p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>4 July,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Google</p>
                                <h6>Junior UI/UX Designer</h6>
                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Full Time</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Junior Level</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Distant</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Project Work</p>

                            </div>
                        </div>

                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$150/hr</b>
                                <p className="p-0 m-0 fontsmall">California, CA</p>
                            </div>

                            <div>

                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsGoogle" style={{ borderRadius: "7px" }}>Details</button>
                            </div>

                            <div className="modal fade" id="jobDetailsGoogle" tabIndex="-1" aria-labelledby="jobDetailsGoogleLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title" id="jobDetailsGoogleLabel">Junior UI/UX Designer - Google</h5>
                                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div className="modal-body">
                                            <p><strong>Job Type:</strong> Full Time, Junior Level, Remote/Project Work, Flexible</p>
                                            <p><strong>Location:</strong> California, CA</p>
                                            <p><strong>Pay:</strong> $150/hr</p>
                                            <p><strong>Description:</strong> Google is seeking an enthusiastic Junior UI/UX Designer to join our design team. You will assist senior designers in creating user-friendly interfaces and engaging experiences for our global products.</p>
                                            <ul>
                                                <li>Work closely with senior designers and developers</li>
                                                <li>Assist in wireframing, prototyping, and visual design</li>
                                                <li>Learn and contribute to Google’s design system</li>
                                                <li>Support usability testing and research</li>
                                            </ul>
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                            <button type="button" className="btn btn-primary">Apply Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="col-4">
                    <div className="card  border-0 shadow p-1 h-100">
                        <div className="card border-0 violetcard p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>29 Aug,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Dribbble</p>
                                <h6>Senior Motion Designer</h6>
                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Part Time</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Senior Level</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Full Day</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Shift Work</p>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$260/hr</b>
                                <p className="p-0 m-0 fontsmall">New York, NY</p>
                            </div>

                            <div>
                                {/* Trigger modal */}
                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsDribbble" style={{ borderRadius: "7px" }}>Details</button>
                            </div>

                            {/* Modal */}
                            <div className="modal fade" id="jobDetailsDribbble" tabIndex="-1" aria-labelledby="jobDetailsDribbbleLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title" id="jobDetailsDribbbleLabel">Senior Motion Designer - Dribbble</h5>
                                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div className="modal-body">
                                            <p><strong>Job Type:</strong> Part Time, Senior Level, Full Day, Shift Work</p>
                                            <p><strong>Location:</strong> New York, NY</p>
                                            <p><strong>Pay:</strong> $260/hr</p>
                                            <p><strong>Description:</strong> Dribbble is looking for a creative Senior Motion Designer to bring engaging animations and visuals to our brand and products. You will collaborate with product, design, and marketing teams to deliver cutting-edge motion content.</p>
                                            <ul>
                                                <li>Develop motion graphics and animations for digital platforms</li>
                                                <li>Collaborate with product designers and marketers</li>
                                                <li>Maintain consistency with brand guidelines</li>
                                                <li>Push creative boundaries with innovative motion design</li>
                                            </ul>
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                            <button type="button" className="btn btn-primary">Apply Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>


            <div className="row mt-5">
                <div className="col-4">
                    <div className="card border-0 shadow p-1 h-100">
                        <div className="card border-0 bluecard p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>11 Sep,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Twitter</p>
                                <h6>UX Designer</h6>
                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Full Time</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Middle Level</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Distant</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Project Work</p>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$120/hr</b>
                                <p className="p-0 m-0 fontsmall">California, CA</p>
                            </div>

                            <div>

                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsTwitter" style={{ borderRadius: "7px" }}>Details</button>
                            </div>

                            <div className="modal fade" id="jobDetailsTwitter" tabIndex="-1" aria-labelledby="jobDetailsTwitterLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title" id="jobDetailsTwitterLabel">UX Designer - Twitter</h5>
                                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div className="modal-body">
                                            <p><strong>Job Type:</strong> Full Time, Middle Level, Remote/Project Work</p>
                                            <p><strong>Location:</strong> California, CA</p>
                                            <p><strong>Pay:</strong> $120/hr</p>
                                            <p><strong>Description:</strong> Twitter is seeking a UX Designer to craft seamless, user-centered experiences across our platform. You’ll work on real-world problems impacting millions of users worldwide.</p>
                                            <ul>
                                                <li>Collaborate with product managers and developers to define requirements</li>
                                                <li>Create wireframes, prototypes, and interaction flows</li>
                                                <li>Conduct usability testing and incorporate feedback</li>
                                                <li>Ensure consistency with Twitter’s design language</li>
                                            </ul>
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                            <button type="button" className="btn btn-primary">Apply Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>


                <div className="col-4">
                    <div className="card  border-0 shadow p-1 h-100">
                        <div className="card border-0 pinkcard p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>2 Aug,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Airbnb</p>
                                <h6>Graphic Designer</h6>
                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Part Time</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Senior Level</p>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$300/hr</b>
                                <p className="p-0 m-0 fontsmall">New York, NY</p>
                            </div>

                            <div>
                                {/* Airbnb Modal Trigger */}
                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsAirbnb" style={{ borderRadius: "7px" }}>Details</button>
                            </div>

                            {/* Airbnb Modal */}
                            <div className="modal fade" id="jobDetailsAirbnb" tabIndex="-1" aria-labelledby="jobDetailsAirbnbLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title" id="jobDetailsAirbnbLabel">Graphic Designer - Airbnb</h5>
                                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div className="modal-body">
                                            <p><strong>Job Type:</strong> Part Time, Senior Level</p>
                                            <p><strong>Location:</strong> New York, NY</p>
                                            <p><strong>Pay:</strong> $300/hr</p>
                                            <p><strong>Description:</strong> Airbnb is hiring an experienced Graphic Designer to create engaging visuals and branding materials for global campaigns.</p>
                                            <ul>
                                                <li>Design marketing assets and creative visuals</li>
                                                <li>Collaborate with product and branding teams</li>
                                                <li>Maintain Airbnb’s design guidelines</li>
                                                <li>Work on innovative design projects</li>
                                            </ul>
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                            <button type="button" className="btn btn-primary">Apply Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Apple Card */}
                <div className="col-4">
                    <div className="card  border-0 shadow p-1 h-100">
                        <div className="card border-0 greycard p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>1 Oct,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Apple</p>
                                <h6>Graphic Designer</h6>
                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Part Time</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Distant</p>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$140/hr</b>
                                <p className="p-0 m-0 fontsmall">San Francisco, CA</p>
                            </div>

                            <div>
                                {/* Apple Modal Trigger */}
                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsApple" style={{ borderRadius: "7px" }}>Details</button>
                            </div>

                            {/* Apple Modal */}
                            <div className="modal fade" id="jobDetailsApple" tabIndex="-1" aria-labelledby="jobDetailsAppleLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title" id="jobDetailsAppleLabel">Graphic Designer - Apple</h5>
                                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div className="modal-body">
                                            <p><strong>Job Type:</strong> Part Time, Remote/Distant</p>
                                            <p><strong>Location:</strong> San Francisco, CA</p>
                                            <p><strong>Pay:</strong> $140/hr</p>
                                            <p><strong>Description:</strong> Apple is seeking a creative Graphic Designer to join our team in crafting compelling visuals for product launches and campaigns.</p>
                                            <ul>
                                                <li>Design creative assets for Apple products</li>
                                                <li>Work closely with the marketing team</li>
                                                <li>Ensure alignment with Apple’s design standards</li>
                                                <li>Participate in brainstorming and creative reviews</li>
                                            </ul>
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                            <button type="button" className="btn btn-primary">Apply Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <div className="row mt-5">

                {/* Google - Software Engineer Intern */}
                <div className="col-4">
                    <div className="card  border-0 shadow p-1 h-100">
                        <div className="card border-0 light1 p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>2 Aug,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Google</p>
                                <h6>Software Engineer Intern</h6>
                            </div>
                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Internship</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Entry Level</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>On-site</p>
                            </div>
                        </div>
                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$8,000/month</b>
                                <p className="p-0 m-0 fontsmall">Mountain View, CA</p>
                            </div>
                            <div>
                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsGoogle" style={{ borderRadius: "7px" }}>Details</button>
                            </div>
                        </div>

                        <div className="modal fade" id="jobDetailsGoogle" tabIndex="-1" aria-labelledby="jobDetailsGoogleLabel" aria-hidden="true">
                            <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="jobDetailsGoogleLabel">Software Engineer Intern - Google</h5>
                                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <div className="modal-body">
                                        <p><strong>Job Type:</strong> Internship, Entry Level, On-site</p>
                                        <p><strong>Location:</strong> Mountain View, CA</p>
                                        <p><strong>Salary:</strong> $8,000/month</p>
                                        <p><strong>Description:</strong> Join our engineering team and build innovative solutions.</p>
                                        <p><strong>Skills Required:</strong> JavaScript, React, Node.js, Python</p>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                        <button type="button" className="btn btn-primary">Apply Now</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>

                {/* Netflix - Data Science Intern */}
                <div className="col-4">
                    <div className="card  border-0 shadow p-1 h-100">
                        <div className="card border-0 light2 p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>2 Aug,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Netflix</p>
                                <h6>Data Science Intern</h6>
                            </div>
                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Internship</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Entry Level</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>On-site</p>
                            </div>
                        </div>
                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$7,500/month</b>
                                <p className="p-0 m-0 fontsmall">Los Gatos, CA</p>
                            </div>
                            <div>
                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsNetflix" style={{ borderRadius: "7px" }}>Details</button>
                            </div>
                        </div>

                        <div className="modal fade" id="jobDetailsNetflix" tabIndex="-1" aria-labelledby="jobDetailsNetflixLabel" aria-hidden="true">
                            <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="jobDetailsNetflixLabel">Data Science Intern - Netflix</h5>
                                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <div className="modal-body">
                                        <p><strong>Job Type:</strong> Internship, Entry Level, On-site</p>
                                        <p><strong>Location:</strong> Los Gatos, CA</p>
                                        <p><strong>Salary:</strong> $7,500/month</p>
                                        <p><strong>Description:</strong> Analyze user behavior and optimize ML models.</p>
                                        <p><strong>Skills Required:</strong> Python, SQL, Machine Learning, Statistics</p>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                        <button type="button" className="btn btn-primary">Apply Now</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                </div>
                <div className="col-4">
                    {/* Microsoft - Frontend Developer */}
                    <div className="card  border-0 shadow p-1  h-100">
                        <div className="card border-0 light3 p-3">
                            <span className="badge bg-white text-dark w-25" style={{ borderRadius: "8px" }}>2 Aug,2025</span>
                            <div className="mt-2">
                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Microsoft</p>
                                <h6>Frontend Developer</h6>
                            </div>
                            <div className="d-flex gap-2 flex-wrap">
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Full-Time</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>Middle Level</p>
                                <p className="p-0 m-0 fontsmall d-flex justify-content-center align-items-center"
                                    style={{ border: "1px solid black", borderRadius: "8px", width: "5rem" }}>On-site</p>
                            </div>
                        </div>
                        <div className="d-flex justify-content-between mt-3 p-2">
                            <div>
                                <b>$120,000/year</b>
                                <p className="p-0 m-0 fontsmall">Seattle, WA</p>
                            </div>
                            <div>
                                <button type="button" className="btn btn-dark p-1" data-bs-toggle="modal"
                                    data-bs-target="#jobDetailsMicrosoft" style={{ borderRadius: "7px" }}>Details</button>
                            </div>
                        </div>

                        <div className="modal fade" id="jobDetailsMicrosoft" tabIndex="-1" aria-labelledby="jobDetailsMicrosoftLabel" aria-hidden="true">
                            <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="jobDetailsMicrosoftLabel">Frontend Developer - Microsoft</h5>
                                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <div className="modal-body">
                                        <p><strong>Job Type:</strong> Full-Time, Middle Level, On-site</p>
                                        <p><strong>Location:</strong> Seattle, WA</p>
                                        <p><strong>Salary:</strong> $120,000/year</p>
                                        <p><strong>Description:</strong> Work on scalable frontends for millions of users.</p>
                                        <p><strong>Skills Required:</strong> React, TypeScript, CSS, Azure</p>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                        <button type="button" className="btn btn-primary">Apply Now</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>




        </div>

        {/* first row */}

        {/* <div className="d-flex justify-content-between m-1 p-4">
            <p className="p-0 m-0" style={{ fontSize: "14px" }}>3 Jobs found</p>
            <div class="profilelabel">

                <select className="form-select  form-control" id="jobType" style={{ width: "10rem", fontSize: "13px" }}  > */}
        {/* <option selected>All Types</option>
         <option value="full-time" >Most Recent</option>
        <option value="internship">Highest Salary</option>
        <option value="part-time">Most Relevent</option>
    </select >
            </div >
        </div > 


{/* Second row */ }
        {/* <div className="card m-3 p-4 border-0 shadow">

                        <div className="d-flex justify-content-between">
                            <div>
                                <div className="d-flex gap-2">
                                    <p className="p-0 m-0 " style={{ fontSize: "14px" }}>Software Engineer Intern</p>

                                    <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                        <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Internship</p>

                                    </div>

                                </div>
                                <div className="d-flex gap-3 mt-3">
                                    <div>
                                        <p className="fontsmall  m-0">Google</p>
                                    </div>
                                    <div>
                                        <p className="fontsmall  m-0">Mountain View, CA</p>
                                    </div>
                                    <div>
                                        <p className="fontsmall  m-0">$8,000/month</p>
                                    </div>
                                    <div>
                                        <p className="fontsmall  m-0">156 applicants</p>
                                    </div>

                                </div>
                            </div>
                            <div className="d-flex gap-2">
                                <button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop" style={{ height: "1.7rem" }}>View Details</button>




                                <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                    <div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">
                                        <div class="modal-content">

                                            <div class="d-flex justify-content-end pt-2 pe-2">
                                                <button type="button" class="btn-close text-end" data-bs-dismiss="modal" aria-label="Close"></button>
                                            </div>

                                            <div class="modal-body">
                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Software Engineer Intern</p>
                                                <p className="p-0 m-0 text-muted fontsmall ">Google • Mountain View, CA</p>
                                                <div className="d-flex gap-3 mt-2">
                                                    <button className="btn btn-primary profileskills3 text-center  d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.5rem" }}>Internship</button>
                                                    <p className="p-0 m-0 fontsmall mt-1 ">$8,000/month</p>
                                                    <p className="p-0 m-0 fontsmall mt-1 ">Entry Level</p>
                                                </div>
                                                <div className="mt-2">
                                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>Job Description</p>
                                                    <p className="p-0 m-0 fontsmall mt-1 ">Join our engineering team to work on cutting-edge technology that impacts billions of users worldwide.</p>

                                                </div>
                                                <div className="mt-3">
                                                    <p className="p-0 m-0  mb-2" style={{ fontSize: "14px" }}>Requirements</p>
                                                    <p className="p-0 m-0 fontsmall  ">Currently pursuing BS/MS in Computer Science or related field</p>
                                                    <p className="p-0 m-0 fontsmall "> Experience with modern web technologies</p>
                                                    <p className="p-0 m-0 fontsmall  ">Strong problem-solving skills</p>
                                                    <p className="p-0 m-0 fontsmall  ">Excellent communication skills</p>
                                                </div>
                                                <div className="mt-2">
                                                    <p className="p-0 m-0  mb-2  " style={{ fontSize: "14px" }}>Skills Required</p>
                                                    <div className="d-flex gap-2">
                                                        <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Javascript</p>

                                                        </div>
                                                        <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">React</p>

                                                        </div>

                                                        <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Node.js</p>

                                                        </div>

                                                        <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Python</p>

                                                        </div>

                                                    </div>




                                                </div>
                                                <div className="mt-2">
                                                    <p className="p-0 m-0  mb-2  " style={{ fontSize: "14px" }}>Benefits</p>
                                                    <div className="d-flex gap-1 my-2">
                                                        <div className="profileskills4 d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">  Health Insurance</p>

                                                        </div>
                                                        <div className="profileskills3 d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Flexible Hours  </p>

                                                        </div>
                                                        <div className="profileskills4   d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Learning Budget  </p>

                                                        </div>
                                                        <div className="profileskills3 d-flex align-items-center justify-content-center">
                                                            <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">
                                                                Free Meals</p>

                                                        </div>

                                                    </div>




                                                </div>



                                            </div>
                                            <div class="modal-footer">
                                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                                <button type="button" class="btn btn-primary">Understood</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Apply</button>

                            </div>

                        </div>



                        <div className="d-flex gap-1 my-2">
                            <div className="profileskills3 d-flex align-items-center justify-content-center">
                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Javascript</p>

                            </div>
                            <div className="profileskills3 d-flex align-items-center justify-content-center">
                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">React  </p>

                            </div>
                            <div className="profileskills3 d-flex align-items-center justify-content-center">
                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Node.js  </p>

                            </div>
                            <div className="profileskills3 d-flex align-items-center justify-content-center">
                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Python</p>

                            </div>

                        </div>
                        <div className="mt-1">
                            <p className="fontsmall  m-0">Join our engineering team to work on cutting-edge technology that impacts billions of users worldwide.</p>
                        </div>
                        <div className="mt-1">
                            <p className="fontsmall text-muted  m-0">Posted 2025-01-10 • Deadline 2024-02-15</p>
                        </div>









                    </div> */}


        {/* Third row */}
        {/* <div className="card m-3 p-4 border-0 shadow">

            <div className="d-flex justify-content-between">
                <div>
                    <div className="d-flex gap-2">
                        <p className="p-0 m-0 " style={{ fontSize: "14px" }}>Frontend Developer</p>

                        <div className="profileskills3 bg-primary  d-flex align-items-center justify-content-center">
                            <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Full-Time</p>

                        </div>

                    </div>
                    <div className="d-flex gap-3 mt-3">
                        <div>
                            <p className="fontsmall  m-0">Microsoft</p>
                        </div>
                        <div>
                            <p className="fontsmall  m-0">Seattle, WA</p>
                        </div>
                        <div>
                            <p className="fontsmall  m-0">$120,000/year
                            </p>
                        </div>
                        <div>
                            <p className="fontsmall  m-0">89 applicants</p>
                        </div>

                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop2" style={{ height: "1.7rem" }}>View Details</button>



                    <div class="modal fade" id="staticBackdrop2" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">
                            <div class="modal-content">
                                <div class="d-flex justify-content-end pt-2 pe-2">
                                    <button type="button" class="btn-close text-end" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>



                                <div class="modal-body">
                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>Frontend Developer</p>
                                    <p className="p-0 m-0 text-muted fontsmall ">Microsoft • Seattle, WA</p>
                                    <div className="d-flex gap-3 mt-2">
                                        <button className="btn btn-primary profileskills3 text-center  d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.5rem" }}>Full-time</button>
                                        <p className="p-0 m-0 fontsmall mt-1 ">
                                            $120,000/year</p>
                                        <p className="p-0 m-0 fontsmall mt-1 ">Entry Level</p>
                                    </div>
                                    <div className="mt-2">
                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Job Description</p>
                                        <p className="p-0 m-0 fontsmall mt-1 ">Build amazing user experiences for millions of users across Microsoft products.

                                        </p>

                                    </div>
                                    <div className="mt-3">
                                        <p className="p-0 m-0  mb-2" style={{ fontSize: "14px" }}>Requirements</p>
                                        <p className="p-0 m-0 fontsmall  ">Bachelor's degree in Computer Science</p>
                                        <p className="p-0 m-0 fontsmall ">  1+ years of experience with React</p>
                                        <p className="p-0 m-0 fontsmall  "> Knowledge of TypeScript</p>
                                        <p className="p-0 m-0 fontsmall  "> Understanding of responsive design</p>
                                    </div>
                                    <div className="mt-2">
                                        <p className="p-0 m-0  mb-2  " style={{ fontSize: "14px" }}>Skills Required</p>
                                        <div className="d-flex gap-2">
                                            <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">React</p>

                                            </div>
                                            <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">TypeScript</p>

                                            </div>

                                            <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">CSS</p>

                                            </div>

                                            <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Azure</p>

                                            </div>

                                        </div>




                                    </div>
                                    <div className="mt-2">
                                        <p className="p-0 m-0  mb-2  " style={{ fontSize: "14px" }}>Benefits</p>
                                        <div className="d-flex gap-1 my-2">
                                            <div className="profileskills4 d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">  401k Match</p>

                                            </div>
                                            <div className="profileskills3 d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Stock Options </p>

                                            </div>
                                            <div className="profileskills4   d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Remote Work  </p>

                                            </div>
                                            <div className="profileskills4 d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">
                                                    Health Insurance</p>

                                            </div>

                                        </div>




                                    </div>



                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                    <button type="button" class="btn btn-primary">Understood</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Apply</button>

                </div>

            </div>



            <div className="d-flex gap-1 my-2">
                <div className="profileskills3 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Javascript</p>

                </div>
                <div className="profileskills3 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">React  </p>

                </div>
                <div className="profileskills3 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Node.js  </p>

                </div>
                <div className="profileskills3 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Python</p>

                </div>

            </div>
            <div className="mt-1">
                <p className="fontsmall  m-0">Join our engineering team to work on cutting-edge technology that impacts billions of users worldwide.</p>
            </div>
            <div className="mt-1">
                <p className="fontsmall text-muted  m-0">Posted 2025-01-10 • Deadline 2024-02-15</p>
            </div>









        </div> */}

        {/* Fourth row */}
        {/* <div className="card m-3 p-4 border-0 shadow">

            <div className="d-flex justify-content-between">
                <div>
                    <div className="d-flex gap-2">
                        <p className="p-0 m-0 " style={{ fontSize: "14px" }}>Data Science Intern</p>

                        <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                            <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Internship</p>

                        </div>

                    </div>
                    <div className="d-flex gap-3 mt-3">
                        <div>
                            <p className="fontsmall  m-0">Netflix</p>
                        </div>
                        <div>
                            <p className="fontsmall  m-0">Los Gatos, CA</p>
                        </div>
                        <div>
                            <p className="fontsmall  m-0">$7,500/month</p>
                        </div>
                        <div>
                            <p className="fontsmall  m-0">203 applicants</p>
                        </div>

                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop3" style={{ height: "1.7rem" }}>View Details</button>




                    <div class="modal fade" id="staticBackdrop3" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">
                            <div class="modal-content">



                                <div class="modal-body">
                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>Data Science Intern</p>
                                    <p className="p-0 m-0 text-muted fontsmall ">Netflix • Los Gatos, CA</p>
                                    <div className="d-flex gap-3 mt-2">
                                        <button className="btn btn-primary profileskills3 text-center  d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.5rem" }}>Internship</button>
                                        <p className="p-0 m-0 fontsmall mt-1 ">$7,500/month</p>
                                        <p className="p-0 m-0 fontsmall mt-1 ">Entry Level</p>
                                    </div>
                                    <div className="mt-2">
                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Job Description</p>
                                        <p className="p-0 m-0 fontsmall mt-1 ">Analyze user behavior and content performance to improve recommendation algorithms.</p>

                                    </div>
                                    <div className="mt-3">
                                        <p className="p-0 m-0  mb-2" style={{ fontSize: "14px" }}>Requirements</p>
                                        <p className="p-0 m-0 fontsmall  "> Currently pursuing degree in Data Science, Statistics, or related field</p>
                                        <p className="p-0 m-0 fontsmall "> Experience with Python and SQL</p>
                                        <p className="p-0 m-0 fontsmall  "> Knowledge of machine learning concepts</p>
                                        <p className="p-0 m-0 fontsmall  ">Strong analytical skills
                                        </p>
                                    </div>
                                    <div className="mt-2">
                                        <p className="p-0 m-0  mb-2  " style={{ fontSize: "14px" }}>Skills Required</p>
                                        <div className="d-flex gap-2">
                                            <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Python</p>

                                            </div>
                                            <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">SQL</p>

                                            </div>

                                            <div className="profileskills4 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Machine Learning</p>

                                            </div>

                                            <div className="profileskills3 bg-secondary  d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-white text-center d-flex align-items-center justify-content-center m-0">Statistics</p>

                                            </div>

                                        </div>




                                    </div>
                                    <div className="mt-2">
                                        <p className="p-0 m-0  mb-2  " style={{ fontSize: "14px" }}>Benefits</p>
                                        <div className="d-flex gap-1 my-2">
                                            <div className="profileskills4 d-flex align-items-center justify-content-center" style={{ width: "10rem" }}>
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0"> Mentorship Program</p>

                                            </div>
                                            <div className="profileskills4 d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Free Netflix </p>

                                            </div>
                                            <div className="profileskills4   d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Flexible Schedule  </p>

                                            </div>
                                            <div className="profileskills4 d-flex align-items-center justify-content-center">
                                                <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">
                                                    Networking Events</p>

                                            </div>

                                        </div>




                                    </div>



                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                    <button type="button" class="btn btn-primary">Understood</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Apply</button>

                </div>

            </div>



            <div className="d-flex gap-1 my-2">
                <div className="profileskills3 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Python</p>

                </div>
                <div className="profileskills3 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">SQL  </p>

                </div>
                <div className="profileskills4 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Machine Learning </p>

                </div>
                <div className="profileskills3 d-flex align-items-center justify-content-center">
                    <p className="fontsmall text-center d-flex align-items-center justify-content-center m-0">Statistics</p>

                </div>

            </div>
            <div className="mt-1">
                <p className="fontsmall  m-0">Analyze user behavior and content performance to improve recommendation algorithms.</p>
            </div>
            <div className="mt-1">
                <p className="fontsmall text-muted  m-0">Posted 2024-01-12 • Deadline 2024-02-10

                </p>
            </div>









        </div> */}
    </>
}  