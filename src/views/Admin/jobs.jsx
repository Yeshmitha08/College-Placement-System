import { useNavigate } from "react-router-dom"

export default function AdminJobs() {
    const navigate = useNavigate();
    return <>
        
        <ul className="nav justify-content-start ">
            <li className="nav-item">
                <a className="nav-link" onClick={() => navigate('/admin/adminoverview')}>Overview</a>
            </li>
            <li className="nav-item">
                <a className="nav-link" onClick={() => navigate('/admin/analytics')}>Analytics</a>
            </li>
            <li className="nav-item">
                <a className="nav-link" onClick={() => navigate('/admin/user')}>Users</a>
            </li>
            <li className="nav-item">
                <a className="nav-link active" aria-current="page" onClick={() => navigate('/admin/adminjob')}>Jobs</a>
            </li>
        </ul>

        {/* First row */}
        <div className="p-3">
            <p className="p-0 m-0 mt-1" style={{ fontSize: "20px" }}>Job Management</p>
            <p className="p-0 m-0 text-muted" style={{ fontSize: "14px" }}>Manage job postings, status, and applications</p>
        </div>

       {/* Second row */}
        <div className="card shadow-sm border-0 m-3 p-4">
            <div className="d-flex flex-row flex-wrap align-items-center gap-2">

                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Search jobs by title or company..."
                />

                <div>
                    <select className="form-select" style={{ width: "10rem", fontSize: "13px" }}>
                        <option selected>All Types</option>
                        <option value="full-time">Full-Time</option>
                        <option value="internship">Internship</option>
                        <option value="part-time">Part-Time</option>
                    </select>
                </div>

                <div>
                    <select className="form-select" style={{ width: "10rem", fontSize: "13px" }}>
                        <option selected>All Status</option>
                        <option value="active">Active</option>
                        <option value="closed">Closed</option>
                        <option value="pending">Pending</option>
                    </select>
                </div>

                <div className="d-flex justify-content-center align-items-center text-center">
                    <button className="btn btn-primary ms-2" type="button" data-bs-toggle="modal" data-bs-target="#addJobModal" style={{ width: "8rem", height: "2.1rem" }}>Post Job</button>

                    <div className="modal fade" id="addJobModal" tabIndex="-1" aria-labelledby="addJobModalLabel" aria-hidden="true">
                        <div className="modal-dialog">
                            <div className="modal-content">

                                <div className="modal-header">
                                    <h5 className="modal-title" id="addJobModalLabel">Post New Job</h5>
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>

                                <div className="modal-body">
                                    <form id="addJobForm">
                                        <div className="mb-3">
                                            <label className="form-label">Job Title</label>
                                            <input type="text" className="form-control" name="title" required />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Company</label>
                                            <input type="text" className="form-control" name="company" required />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Department</label>
                                            <select className="form-select" name="department" required>
                                                <option selected disabled>Choose department</option>
                                                <option value="CSE">CSE</option>
                                                <option value="IT">IT</option>
                                                <option value="ECE">ECE</option>
                                                <option value="EEE">EEE</option>
                                                <option value="Business">Business</option>
                                            </select>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Job Type</label>
                                            <select className="form-select" name="type" required>
                                                <option value="full-time">Full-Time</option>
                                                <option value="internship">Internship</option>
                                                <option value="part-time">Part-Time</option>
                                            </select>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Status</label>
                                            <select className="form-select" name="status" required>
                                                <option value="active">Active</option>
                                                <option value="closed">Closed</option>
                                                <option value="pending">Pending</option>
                                            </select>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Description</label>
                                            <textarea className="form-control" rows="3" name="description"></textarea>
                                        </div>
                                    </form>
                                </div>

                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                                    <button type="submit" form="addJobForm" className="btn btn-primary">Post Job</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        {/* Third row */}
        <div className="card shadow-sm border-0 m-3 p-3">
            <p className="p-0 m-0 mt-1" style={{ fontSize: "15px" }}>Jobs (3)</p>
            <p className="p-0 m-0 text-muted fontsmall">Manage job postings and applications</p>
            <div className="table-responsive" style={{ fontSize: "13px" }}>
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Job Title</th>
                            <th>Company</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Posted On</th>
                            <th>Applications</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Software Engineer</td>
                            <td>TechCorp</td>
                            <td>Full-Time</td>
                            <td><span className="badge green">Active</span></td>
                            <td>Sept 30, 2025</td>
                            <td>12 applications</td>
                            <td>
                                <div className="dropdown">
                                    <button className="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul className="dropdown-menu">
                                        <li><a className="dropdown-item">View Details</a></li>
                                        <li><a className="dropdown-item">Edit Job</a></li>
                                        <li><a className="dropdown-item text-danger">Delete Job</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>Data Analyst</td>
                            <td>Global Solutions</td>
                            <td>Internship</td>
                            <td><span className="badge yellow">Pending</span></td>
                            <td>Sept 25, 2025</td>
                            <td>8 applications</td>
                            <td>
                                <div className="dropdown">
                                    <button className="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul className="dropdown-menu">
                                        <li><a className="dropdown-item">View Details</a></li>
                                        <li><a className="dropdown-item">Edit Job</a></li>
                                        <li><a className="dropdown-item text-danger">Delete Job</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>Business Manager</td>
                            <td>ConsultCorp</td>
                            <td>Part-Time</td>
                            <td><span className="badge gray text-dark">Closed</span></td>
                            <td>Aug 20, 2025</td>
                            <td>5 applications</td>
                            <td>
                                <div className="dropdown">
                                    <button className="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">Actions</button>
                                    <ul className="dropdown-menu">
                                        <li><a className="dropdown-item">View Details</a></li>
                                        <li><a className="dropdown-item">Edit Job</a></li>
                                        <li><a className="dropdown-item text-danger">Delete Job</a></li>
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
