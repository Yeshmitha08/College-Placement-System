import { useNavigate } from "react-router-dom"

export default function Adminoverview() {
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
        <div className="row row-cols-6 m-0">
            <div className="col">
                <div className="card m-3 p-2 d-flex justify-content-center align-items-center">
                    <p className="p-0 m-0 mt-1 fontsmall">Total</p>
                    <h6 className="p-0 m-0" style={{ fontSize: "20px" }}>1,250</h6>

                </div>
            </div>

            <div className="col">
                <div className="card m-3 p-2 d-flex justify-content-center align-items-center">
                    <p className="p-0 m-0 mt-1 fontsmall">Companies</p>
                    <h6 className="p-0 m-0" style={{ fontSize: "20px" }}>85</h6>

                </div>
            </div>
            <div className="col">
                <div className="card m-3 p-2 d-flex justify-content-center align-items-center">
                    <p className="p-0 m-0 mt-1 fontsmall">Active Jobs</p>
                    <h6 className="p-0 m-0" style={{ fontSize: "20px" }}>142</h6>

                </div>
            </div>
            <div className="col">
                <div className="card m-3 p-2 d-flex justify-content-center align-items-center">
                    <p className="p-0 m-0 mt-1 fontsmall">Applications</p>
                    <h6 className="p-0 m-0" style={{ fontSize: "20px" }}>3,240</h6>

                </div>
            </div>
            <div className="col">
                <div className="card m-3 p-2 d-flex justify-content-center align-items-center">
                    <p className="p-0 m-0 mt-1 fontsmall">Placements</p>
                    <h6 className="p-0 m-0" style={{ fontSize: "20px" }}>180</h6>

                </div>
            </div>
            <div className="col">
                <div className="card m-3 p-2 d-flex justify-content-center align-items-center">
                    <p className="p-0 m-0 mt-1 fontsmall">Uptime</p>
                    <h6 className="p-0 m-0" style={{ fontSize: "20px" }}>99.9%</h6>

                </div>
            </div>

        </div>


        {/* Second row */}
        <div className="row m-0">
            <div className="col-6 ">
                <div className="card m-3 p-3 h-100">


                    <p className="p-0 m-0 mt-1 ">Recent Activity</p>
                    <p className="p-0 m-0 fontsmall text-muted">Latest system activities and events</p>

                    <div className="card mt-2 ps-5">
                        <p className="p-0 m-0 mt-1" style={{ fontSize: "14px" }}>John Doe</p>
                        <p className="p-0 m-0 fontsmall text-muted">2 hours ago</p>

                    </div>


                    <div className="card mt-2 ps-5">
                        <p className="p-0 m-0 mt-1 " style={{ fontSize: "14px" }}>TechCorp Inc.</p>
                        <p className="p-0 m-0 fontsmall text-muted">4 hours ago</p>

                    </div>
                    <div className="card mt-2 ps-5">
                        <p className="p-0 m-0 mt-1  " style={{ fontSize: "14px" }}>Google</p>
                        <p className="p-0 m-0 fontsmall text-muted">Software Engineer position</p>
                        <p className="p-0 m-0 fontsmall text-muted">6 hours ago</p>

                    </div>
                    <div className="card mt-2 ps-5">
                        <p className="p-0 m-0 mt-1 " style={{ fontSize: "14px" }}>Jane Smith at Microsoft</p>
                        <p className="p-0 m-0 fontsmall text-muted">1 day ago</p>

                    </div>
                    <div className="card mt-2 ps-5">
                        <p className="p-0 m-0 mt-1 " style={{ fontSize: "14px" }}>Database backup completed</p>
                        <p className="p-0 m-0 fontsmall text-muted">1 day ago</p>

                    </div>



                </div>

            </div>
            <div className="col-6">
                <div className="card m-3 p-3 h-100">


                    <p className="p-0 m-0 mt-1 ">System Alerts</p>
                    <p className="p-0 m-0 fontsmall text-muted">Important system notifications</p>

                    <div className="card mt-2 ps-5 d-flex flex-row justify-content-between pe-3 pt-2 ">
                        <div>
                            <p className="p-0 m-0 mt-1" style={{ fontSize: "14px" }}>High server load detected</p>
                            <p className="p-0 m-0 fontsmall text-muted">1 hour ago</p>
                        </div>

                        <div>
                            <span className="badge bg-danger">warning</span>
                        </div>

                    </div>
                    <div className="card mt-2 ps-5 d-flex flex-row justify-content-between pe-3 pt-2 ">
                        <div>
                            <p className="p-0 m-0 mt-1" style={{ fontSize: "14px" }}>Weekly backup completed successfully</p>
                            <p className="p-0 m-0 fontsmall text-muted">6 hour ago</p>
                        </div>

                        <div>
                            <span className="badge bg-secondary">info</span>
                        </div>

                    </div>
                    <div className="card mt-2 ps-5 d-flex flex-row justify-content-between pe-3 pt-2 ">
                        <div>
                            <p className="p-0 m-0 mt-1" style={{ fontSize: "14px" }}>
                                System maintenance completed</p>
                            <p className="p-0 m-0 fontsmall text-muted">2 days ago</p>
                        </div>

                        <div>
                            <span className="badge bg-primary">success</span>
                        </div>

                    </div>






                </div>

            </div>
        </div>


        {/* Third row */}
        <div className="row m-0 mt-3 gap-0">
            <div className="col-6 me-0">
                <div className="card m-3 p-3">
                    <p className="p-0 m-0 mt-1 ">Top Companies</p>
                    <p className="p-0 m-0 fontsmall text-muted">Most active companies this month</p>
                    <div class="table-responsive" style={{ fontSize: "13px" }}>
                        <table class="table   align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Company</th>
                                    <th>Jobs</th>
                                    <th>Applications</th>
                                    <th>Placements</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Google</td>
                                    <td>12</td>
                                    <td>450</td>
                                    <td>8</td>
                                </tr>
                                <tr>
                                    <td>Microsoft</td>
                                    <td>8</td>
                                    <td>320</td>
                                    <td>6</td>
                                </tr>
                                <tr>
                                    <td>Amazon</td>
                                    <td>15</td>
                                    <td>680</td>
                                    <td>12</td>
                                </tr>
                                <tr>
                                    <td>Apple</td>
                                    <td>6</td>
                                    <td>280</td>
                                    <td>4</td>
                                </tr>
                                <tr>
                                    <td>Meta</td>
                                    <td>10</td>
                                    <td>390</td>
                                    <td>7</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>

            </div>

            <div className="col-6 ms-0">
                <div className="card m-3 p-3">
                    <p className="p-0 m-0 mt-1 ">Top Students</p>
                    <p className="p-0 m-0 fontsmall text-muted">Most active students this month</p>
                    <div class="table-responsive" style={{ fontSize: "13px" }}>
                        <table class="table   align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Student</th>
                                    <th>	Applications</th>
                                    <th>	Interviews</th>
                                    <th>Offers</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Alice Johnson</td>
                                    <td>15</td>
                                    <td>8</td>
                                    <td>3</td>
                                </tr>
                                <tr>
                                    <td>Bob Smith</td>
                                    <td>12</td>
                                    <td>6</td>
                                    <td>2</td>
                                </tr>
                                <tr>
                                    <td>Carol Davis</td>
                                    <td>18</td>
                                    <td>10</td>
                                    <td>4</td>
                                </tr>
                                <tr>
                                    <td>David Wilson</td>
                                    <td>9</td>
                                    <td>5</td>
                                    <td>2</td>
                                </tr>
                                <tr>
                                    <td>Eva Brown</td>
                                    <td>14</td>
                                    <td>7</td>
                                    <td>3   </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>

            </div>

        </div>


    </>
}