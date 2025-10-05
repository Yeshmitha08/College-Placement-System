import { useNavigate } from "react-router-dom"


export default function Admindashboard() {
    const navigate = useNavigate()
    return <>
       
        <ul class="nav justify-content-start ">
            <li class="nav-item">
                <a class="nav-link active" aria-current="page" onClick={()=>navigate('adminoverview')} >Overview</a>
            </li>
            <li class="nav-item">
                <a class="nav-link"  onClick={()=>navigate('analytics')}>Analytics</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" onClick={()=>navigate('user')}>Users </a>
            </li>
            
        </ul>








    </>
}