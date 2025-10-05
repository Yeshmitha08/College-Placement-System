import { useNavigate } from "react-router-dom"
import Overview from "./overview"

export default function StudentDashboard() {
    const navigate = useNavigate()
    return <>
          
        <ul class="nav justify-content-start ">
            <li class="nav-item">
                <a class="nav-link active" aria-current="page" onClick={()=>navigate('overview')} >Overview</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="#" onClick={()=>navigate('profile')}>Profile</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" onClick={()=>navigate('jobs')}>Jobs</a>
            </li>
            <li class="nav-item">
                <a class="nav-link " onClick={()=>navigate('applications')} aria-disabled="true">Application</a>
            </li>
        </ul>


 





    </>
}