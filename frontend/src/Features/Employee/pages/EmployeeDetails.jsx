import { useParams } from "react-router-dom";
import { getEmployeesById } from "../services/employeeService";
import { useEffect, useState } from "react";
function EmployeeDetails(){

    const params = useParams();
    const [empdata,setempData] = useState(null);
    const [error,setError] = useState(null);

    console.log("ID from URL:", params.id); // checking whether id is getting passed properly from url : it is passing 
    
    useEffect(() => {
        async function getbyid(){
            try{
                const empdetails = await getEmployeesById(params.id);
                setempData(empdetails); // do i need to use here functional update form  ?
            }
            catch(error){
                setError(error);
            }
        }

        getbyid();

    },[params.id]) // i am doing this here , but is it required to pass id , as when we pass new id in url i always reload , so useEffect will definitely get called on mounting ,,,,, ans : there might be chances
    // chances that we want to keep components mounted , but change the id in url ,,,, so it is necessary , though reload , we can restrict that reload using somoe property.

    if(error) return <p>{error.message}</p> // .message likhte ja yaha ,,,
    return (
        <div>
            <h3>Details of Employee with id : {params.id}</h3>
             {empdata && <>
             <p>{empdata.fullName}</p>
             <p>{empdata.email}</p>
             <p>{empdata.department}</p>
             <p>{empdata.salary}</p>
             <p>{empdata.date}</p>
             </>
             }
        </div>
    )

    // I am confused , what properties will empdata will get , i just opened models from backend and wrote the field names... ans: always look the json data ,write fields according to it not c# models 
}

export default EmployeeDetails;