export default function Interviewform() {
    return <>
        <div>

            <b className="d-flex justify-content-center align-items-center  mt-5" style={{ fontSize: "14px" }}>ADRA PRODUCT STUDIO - COIMBATORE</b>
        </div>
        <div className="table-responsive mt-3" style={{ fontSize: "14px", marginLeft: "8rem", marginRight: "8rem" }}>
            <table
                className="table table-bordered text-center"
                style={{ width: "100%", tableLayout: "fixed", border: "1px solid black" }}
            >
                <tbody>
                    {/* First row */}
                    <tr>
                        <th colSpan="6">Candidate Information Form</th>
                        <td colSpan="6" className="text-start">Adra Product Studio, Coimbatore</td>
                    </tr>

                    {/* Second row */}
                    <tr>
                        <td colSpan="6">Recent Photo</td>
                        <td className="text-start" colSpan="2">Interview Date</td>
                        <td colSpan="4"></td>
                    </tr>

                    <tr>
                        <td colSpan="6" style={{height:"9rem"}}></td>
                       
                        {/* <td colSpan="6"></td> */}
                    </tr>




                    {/* Third row */}
                    <tr>
                        <td colSpan="1">1</td>
                        <td className="text-start" colSpan="3">Full Name</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Fourth row */}
                    <tr>
                        <td colSpan="1">2</td>
                        <td className="text-start" colSpan="3">Age</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Fifth row */}
                    <tr>
                        <td colSpan="1">3</td>
                        <td className="text-start" colSpan="3">Phone No</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Sixth row */}
                    <tr>
                        <td colSpan="1">4</td>
                        <td className="text-start" colSpan="3">Email ID</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Seventh row */}
                    <tr>
                        <td colSpan="1">5</td>
                        <td className="text-start" colSpan="3">Gender</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Eighth row */}
                    <tr>
                        <td colSpan="1">6</td>
                        <td className="text-start" style={{ height: "6rem" }} colSpan="3">Address At Present</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Ninth row */}
                    <tr>
                        <td colSpan="1">7</td>
                        <td className="text-start" colSpan="3">Parent/Husband Name</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Tenth row */}
                    <tr>
                        <td colSpan="1">8</td>
                        <td className="text-start" colSpan="3">Parent/Husband Occupation</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Eleventh row */}
                    <tr>
                        <td colSpan="1">9</td>
                        <td className="text-start" colSpan="11">Family Profile</td>
                    </tr>

                    {/* Twelfth row */}
                    <tr>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">Married (Y/N)</td>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">Children & Age (if any)</td>
                        <td colSpan="4"></td>
                    </tr>

                    {/* Thirteenth row */}
                    <tr>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">Brother/Sister</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Fourteenth row */}
                    <tr>
                        <td colSpan="1">10</td>
                        <td className="text-start" style={{ height: "6rem" }} colSpan="3">Address (Cbe if Any)</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* Fifteenth row */}
                    <tr>
                        <td colSpan="1">11</td>
                        <td className="text-start" style={{ height: "4rem" }} colSpan="3">Academics & Education</td>
                        <td className="text-center" style={{ height: "4rem" }} colSpan="2">10th</td>
                        <td className="text-center" style={{ height: "4rem" }} colSpan="2">12th/Diploma</td>
                        <td className="text-center" style={{ height: "4rem" }} colSpan="2">Degree</td>
                        <td className="text-center" style={{ height: "4rem" }} colSpan="2">Aptitude Score (To be filled by interviewer)</td>
                    </tr>

                    {/* Sixteenth row */}
                    <tr>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">College/School</td>
                        <td className="text-start" colSpan="2"></td>
                        <td className="text-start" colSpan="2"></td>
                        <td className="text-start" colSpan="2"></td>
                        <td className="text-start" colSpan="1" >Technical </td>
                        <td className="text-start" colSpan="1" >Quantitative </td>
                    </tr>

                    {/* Seventeenth row */}
                    <tr>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">Marks/Percentage</td>
                        <td className="text-start" colSpan="2"></td>
                        <td className="text-start" colSpan="2"></td>
                        <td className="text-start" colSpan="2"></td>
                        <td className="text-start" colSpan="1" ></td>
                        <td className="text-start" colSpan="1" ></td>
                    </tr>

                    {/* Eighteenth row */}
                    <tr>
                        <td colSpan="1">12</td>
                        <td className="text-start" colSpan="3" style={{ height: "6rem" }}>Work Experience (if Any)</td>
                        <td colSpan="8"></td>
                    </tr>



                    {/* Nineteenth row */}
                    <tr>
                        <td colSpan="1" rowSpan="2">13</td>
                        <td className="text-start" colSpan="3">Present Salary if applicable</td>
                        <td colSpan="8"></td>

                    </tr>


                    {/*  Twentieth row */}
                    <tr>

                        <td className="text-start" colSpan="3">Expecting Salary</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/*  21st row */}

                    <tr>
                        <td colSpan="1" >14</td>

                        <td className="text-start" colSpan="3" style={{ height: "6rem" }}>Remarks and Questions if any</td>
                        <td colSpan="8"></td>
                    </tr>


                    {/* 22nd row */}
                    <tr>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">Name</td>
                        <td colSpan="8"></td>
                    </tr>


                    {/* 23rd row */}
                    <tr>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">Signature</td>
                        <td colSpan="8"></td>
                    </tr>

                    {/* 24th row */}
                    <tr>
                        <td colSpan="1"></td>
                        <td className="text-start" colSpan="3">Date</td>
                        <td colSpan="8"></td>
                    </tr>

                </tbody>
            </table>
        </div>


    </>
}