import { useNavigate } from "react-router-dom"

export default function Applications() {
    const navigate = useNavigate();
    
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
        <div className="row row-cols-6 m-0 ">
            <div className="col">
                <div className="card p-3 mt-3 m-2 d-flex justify-content-center align-items-center">
                    <h6 className="p-0 m-0" style={{ fontSize: "20px" }}>4 </h6>
                    <p className="p-0 m-0 mt-1 fontsmall">Total</p>
                </div>
            </div>

            <div className="col">
                <div className="card p-3 mt-3 m-3 d-flex justify-content-center align-items-center">
                    <h6 className="p-0 m-0 text-primary" style={{ fontSize: "20px" }}>0 </h6>
                    <p className="p-0 m-0 mt-1 fontsmall">Submitted</p>
                </div>
            </div>

            <div className="col">
                <div className="card p-3 mt-3 m-3 d-flex justify-content-center align-items-center">
                    <h6 className="p-0 m-0" style={{ fontSize: "20px", color: "orange" }}>1 </h6>
                    <p className="p-0 m-0 mt-1 fontsmall">Reviewing</p>
                </div>
            </div>

            <div className="col">
                <div className="card p-3 mt-3 m-3 d-flex justify-content-center align-items-center">
                    <h6 className="p-0 m-0" style={{ fontSize: "20px", color: "violet" }}>1 </h6>
                    <p className="p-0 m-0 mt-1 fontsmall">Interview
                    </p>
                </div>
            </div>

            <div className="col">
                <div className="card p-3 mt-3 m-3 d-flex justify-content-center align-items-center">
                    <h6 className="p-0 m-0 text-success" style={{ fontSize: "20px" }}>1 </h6>
                    <p className="p-0 m-0 mt-1 fontsmall">Offered</p>
                </div>
            </div>

            <div className="col">
                <div className="card p-3 mt-3 m-3 d-flex justify-content-center align-items-center">
                    <h6 className="p-0 m-0 text-danger" style={{ fontSize: "20px" }}>1</h6>
                    <p className="p-0 m-0 mt-1 fontsmall">Rejected</p>
                </div>
            </div>
        </div>

        {/* Second row */}
        <div className="card p-3 mt-3 m-3 ">
            <p className="p-0 m-0" style={{ fontSize: "14px" }}>My Applications</p>
            <p className="p-0 m-0 text-muted fontsmall">Track the status of all your job applications</p>
            <div className="row">
                <div className="col-12">
                    <nav>
                        <div className="nav nav-tabs" id="nav-tab" role="tablist">
                            <button className="nav-link active" id="nav-all-tab" data-bs-toggle="tab" data-bs-target="#nav-all"
                                type="button" role="tab" aria-controls="nav-all" aria-selected="true" style={{ fontSize: "13px" }}>
                                All(4)
                            </button>
                            <button className="nav-link" id="nav-submitted-tab" data-bs-toggle="tab" data-bs-target="#nav-submitted"
                                type="button" role="tab" aria-controls="nav-submitted" aria-selected="false" style={{ fontSize: "13px" }}>
                                Submitted(0)
                            </button>
                            <button className="nav-link" id="nav-reviewing-tab" data-bs-toggle="tab" data-bs-target="#nav-reviewing"
                                type="button" role="tab" aria-controls="nav-reviewing" aria-selected="false" style={{ fontSize: "13px" }}>
                                Reviewing(1)
                            </button>
                            <button className="nav-link" id="nav-interview-tab" data-bs-toggle="tab" data-bs-target="#nav-interview"
                                type="button" role="tab" aria-controls="nav-interview" aria-selected="false" style={{ fontSize: "13px" }}>
                                Interview(1)
                            </button>
                            <button className="nav-link" id="nav-offered-tab" data-bs-toggle="tab" data-bs-target="#nav-offered"
                                type="button" role="tab" aria-controls="nav-offered" aria-selected="false" style={{ fontSize: "13px" }}>
                                Offered(1)
                            </button>
                            <button className="nav-link" id="nav-rejected-tab" data-bs-toggle="tab" data-bs-target="#nav-rejected"
                                type="button" role="tab" aria-controls="nav-rejected" aria-selected="false" style={{ fontSize: "13px" }}>
                                Rejected(1)
                            </button>
                        </div>
                    </nav>
                </div>

                <div className="col-12">
                    <div className="tab-content" id="nav-tabContent">


                        {/* All applications */}
                        <div className="tab-pane fade show active p-3" id="nav-all" role="tabpanel" aria-labelledby="nav-all-tab">
                            <div class="">


                                <div class="table-responsive">
                                    <table class="table align-middle" style={{ fontSize: "13px" }}>
                                        <thead>
                                            <tr>
                                                <th>Position</th>
                                                <th>Company</th>
                                                <th>Applied Date</th>
                                                <th>Status</th>
                                                <th>Next Step</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Software Engineer Intern</td>
                                                <td>Google</td>
                                                <td>2025-10-15</td>
                                                <td><span class="badge violet">Interview</span></td>
                                                <td><i class="bi bi-calendar-event"></i> Interview 2025-10-25</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop5" style={{ height: "1.7rem" }}>View Details</button>
                                                    <div class="modal fade" id="staticBackdrop5" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                                        <div class="modal-dialog">
                                                            <div class="modal-content ">
                                                                <div class="d-flex justify-content-end pt-2 pe-2">
                                                                    <button type="button" class="btn-close text-end" data-bs-dismiss="modal" aria-label="Close"></button>
                                                                </div>





                                                                <div class="modal-body">
                                                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>Software Engineer Intern at Google</p>
                                                                    <p className="p-0 m-0 text-muted fontsmall">Application submitted on 2025-10-15</p>

                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Current Status</p>
                                                                        <p ><span class="badge violet">Interview</span></p>
                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Notes</p>
                                                                        <p className="p-0 m-0 text-muted fontsmall">Application submitted on 2025-10-15</p>

                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "15px" }}>Application Timeline</p>
                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Submitted</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application has been successfully submitted</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-15</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Under Review
                                                                                </p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application is being reviewed by the hiring team</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-18</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Interview Scheduled</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Technical interview scheduled for January 25th</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-20</p>


                                                                            </div>


                                                                        </div>


                                                                    </div>

                                                                </div>
                                                                <div class="modal-footer d-flex justify-content-start">
                                                                    <button type="button" class="btn btn-secondary fontsmall" data-bs-dismiss="modal" style={{ height: "1.7rem" }}>Add Note</button>
                                                                    <button type="button" class="btn btn-secondary fontsmall" style={{ height: "1.7rem" }}>Schedule Follow-up</button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div> </td>

                                            </tr>
                                            <tr>
                                                <td>Frontend Developer</td>
                                                <td>Microsoft</td>
                                                <td>2025-10-12</td>
                                                <td><span class="badge yellow">Reviewing</span></td>
                                                <td className="text-muted">Wait for response</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop6" style={{ height: "1.7rem" }}>View Details</button>
                                                    <div class="modal fade" id="staticBackdrop6" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                                        <div class="modal-dialog">
                                                            <div class="modal-content ">
                                                                <div class="d-flex justify-content-end pt-2 pe-2">
                                                                    <button type="button" class="btn-close text-end" data-bs-dismiss="modal" aria-label="Close"></button>
                                                                </div>





                                                                <div class="modal-body">
                                                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                                                                        Frontend Developer at Microsoft</p>
                                                                    <p className="p-0 m-0 text-muted fontsmall">Application submitted on 2025-10-12</p>

                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Current Status</p>
                                                                        <p ><span class="badge yellow">Reviewing</span></p>
                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Notes</p>
                                                                        <p className="p-0 m-0 text-muted fontsmall">Strong match for React skills. Portfolio reviewed positively.5</p>

                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0 mt-2" style={{ fontSize: "15px" }}>Application Timeline</p>
                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Submitted</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application has been successfully submitted</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-12</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Under Review
                                                                                </p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application is being reviewed by the hiring team</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-14</p>


                                                                            </div>


                                                                        </div>




                                                                    </div>

                                                                </div>
                                                                <div class="modal-footer d-flex justify-content-start">
                                                                    <button type="button" class="btn btn-secondary fontsmall" data-bs-dismiss="modal" style={{ height: "1.7rem" }}>Add Note</button>
                                                                    <button type="button" class="btn btn-secondary fontsmall" style={{ height: "1.7rem" }}>Schedule Follow-up</button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div></td>
                                            </tr>
                                            <tr>
                                                <td>Data Science Intern</td>
                                                <td>Netflix</td>
                                                <td>2025-10-10</td>
                                                <td><span class="badge green">Offered</span></td>
                                                <td className="text-success">Respond to offer</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop7" style={{ height: "1.7rem" }}>View Details</button>
                                                    <div class="modal fade" id="staticBackdrop7" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                                        <div class="modal-dialog">
                                                            <div class="modal-content ">
                                                                <div class="d-flex justify-content-end pt-2 pe-2">
                                                                    <button type="button" class="btn-close text-end" data-bs-dismiss="modal" aria-label="Close"></button>
                                                                </div>





                                                                <div class="modal-body">
                                                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                                                                        Data Science Intern at Netflix</p>
                                                                    <p className="p-0 m-0 text-muted fontsmall">Application submitted on 2025-10-10</p>

                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Current Status</p>
                                                                        <p ><span class="badge green">Offered</span></p>
                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Notes</p>
                                                                        <p className="p-0 m-0 text-muted fontsmall">Received offer! Need to respond by November 30th.</p>

                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0 mt-2" style={{ fontSize: "15px" }}>Application Timeline</p>
                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Submitted</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application has been successfully submitted</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-10</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                                                                                    Phone Screen
                                                                                </p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Completed initial phone screening</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-12</p>


                                                                            </div>


                                                                        </div>
                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>

                                                                                    Final Interview
                                                                                </p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Completed final round interview</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-16</p>


                                                                            </div>



                                                                        </div>
                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>

                                                                                    Offer Extended
                                                                                </p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Offer Extended</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-18</p>


                                                                            </div>


                                                                        </div>




                                                                    </div>

                                                                </div>
                                                                <div class="modal-footer d-flex justify-content-start">
                                                                    <button type="button" class="btn btn-secondary fontsmall" data-bs-dismiss="modal" style={{ height: "1.7rem" }}>Add Note</button>
                                                                    <button type="button" class="btn btn-secondary fontsmall" style={{ height: "1.7rem" }}>Schedule Follow-up</button>
                                                                    <button type="button" class="btn btn-primary fontsmall" style={{ height: "1.7rem" }}>Accept Offer</button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div></td>
                                            </tr>
                                            <tr>
                                                <td>Backend Engineer</td>
                                                <td>Spotify</td>
                                                <td>2025-10-08</td>
                                                <td><span class="badge red">Rejected</span></td>
                                                <td>-</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop8" style={{ height: "1.7rem" }}>View Details</button>
                                                    <div class="modal fade" id="staticBackdrop8" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                                        <div class="modal-dialog">
                                                            <div class="modal-content ">
                                                                <div class="d-flex justify-content-end pt-2 pe-2">
                                                                    <button type="button" class="btn-close text-end" data-bs-dismiss="modal" aria-label="Close"></button>
                                                                </div>





                                                                <div class="modal-body">
                                                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>Backend Engineer at Spotify</p>
                                                                    <p className="p-0 m-0 text-muted fontsmall">Application submitted on 2025-10-08</p>

                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Current Status</p>
                                                                        <p ><span class="badge red">Rejected</span></p>
                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Notes</p>
                                                                        <p className="p-0 m-0 text-muted fontsmall">Not selected for this position. Great experience overall.</p>

                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "15px" }}>Application Timeline</p>
                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Submitted</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application has been successfully submitted</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-08</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                                                                                    Application Reviewed
                                                                                </p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application has been reviewed</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-10</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Not Selected</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Thank you for your interest. We will keep your profile for future opportunities.</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-15</p>


                                                                            </div>


                                                                        </div>


                                                                    </div>

                                                                </div>
                                                                <div class="modal-footer d-flex justify-content-start">
                                                                    <button type="button" class="btn btn-secondary fontsmall" data-bs-dismiss="modal" style={{ height: "1.7rem" }}>Add Note</button>
                                                                    <button type="button" class="btn btn-primary fontsmall" style={{ height: "1.7rem" }}>Schedule Follow-up</button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </div>


                        {/* Submitted */}
                        <div className="tab-pane fade p-3" id="nav-submitted" role="tabpanel" aria-labelledby="nav-submitted-tab">
                            <div class="">


                                <div class="table-responsive">
                                    <table class="table align-middle" style={{ fontSize: "13px" }}>
                                        <thead>
                                            <tr>
                                                <th>Position</th>
                                                <th>Company</th>
                                                <th>Applied Date</th>
                                                <th>Status</th>
                                                <th>Next Step</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>

                                    </table>
                                </div>
                            </div>
                        </div>


                        {/* Reviewing */}
                        <div className="tab-pane fade p-3" id="nav-reviewing" role="tabpanel" aria-labelledby="nav-reviewing-tab">
                            <div class="">


                                <div class="table-responsive">
                                    <table class="table align-middle" style={{ fontSize: "13px" }}>
                                        <thead>
                                            <tr>
                                                <th>Position</th>
                                                <th>Company</th>
                                                <th>Applied Date</th>
                                                <th>Status</th>
                                                <th>Next Step</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Frontend Developer</td>
                                                <td>Microsoft</td>
                                                <td>2025-10-12</td>
                                                <td><span class="badge yellow">Reviewing</span></td>
                                                <td className="text-muted">Wait for response</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop6" style={{ height: "1.7rem" }}>View Details</button></td>
                                            </tr>



                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>


                        {/* Interview */}
                        <div className="tab-pane fade p-3" id="nav-interview" role="tabpanel" aria-labelledby="nav-interview-tab">
                            <div class="">


                                <div class="table-responsive">
                                    <table class="table align-middle" style={{ fontSize: "13px" }}>
                                        <thead>
                                            <tr>
                                                <th>Position</th>
                                                <th>Company</th>
                                                <th>Applied Date</th>
                                                <th>Status</th>
                                                <th>Next Step</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Software Engineer Intern</td>
                                                <td>Google</td>
                                                <td>2025-10-15</td>
                                                <td><span class="badge violet">Interview</span></td>
                                                <td><i class="bi bi-calendar-event"></i> Interview 2025-10-25</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop5" style={{ height: "1.7rem" }}>View Details</button>
                                                    <div class="modal fade" id="staticBackdrop5" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                                        <div class="modal-dialog">
                                                            <div class="modal-content ">
                                                                <div class="d-flex justify-content-end pt-2 pe-2">
                                                                    <button type="button" class="btn-close text-end" data-bs-dismiss="modal" aria-label="Close"></button>
                                                                </div>





                                                                <div class="modal-body">
                                                                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>Software Engineer Intern at Google</p>
                                                                    <p className="p-0 m-0 text-muted fontsmall">Application submitted on 2025-10-15</p>

                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Current Status</p>
                                                                        <p ><span class="badge violet">Interview</span></p>
                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>Notes</p>
                                                                        <p className="p-0 m-0 text-muted fontsmall">Application submitted on 2025-10-15</p>

                                                                    </div>
                                                                    <div>

                                                                        <p className="p-0 m-0" style={{ fontSize: "15px" }}>Application Timeline</p>
                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Submitted</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application has been successfully submitted</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-15</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Application Under Review
                                                                                </p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Your application is being reviewed by the hiring team</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-18</p>


                                                                            </div>


                                                                        </div>

                                                                        <div className="d-flex justify-content-between">
                                                                            <div className="p-3" >

                                                                                <p className="p-0 m-0" style={{ fontSize: "14px" }}>Interview Scheduled</p>
                                                                                <p className="p-0 m-0 text-muted fontsmall">Technical interview scheduled for January 25th</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="p-0 m-0 text-muted fontsmall mt-3">2025-10-20</p>


                                                                            </div>


                                                                        </div>


                                                                    </div>

                                                                </div>
                                                                <div class="modal-footer d-flex justify-content-start">
                                                                    <button type="button" class="btn btn-secondary fontsmall" data-bs-dismiss="modal" style={{ height: "1.7rem" }}>Add Note</button>
                                                                    <button type="button" class="btn btn-primary fontsmall" style={{ height: "1.7rem" }}>Schedule Follow-up</button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>


                                            </tr>



                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>


                        {/* offered */}
                        <div className="tab-pane fade p-3" id="nav-offered" role="tabpanel" aria-labelledby="nav-offered-tab">
                            <div class="">


                                <div class="table-responsive">
                                    <table class="table align-middle" style={{ fontSize: "13px" }}>
                                        <thead>
                                            <tr>
                                                <th>Position</th>
                                                <th>Company</th>
                                                <th>Applied Date</th>
                                                <th>Status</th>
                                                <th>Next Step</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Data Science Intern</td>
                                                <td>Netflix</td>
                                                <td>2025-10-10</td>
                                                <td><span class="badge green">Offered</span></td>
                                                <td className="text-success">Respond to offer</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop8" style={{ height: "1.7rem" }}>View Details</button></td>
                                            </tr>



                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Rejected */}
                        <div className="tab-pane fade p-3" id="nav-rejected" role="tabpanel" aria-labelledby="nav-rejected-tab">
                            <div class="">


                                <div class="table-responsive">
                                    <table class="table align-middle" style={{ fontSize: "13px" }}>
                                        <thead>
                                            <tr>
                                                <th>Position</th>
                                                <th>Company</th>
                                                <th>Applied Date</th>
                                                <th>Status</th>
                                                <th>Next Step</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Backend Engineer</td>
                                                <td>Spotify</td>
                                                <td>2025-10-08</td>
                                                <td><span class="badge red">Rejected</span></td>
                                                <td>-</td>
                                                <td><button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop8" style={{ height: "1.7rem" }}>View Details</button></td>
                                            </tr>



                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>





        </div>


        {/* Third row */}
        <div className="card p-3 mt-3 m-3">
            <p className="p-0 m-0" style={{ fontSize: "14px" }}>Upcoming Interviews</p>
            <p className="p-0 m-0 text-muted fontsmall">Don't miss your scheduled interviews</p>
            <div className="card p-2 d-flex flex-row justify-content-between ">
                <div>
                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>Software Engineer Intern</p>
                    <p className="p-0 m-0 text-muted fontsmall">Google</p>
                    <p className="p-0 m-0 text-muted fontsmall">2024-01-25</p>
                </div>
                <div className="d-flex gap-2 mt-3 me-3">
                    <button className="btn btn-secondary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Add to Calendar</button>
                    <button className="btn btn-primary d-flex justify-content-between text-center align-items-center fontsmall" type="button" style={{ height: "1.7rem" }}>Prepare</button>

                </div>

            </div>




        </div>







    </>
}