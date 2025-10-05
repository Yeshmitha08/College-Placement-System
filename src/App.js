import { BrowserRouter, Route, Routes } from "react-router-dom"
// import LoginLayout from "./views/Login/LoginLayout"
// import Login from "./views/Login/Login"
// import StudentRegistration from "./views/Login/StudentRegistration"
import StudentDashboard from "./views/Students/StudentDashbaord"
import StudentLayout from "./views/Students/StudentLayout"
import Overview from "./views/Students/overview"
import Profile from "./views/Students/profile"
import Jobs from "./views/Students/jobs"
import Applications from "./views/Students/applications"
import Adminlayout from "./views/Admin/adminlayout"
import Admindashboard from "./views/Admin/admindashboard"
import Analytics from "./views/Admin/analytics"
import User from "./views/Admin/user"
// import System from "./views/Admin/system"
import Adminoverview from "./views/Admin/adminoverview"
import Loginpage from "./views/Login2/Loginpage"
import Signuppage from "./views/Login2/signuppage"
import Interviewform from "./views/Login2/interviewform"
import ChatBox from "./chatbox"
import Chatbot from "./views/Students/chatbot"
import AdminJobs from "./views/Admin/jobs"
// import ChatBox from "./components/chatbox"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Loginpage />} />
        <Route path="signup" element={<Signuppage />} />
        <Route path="interviewform" element={<Interviewform />} />
        <Route path="chatbox" element={<ChatBox />} />
        {/* <Route element={<LoginLayout />}>

          <Route path="login" index element={<Login />} />
          <Route path="create" element={<StudentRegistration />} />
 
        </Route> */}

        <Route path="student" element={<StudentLayout />}>
          {/* <Route index element={<StudentDashboard />} /> */}
          <Route index element={<Overview />} />
          <Route path="profile" element={<Profile />} />
          <Route path="jobs" element={<Jobs />} />

          <Route path="applications" element={<Applications />} />


        </Route>
        <Route path="login2" element={<Loginpage />} />
        <Route path="signup" element={<Signuppage />} />
        <Route path="interviewform" element={<Interviewform />} />
        <Route path="chatbot" element={<Chatbot />} />



        <Route path="admin" element={<Adminlayout />}>
          <Route index element={<Adminoverview />} />
          <Route path="adminoverview" element={<Adminoverview />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="user" element={<User />} />
          <Route path="adminjob" element={<AdminJobs />} />


        </Route>


      </Routes>


    </BrowserRouter>
  )
}