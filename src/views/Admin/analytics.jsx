import { useNavigate } from "react-router-dom"
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    PieChart,
    BarChart,
    Bar,
    Pie,
    Cell,
    ResponsiveContainer
} from "recharts";


export default function Analytics() {
    const navigate = useNavigate();
    const data = [
        { month: "Jan", Applications: 300, Interviews: 150, Placements: 50 },
        { month: "Feb", Applications: 350, Interviews: 180, Placements: 60 },
        { month: "Mar", Applications: 400, Interviews: 200, Placements: 70 },
        { month: "Apr", Applications: 450, Interviews: 230, Placements: 80 },
        { month: "May", Applications: 500, Interviews: 270, Placements: 90 },
        { month: "Jun", Applications: 520, Interviews: 310, Placements: 95 },
        { month: "Jul", Applications: 560, Interviews: 330, Placements: 100 },
        { month: "Aug", Applications: 600, Interviews: 360, Placements: 110 },
        { month: "Sep", Applications: 640, Interviews: 380, Placements: 120 },
        { month: "Oct", Applications: 680, Interviews: 400, Placements: 130 },
        { month: "Nov", Applications: 700, Interviews: 390, Placements: 120 },
        { month: "Dec", Applications: 650, Interviews: 370, Placements: 110 },
    ];


    // Department-wise placement rates
    const departmentData = [
        { name: "Computer Science", percentage: 85, value: "85/100" },
        { name: "Engineering", percentage: 80, value: "72/90" },
        { name: "Business", percentage: 76, value: "65/85" },
        { name: "Mathematics", percentage: 75, value: "45/60" },
        { name: "Design", percentage: 69, value: "38/55" },
        { name: "Physics", percentage: 67, value: "28/42" },
    ];

    // Company type distribution
    const companyData = [
        { name: "Tech Giants", value: 35 },
        { name: "Startups", value: 28 },
        { name: "Consulting", value: 18 },
        { name: "Finance", value: 12 },
        { name: "Others", value: 7 },
    ];

    const COLORS = ["#3b82f6", "#22c55e", "#a855f7", "#f59e0b", "#ef4444"];

    const skillsData = [
        { name: "JavaScript", demand: 92, growth: 15 },
        { name: "Python", demand: 88, growth: 20 },
        { name: "React", demand: 85, growth: 12 },
        { name: "Node.js", demand: 78, growth: 12 },
        { name: "Data Science", demand: 80, growth: 25 },
        { name: "Cloud Computing", demand: 77, growth: 30 },
        { name: "Machine Learning", demand: 74, growth: 35 },
        { name: "UI/UX Design", demand: 70, growth: 8 },
    ];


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
            <p className="p-0 m-0 mt-1" style={{ fontSize: "20px" }}>Analytics Dashboard</p>
            <p className="p-0 m-0  text-muted" style={{ fontSize: "14px" }}>Comprehensive insights into placement performance and trends</p>
        </div>


        {/* Second row */}
        <div className="row m-2 ">
            <div className="col-3">
                <div className="card p-2 ps-3">
                    <p className="p-0 m-0  text-dark fontsmall" >Placement Rate</p>
                    <h5 className="p-0 m-0"  >78.5%</h5>
                    <p className="p-0 m-0 mt-1  text-success fontsmall" >+5.2% vs last period</p>
                </div>
            </div>


            <div className="col-3">
                <div className="card p-2 ps-3">
                    <p className="p-0 m-0  text-dark fontsmall" >Avg. Time to Hire</p>
                    <h5 className="p-0 m-0"  >24 days</h5>
                    <p className="p-0 m-0 mt-1  text-primary fontsmall" >-3 days improvement</p>
                </div>
            </div>
            <div className="col-3">
                <div className="card p-2 ps-3">
                    <p className="p-0 m-0  text-dark fontsmall" >Avg. Package</p>
                    <h5 className="p-0 m-0"  >₹8.5L</h5>
                    <p className="p-0 m-0 mt-1 fontsmall" style={{ color: "violet" }} >+12% increase</p>
                </div>
            </div>
            <div className="col-3">
                <div className="card p-2 ps-3">
                    <p className="p-0 m-0  text-dark fontsmall" >Active Recruiters</p>
                    <h5 className="p-0 m-0"  >142</h5>
                    <p className="p-0 m-0 mt-1 fontsmall" style={{ color: "orange" }} >+18 this month</p>
                </div>
            </div>
        </div>

        {/* Third row */}
        <div className="row m-3 ms-3">
            <div className="card p-3">
                <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                    Application & Placement Trends
                </p>
                <p className="p-0 m-0 fontsmall mt-1">
                    Monthly overview of applications, interviews, and successful placements
                </p>

                <div style={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer>
                        <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#588fe9ff" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorInterviews" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4bee87ff" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorPlacements" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                                </linearGradient>
                            </defs>

                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />

                            <Area
                                type="monotone"
                                dataKey="Applications"
                                stroke="#3b82f6"
                                fillOpacity={1}
                                fill="url(#colorApplications)"
                            />
                            <Area
                                type="monotone"
                                dataKey="Interviews"
                                stroke="#22c55e"
                                fillOpacity={1}
                                fill="url(#colorInterviews)"
                            />
                            <Area
                                type="monotone"
                                dataKey="Placements"
                                stroke="#a855f7"
                                fillOpacity={1}
                                fill="url(#colorPlacements)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>


        {/* Fourth row */}
        <div className="row m-2 ">
            <div className="col-6">
                <div className="card p-3 h-100">
                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                        Department-wise Placement Rates
                    </p>
                    <p className="p-0 m-0 fontsmall mt-1">
                        Success rates across different departments
                    </p>

                    {departmentData.map((dept, index) => (
                        <div key={index} className="mt-3">
                            <div className="d-flex justify-content-between">
                                <span>{dept.name}</span>
                                <span>{dept.percentage}% ({dept.value})</span>
                            </div>
                            <div className="progress" style={{ height: "8px" }}>
                                <div
                                    className="progress-bar"
                                    role="progressbar"
                                    style={{ width: `${dept.percentage}%`, backgroundColor: "#8b5cf6" }}
                                    aria-valuenow={dept.percentage}
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>




            </div>
            <div className="col-6">
                <div className="card p-3 h-100">
                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                        Company Type Distribution
                    </p>
                    <p className="p-0 m-0 fontsmall mt-1">
                        Breakdown of recruiting companies by type
                    </p>

                    <div style={{ width: "100%", height: 300 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={companyData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label={({ name, percent }) =>
                                        `${name}: ${(percent * 100).toFixed(0)}%`
                                    }
                                >
                                    {companyData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>


            </div>
        </div>

        {/* Fifth row */}
        <div className="row m-2">
            <div className="card m-3 p-3">
                <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                    Top Skills in Demand
                </p>
                <p className="p-0 m-0 fontsmall mt-1">
                    Most sought-after skills and their growth trends
                </p>

                <div style={{ width: "100%", height: 400 }}>
                    <ResponsiveContainer>
                        <BarChart data={skillsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="demand" fill="#3b82f6" name="Demand %" />
                            <Bar dataKey="growth" fill="#22c55e" name="Growth %" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>


        {/* Sixth row */}
        <div className="row m-2">
            <div className="col-4">
                <div className="card p-3 h-100">
                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                        Interview Success Rate
                    </p>

                    <div className="d-flex flex-column justify-content-center align-items-center mt-4">
                        <p className="p-0 m-0" style={{ fontSize: "25px" }}>
                            68.5%
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            Students converting interviews to offers
                        </p>
                    </div>
                    <div className="d-flex justify-content-between px-3 mt-3">
                        <p className="p-0 m-0 fontsmall mt-1">
                            First Round
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            85%
                        </p>

                    </div>
                    <div className="d-flex justify-content-between px-3">
                        <p className="p-0 m-0 fontsmall mt-1">
                            Technical Round
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            72%
                        </p>

                    </div>
                    <div className="d-flex justify-content-between px-3">
                        <p className="p-0 m-0 fontsmall mt-1">
                            Final Round
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            68%
                        </p>

                    </div>


                </div>

            </div>
            <div className="col-4">
                <div className="card p-3 h-100">
                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                        Application Timeline
                    </p>
                    <div className="d-flex justify-content-between  mt-4">
                        <p className="p-0 m-0 fontsmall mt-1">
                            First Round
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            85%
                        </p>

                    </div>
                    <div className="d-flex justify-content-between ">
                        <p className="p-0 m-0 fontsmall mt-1">
                            Technical Round
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            72%
                        </p>

                    </div>
                    <div className="d-flex justify-content-between ">
                        <p className="p-0 m-0 fontsmall mt-1">
                            Final Round
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            68%
                        </p>

                    </div>
                    <hr />

                    <div className="d-flex justify-content-between mt-2 ">
                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                            Total Average
                        </p>
                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                            24 days
                        </p>


                    </div>

                </div>

            </div>
            <div className="col-4">
                <div className="card p-3 h-100">
                    <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                      Salary Insights
                    </p>
                    <div className="d-flex justify-content-between  mt-4">
                        <p className="p-0 m-0 fontsmall mt-1">
                           Highest Package
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            ₹45L
                        </p>

                    </div>
                    <div className="d-flex justify-content-between ">
                        <p className="p-0 m-0 fontsmall mt-1">
                           Average Package
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            ₹8.5L
                        </p>

                    </div>
                    <div className="d-flex justify-content-between ">
                        <p className="p-0 m-0 fontsmall mt-1">
                           Median Package
                        </p>
                        <p className="p-0 m-0 fontsmall mt-1">
                            ₹6.8L
                        </p>

                    </div>
                    <hr />

                    <div className="d-flex justify-content-between mt-2 ">
                        <p className="p-0 m-0" style={{ fontSize: "14px" }}>
                          YoY Growth    
                        </p>
                        <p className="p-0 m-0 text-success" style={{ fontSize: "14px" }}>
                            +12%
                        </p>


                    </div>

                </div>

            </div>
        </div>





    </>
}