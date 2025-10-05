import { useState } from "react";
import { useNavigate } from "react-router-dom"
import image11 from "../../Image/profilecardimg.png"
import image12 from "../../Image/student1.webp"
import image13 from "../../Image/projectimg.png"

export default function Profile() {
    const navigate = useNavigate();
    const [edit, setedit] = useState(false);
    const [edit2, editexp] = useState(false)
    const [text,edittext] = useState("")
    const [skills,setskills] = useState([""])
    return <>

        <ul class="nav justify-content-start">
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
        <div className="m-3 border-0 shadow profileHeaderBanner">
            <div className="profilecard">
                <img src={image11} alt="Profile Banner" />
            </div>
            <div className="profilecardoverlay">
                <div className="card border-0  shadow m-5">
                    <div className="d-flex gap-3 profilecardinnercard">

                        <img src={image12} className="student1" />
                        <div className="det1 w-100 mt-3 d-flex justify-content-between">
                            <div>
                                <h6>John Dalina</h6>
                                <p>Front End Developer</p>
                            </div>
                            <button className="btn btn-dark d-flex justify-content-between text-center align-items-center fontsmall mt-2" type="button" style={{ height: "1.7rem" }}>Edit Profile</button>

                        </div>
                    </div>
                </div>
            </div>
        </div>


        {/*first row */}
        <div className="row row-cols-3 mt-5 " style={{ margin: "2.7rem" }}>

            {/* First card */}
            <div className="col">
                <div className="card border-0 shadow  p-3 overflow-auto  " style={{ height: "25rem", borderRadius: "20px" }}>
                    <div className="profilecard1">
                        <div class="mb-3 profilelabel">
                            <label for="fullname" className="form-label m-0 p-0 mb-1" >Full Name</label>
                            <input type="fullname" class="form-control" id="email" placeholder="john dalina" />
                        </div>
                        <div class="mb-3 profilelabel">
                            <label for="phone" className="form-label m-0 p-0 mb-1">Phone</label>
                            <input type="phone" class="form-control" id="email" placeholder="+1 (555) 123-4567" />
                        </div>
                        <div class="mb-3 profilelabel">
                            <label for="degree" className="form-label m-0 p-0 mb-1">Degree</label>
                            <input type="degree" class="form-control" id="email" placeholder="Computer Science" />
                        </div>
                        <div class="mb-3 profilelabel">
                            <label for="email" className="form-label m-0 p-0 mb-1">Email</label>
                            <input type="email" class="form-control" id="email" placeholder="john.doe@college.edu" />
                        </div>
                        <div class="mb-3 profilelabel">
                            <label for="location" className="form-label m-0 p-0 mb-1">Location</label>
                            <input type="location" class="form-control" id="email" placeholder="San Francisco,CA" />
                        </div>
                        <div class="mb-3 profilelabel">
                            <label for="gpa" className="form-label m-0 p-0 mb-1">GPA</label>
                            <input type="gpa" class="form-control" id="email" placeholder="3.8" />
                        </div>


                    </div>


                </div>

            </div>

            {/* Second Card */}
            <div className="col">
                <div className="card border-0 overflow-auto shadow p-4" style={{ height: "25rem", borderRadius: "20px" }}>
                    <div className="d-flex justify-content-between">
                        <div>
                            <h5>Skills</h5>

                            <p className="text-muted p-0 m-0 " style={{ fontSize: "14px" }}>Add your technical and professional skills</p>
                        </div>

                        <div>
                            {edit ? <div className="d-flex gap-2">
                                <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Save</button>
                                <button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" onClick={(e) => setedit(!edit)} type="button" style={{ height: "1.7rem" }}>Cancel</button>
                            </div> :
                                <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" onClick={(e) => setedit(!edit)} type="button" style={{ height: "1.7rem" }}>Edit Skills</button>
                            }
                        </div>  

                    </div>


                    <div className="d-flex flex-column mt-4 " >

                        <div className="mt-3 d-flex ">
                            <div className="skill-chip">JavaScript {edit && <button>&times;</button>}</div>
                            <div className="skill-chip">SQL {edit && <button>&times;</button>}</div>
                            <div className="skill-chip">Python {edit && <button>&times;</button>}</div>
                        </div>

                        <div className="mt-3 d-flex ">
                            <div className="skill-chip">BOOTSTRAP {edit && <button>&times;</button>}</div>
                            <div className="skill-chip">HTML {edit && <button>&times;</button>}</div>
                            <div className="skill-chip">C++{edit && <button>&times;</button>}</div>
                        </div>




                    </div>

                    {/* <div className="mt-3 ms-5">
                            <div className="d-flex">
                                <p className="p-0 m-0">JAVA</p>
                                {edit && <span>
                                    <button type="button" className="btn-close btn-close-sm ms-1 text-center"></button>
                                </span>}

                            </div>
                            <div className="d-flex">
                                <p className="p-0 m-0 mt-2">NODE.JS</p>
                                {edit && <span>
                                    <button type="button" className="btn-close btn-close-sm ms-1 text-center"></button>
                                </span>}

                            </div>
                            <div className="d-flex">
                                <p className="p-0 m-0 mt-2">DJANGO</p>
                                {edit && <span>
                                    <button type="button" className="btn-close btn-close-sm ms-1 text-center"></button>
                                </span>}

                            </div>



                        </div> */}
                    {/* <div className="mt-3 ms-5">
                            <div className="d-flex">
                                <p className="p-0 m-0">BOOTSTRAP</p>
                                {edit && <span>
                                    <button type="button" className="btn-close btn-close-sm ms-1 text-center"></button>
                                </span>}

                            </div>
                            <div className="d-flex">
                                <p className="p-0 m-0 mt-2">HTML</p>
                                {edit && <span>
                                    <button type="button" className="btn-close btn-close-sm ms-1 text-center"></button>
                                </span>}

                            </div>
                            <div className="d-flex">
                                <p className="p-0 m-0 mt-2">C++</p>
                                {edit && <span>
                                    <button type="button" className="btn-close btn-close-sm ms-1 text-center"></button>
                                </span>}

                            </div>



                        </div> */}








                    {edit && <div style={{ marginTop: "5rem" }}>
                        <input
                            type="text"
                            className="form-control flex-grow-1 mb-2"
                            placeholder="Add multiple skills (e.g., React, Node.js, MongoDB)"
                        />
                        <div className="d-flex justify-content-center text-center align-items-center">
                            <button type="button" className="btn btn-primary  px-5" onChange={()=>edittext(text)}>Add</button>
                        </div>

                    </div>}


                </div>

            </div>


            {/* Third card */}
            <div className="col">
                <div className="card p-3 border-0 overflow-auto  " style={{ height: "25rem", borderRadius: "20px" }}>
                    <div className=" mt-3   ">
                        <div className="d-flex justify-content-between">
                            <div>
                                <h5>Experience</h5>
                                <p className="text-muted p-0 m-0 " style={{ fontSize: "14px" }}>Your work experience and internships</p>
                            </div>

                            <div >

                                <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" data-bs-toggle="modal" data-bs-target="#addexpmodal" type="button" style={{ height: "1.7rem" }}>Add Experience</button>


                            </div>




                            <div class="modal fade" id="addexpmodal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                                <div class="modal-dialog modal-dialog-centered">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h1 class="modal-title fs-5" id="exampleModalLabel">Experience</h1>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <form class="p-3 ">
                                                <div class="mb-3">
                                                    <label for="jobTitle" class="form-label">Job Title <span class="text-danger">*</span></label>
                                                    <input type="text" class="form-control" id="jobTitle" placeholder="e.g., Frontend Developer" required />
                                                </div>

                                                <div class="mb-3">
                                                    <label for="companyName" class="form-label">Company Name <span class="text-danger">*</span></label>
                                                    <input type="text" class="form-control" id="companyName" placeholder="e.g., Google" required />
                                                </div>





                                                <div class="row">
                                                    <div class="col-md-6 mb-3">
                                                        <label for="startDate" class="form-label">Start Date <span class="text-danger">*</span></label>
                                                        <input type="date" class="form-control" id="startDate" required />
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label for="endDate" class="form-label">End Date <span class="text-danger">*</span></label>
                                                        <input type="date" class="form-control" id="endDate" required />
                                                    </div>
                                                </div>


                                                <div class="mb-3">
                                                    <label for="workDescription" class="form-label">Work Description</label>
                                                    <textarea class="form-control" id="workDescription" rows="3" placeholder="Briefly describe your responsibilities and achievements"></textarea>
                                                </div>


                                                {/* <button type="submit" class="btn btn-primary">Save Experience</button> */}

                                            </form>


                                        </div>
                                        <div class="modal-footer">
                                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                            <button type="button" class="btn btn-primary">Save changes</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="card  mt-3 p-3 m-2 ">
                            <p className="p-0 m-0 " style={{ fontSize: "16px" }}>Software Engineering Intern</p>
                            <p className="p-0 m-0 " style={{ fontSize: "13px" }}>Tech Startup</p>
                            <p className="text-muted p-0 m-0 " style={{ fontSize: "12px" }}>Summer 2023</p>
                            <p className="p-0 m-0 " style={{ fontSize: "13px" }} >Developed React components and implemented REST APIs</p>


                        </div>
                        {/* {edit2 && <div>
                            <div className="card p-2 m-2 border-0 mt-3 shadow">
                                <input
                                    type="text"
                                    className="form-control flex-grow-1 mb-2"
                                    placeholder="Add Your work experience"
                                />
                                <div className="d-flex justify-content-center align-items-center">
                                    <button type="button" className="btn btn-primary px-5">Add</button>
                                </div>
                            </div>
                        </div>
                        } */}
                        <div className="card  mt-3 p-3 m-2">
                            <p className="p-0 m-0 " style={{ fontSize: "14px" }}>Resume</p>
                            <p className="text-muted p-0 m-0 fontsmall">Upload and manage your resume</p>
                            <div className="mt-3 d-flex justify-content-between">
                                <div>
                                    <p className="p-0 m-0 " style={{ fontSize: "14px" }}>Current Resume:<b style={{ fontSize: "12px" }}>john_doe_resume.pdf</b></p>
                                    <p className="text-muted p-0 m-0 fontsmall ">Last updated: January 10, 2025</p>

                                </div>

                                <div className="d-flex gap-2">
                                    <button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Download</button>


                                    {/* <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Upload New</button> */}

                                </div>

                            </div>
                            <div className="resumefield p-5 mt-3 text-center">
                                <label
                                    htmlFor="resumeUpload"
                                    className="p-0 m-0 text-muted d-flex justify-content-center align-items-center"
                                    style={{ cursor: "pointer" }}
                                >
                                    Upload Your Resume
                                </label>
                                <input
                                    type="file"
                                    id="resumeUpload"
                                    style={{ display: "none" }}
                                    accept=".pdf,.doc,.docx"
                                />
                            </div>



                        </div>
                    </div>


                </div>

            </div>


        </div>

        {/* Second row */}
        <div className="card p-3" style={{ margin: "3rem" }}>
            <div>
                <div>
                    <h5>Projects</h5>
                    <p className="text-muted p-0 m-0" style={{ fontSize: "14px" }}>
                        Add your academic, technical, or professional projects
                    </p>
                </div>

            </div>
            <div className="row row-cols-4 mt-3" >



                <div className="col ">
                    <div className="card  border-0  h-100">
                        <img src={image13} />
                        <div className="card-body">

                            <h6 className="p-0 m-0">Description:</h6> {/* <h6>Description:<span style={{fontSize:"14px"}}>Developed a web-based application to manage college placement activities, including student registration, company job postings, and interview scheduling.</span></h6> */}
                            <div className="projectdesc mt-1" style={{ minHeight: "15vh" }}>
                                <p className="m-0 p-0 " style={{ fontSize: "14px" }}>
                                    Developed a web-based application to manage college placement activities, including student registration, company job postings, and interview scheduling.
                                </p>

                            </div>

                            <h6 className=" p-0 m-0 mt-5">Tech Stack: </h6>
                            <p className="m-0 p-0 " style={{ fontSize: "14px" }}>
                                React, Node.js, MongoDB, Bootstrap
                            </p>
                            <div className="d-flex justify-content-center align-items-center mt-4">
                                <button type="button" className="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#viewproject">View Project</button>
                            </div>



                            <div class="modal fade" id="viewproject" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div class="modal-dialog">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h1 class="modal-title fs-5" id="staticBackdropLabel">Modal title</h1>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <div class="modal-body">
                                                <h5>Placement Management System</h5>
                                                <p><strong>Duration:</strong> Jan 2024 – May 2024</p>
                                                <p><strong>Tech Stack:</strong> React, Node.js, MongoDB, Bootstrap</p>

                                                <p>
                                                    A web-based application to manage end-to-end placement activities for a college.
                                                    It helps students, companies, and placement officers interact on one platform.
                                                </p>

                                                <h6>Key Features:</h6>
                                                <ul>
                                                    <li>Student registration and profile management</li>
                                                    <li>Company job postings and dashboards</li>
                                                    <li>Automated interview scheduling</li>
                                                    <li>Admin panel for placement reports</li>
                                                </ul>

                                                <div className="d-flex gap-2" >
                                                    <a href="https://github.com/yourproject" target="_blank" className="btn btn-dark btn-sm w-50">
                                                        GitHub
                                                    </a>
                                                    <a href="https://yourprojectdemo.com" target="_blank" className="btn btn-primary btn-sm w-50">
                                                        Live Demo
                                                    </a>

                                                </div>


                                            </div>

                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>


                <div className="col ">
                    <div className="card border-0  h-100">
                        <img src={image13} alt="E-commerce Project" />
                        <div className="card-body">
                            <h6 className="p-0 m-0">Description:</h6>
                            <p className="m-0 p-0 mt-1" style={{ fontSize: "14px", minHeight: "20vh" }}>
                                Designed an online flower shop website where users can browse flowers, add items to cart, and place orders securely.
                            </p>
                            <h6 className=" p-0 m-0 mt-3 ">Tech Stack: </h6>
                            <p className="m-0 p-0" style={{ fontSize: "14px" }}>
                                HTML, CSS, JavaScript, Bootstrap
                            </p>
                            <div className="d-flex justify-content-center align-items-center mt-4">
                                <button type="button" className="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#viewproject2">View Project</button>
                            </div>

                            {/* Modal 2 */}
                            <div class="modal fade" id="viewproject2" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1">
                                <div class="modal-dialog">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h1 class="modal-title fs-5">E-Commerce Flower Shop</h1>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                        </div>
                                        <div class="modal-body">
                                            <p><strong>Duration:</strong> Oct 2023 – Dec 2023</p>
                                            <p><strong>Tech Stack:</strong> HTML, CSS, JavaScript, Bootstrap</p>
                                            <p>An online platform for purchasing flowers with search and filtering features.</p>
                                            <h6>Key Features:</h6>
                                            <ul>
                                                <li>User-friendly product catalog</li>
                                                <li>Shopping cart and order summary</li>
                                                <li>Secure checkout process</li>
                                            </ul>
                                            <div className="d-flex gap-2">
                                                <a href="https://github.com/flower-shop" target="_blank" className="btn btn-dark btn-sm w-50">GitHub</a>
                                                <a href="https://flowershopdemo.com" target="_blank" className="btn btn-primary btn-sm w-50">Live Demo</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="col ">
                    <div className="card  border-0  h-100">
                        <img src={image13} alt="Food Delivery Project" />
                        <div className="card-body">
                            <h6 className="p-0 m-0">Description:</h6>
                            <p className="m-0 p-0 mt-1" style={{ fontSize: "14px", minHeight: "22vh" }}>
                                Built a responsive food delivery application. <br />
                                Allowed users to order food online easily. <br />
                                Included real-time order tracking feature.
                            </p>

                            <h6 className=" p-0 m-0 mt-2 ">Tech Stack: </h6>
                            <p className="m-0 p-0" style={{ fontSize: "14px" }}>
                                React, Firebase, Bootstrap
                            </p>
                            <div className="d-flex justify-content-center align-items-center mt-3">
                                <button type="button" className="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#viewproject3">View Project</button>
                            </div>

                            {/* Modal 3 */}
                            <div class="modal fade" id="viewproject3" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1">
                                <div class="modal-dialog">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h1 class="modal-title fs-5">Food Delivery App</h1>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                        </div>
                                        <div class="modal-body">
                                            <p><strong>Duration:</strong> Feb 2024 – Apr 2024</p>
                                            <p><strong>Tech Stack:</strong> React, Firebase, Bootstrap</p>
                                            <p>A food ordering platform that connects users with restaurants.</p>
                                            <h6>Key Features:</h6>
                                            <ul>
                                                <li>Restaurant listing with menus</li>
                                                <li>Cart and secure payment integration</li>
                                                <li>Real-time order tracking</li>
                                            </ul>
                                            <div className="d-flex gap-2">
                                                <a href="https://github.com/food-delivery" target="_blank" className="btn btn-dark btn-sm w-50">GitHub</a>
                                                <a href="https://fooddeliverydemo.com" target="_blank" className="btn btn-primary btn-sm w-50">Live Demo</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>



                    </div>

                </div>


                <div className="col ">
                    <div className="card h-100 d-flex justify-content-center align-items-center">
                        <h3 className="text-muted" data-bs-toggle="modal" data-bs-target="#newprojectmodal">+</h3>

                        <h4 type="button" class="btn btn-none text-muted" data-bs-toggle="modal" data-bs-target="#newprojectmodal" style={{ fontSize: "20px" }}>New project</h4>



                        <div class="modal fade" id="newprojectmodal" tabindex="-1" aria-labelledby="projectModalLabel" aria-hidden="true">
                            <div class="modal-dialog modal-lg">
                                <div class="modal-content">
                                    <form id="projectForm">
                                        <div class="modal-header">
                                            <h5 class="modal-title" id="projectModalLabel">Project Details</h5>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>

                                        <div class="modal-body">

                                            <div class="mb-3">
                                                <label for="description" class="form-label">Description</label>
                                                <textarea class="form-control" id="description" rows="4" maxlength="500" placeholder="Enter project description..."></textarea>
                                                <div class="form-text"><span id="descCount">0</span>/500</div>
                                            </div>


                                            <div class="mb-3">
                                                <label class="form-label">Tech Stack</label>
                                                <div class="input-group mb-2">
                                                    <input type="text" id="techInput" class="form-control" placeholder="Type a tech and press Enter" />
                                                    <button class="btn btn-outline-secondary" type="button" id="addTech">Add</button>
                                                </div>
                                                <div id="chips"></div>
                                            </div>
                                        </div>

                                        <div class="modal-footer">
                                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                                            <button type="submit" class="btn btn-primary">Save</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>


        </div>









    </>
}