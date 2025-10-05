import { useNavigate } from "react-router-dom"

export default function User() {
    const navigate = useNavigate()
    return <>
        <ul class="nav justify-content-start ">
            <li class="nav-item">
                <a class="nav-link active" aria-current="page" onClick={() => navigate('/admin/adminoverview')} >Overview</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" onClick={() => navigate('/admin/analytics')}>Analytics</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" onClick={() => navigate('/admin/user')}>Users</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" onClick={() => navigate('/admin/adminjob')}>Jobs</a>
            </li>
        </ul>


        {/* First row */}
        <div className="p-3" >
            <p className="p-0 m-0 mt-1" style={{ fontSize: "20px" }}>User Management</p>
            <p className="p-0 m-0  text-muted" style={{ fontSize: "14px" }}>Manage students, companies, and system administrators</p>
        </div>

    

        {/* Third row */}
        <div class="card shadow-sm border-0  profilelabel m-3 p-4">
            <div class="d-flex flex-row flex-wrap align-items-center gap-2">

                <input
                    type="text"
                    className="form-control  mb-2"
                    placeholder="Search users by name or email..."
                />

                <div class="profilelabel ">

                    <select className="form-select  form-control" id="jobType" style={{ width: "10rem", fontSize: "13px" }}  >
                        <option selected>All Roles</option>
                        <option value="full-time" >Students</option>
                        <option value="internship">Admin</option>

                    </select>
                </div>


                <div class="profilelabel">

                    <select className="form-select  form-control" id="jobType" style={{ width: "10rem", fontSize: "13px" }}  >
                        <option selected>All Status</option>
                        <option value="full-time" >Active</option>
                        <option value="internship">Inactive</option>
                        <option value="part-time">Pending</option>
                    </select>
                </div>

                <div className="d-flex justify-content-center align-items-center text-center">
                    <button className="btn btn-primary ms-2" type="button" data-bs-toggle="modal" data-bs-target="#addStudentModal" style={{ width: "8rem", height: "2.1rem" }}> Add User</button>




                   
                    <div class="modal fade" id="addStudentModal" tabindex="-1" aria-labelledby="addStudentModalLabel" aria-hidden="true">
                        <div class="modal-dialog">
                            <div class="modal-content">

                           
                                <div class="modal-header">
                                    <h5 class="modal-title" id="addStudentModalLabel">Add Student</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>

                             
                                <div class="modal-body">
                                    <form id="addStudentForm">

                                        
                                        <div class="mb-3">
                                            <label for="username" class="form-label">Username</label>
                                            <input type="text" class="form-control" id="username" name="username" required/>
                                        </div>

                                        
                                        <div class="mb-3">
                                            <label for="email" class="form-label">Email</label>
                                            <input type="email" class="form-control" id="email" name="email" required/>
                                        </div>

                                     
                                        <div class="mb-3">
                                            <label for="department" class="form-label">Department</label>
                                            <select class="form-select" id="department" name="department" required>
                                                <option selected disabled>Choose department</option>
                                                <option value="CSE">CSE</option>
                                                <option value="IT">IT</option>
                                                <option value="ECE">ECE</option>
                                                <option value="EEE">EEE</option>
                                                <option value="Commerce">Commerce</option>
                                            </select>
                                        </div>

                                    </form>
                                </div>

                               
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                                    <button type="submit" form="addStudentForm" class="btn btn-primary">Add Student</button>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>




            </div>
        </div>


        {/* Fourth row */}
        <div className="card shadow-sm border-0  m-3 p-3 ">
            <p className="p-0 m-0 mt-1" style={{ fontSize: "15px" }}>Users(5)</p>
            <p className="p-0 m-0  text-muted fontsmall">Manage user accounts and permissions</p>
            <div class="table-responsive" style={{ fontSize: "13px" }}>
                <table class="table table-hover align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>User</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Department/Industry</th>
                            <th>Last Login</th>
                            <th>Activity</th>
                            <th >Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <strong>Alice Johnson</strong><br />
                                <small class="text-muted">alice.johnson@college.edu</small>
                            </td>
                            <td>Student</td>
                            <td><span class="badge green">Active</span></td>
                            <td>Computer Science</td>
                            <td>2 hours ago</td>
                            <td>12 applications<br />1 placement</td>
                            <td>
                                <div class="dropdown">
                                    <button class="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" href="#">View Details</a></li>
                                        <li><a class="dropdown-item" href="#">Edit User</a></li>
                                        <li><a class="dropdown-item text-danger" >Delete user</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <strong>TechCorp Inc.</strong><br />
                                <small class="text-muted">hr@techcorp.com</small>
                            </td>
                            <td>Company</td>
                            <td><span class="badge green">Active</span></td>
                            <td>Technology</td>
                            <td>1 day ago</td>
                            <td>8 jobs posted<br />3 hires</td>
                            <td>
                                <div class="dropdown">
                                    <button class="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" >View Details</a></li>
                                        <li><a class="dropdown-item" >Edit User</a></li>
                                        <li><a class="dropdown-item text-danger" href="#">Delete user</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <strong>Bob Smith</strong><br />
                                <small class="text-muted">bob.smith@college.edu</small>
                            </td>
                            <td>Student</td>
                            <td><span class="badge gray text-dark">Inactive</span></td>
                            <td>Engineering</td>
                            <td>2 weeks ago</td>
                            <td>6 applications<br />0 placements</td>
                            <td>
                                <div class="dropdown">
                                    <button class="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" >View Details</a></li>
                                        <li><a class="dropdown-item" >Edit User</a></li>
                                        <li><a class="dropdown-item text-danger" >Delete user</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <strong>Global Solutions</strong><br />
                                <small class="text-muted">contact@globalsolutions.com</small>
                            </td>
                            <td>Company</td>
                            <td><span class="badge yellow ">Pending</span></td>
                            <td>Consulting</td>
                            <td>Never</td>
                            <td>2 jobs posted<br />0 hires</td>
                            <td>
                                <div class="dropdown">
                                    <button class="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" >View Details</a></li>
                                        <li><a class="dropdown-item" >Edit User</a></li>
                                        <li><a class="dropdown-item text-danger" >Delete user</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <strong>Carol Davis</strong><br />
                                <small class="text-muted">carol.davis@college.edu</small>
                            </td>
                            <td>Student</td>
                            <td><span class="badge green">Active</span></td>
                            <td>Business</td>
                            <td>3 hours ago</td>
                            <td>18 applications<br />2 placements</td>
                            <td>
                                <div class="dropdown">
                                    <button class="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" >View Details</a></li>
                                        <li><a class="dropdown-item" >Edit User</a></li>
                                        <li><a class="dropdown-item text-danger" >Delete user</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>

        </div>





    </>
}