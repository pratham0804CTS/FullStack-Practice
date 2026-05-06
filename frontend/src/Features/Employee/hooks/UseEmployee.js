import { useEffect, useState } from "react";
import {fetchAll} from "../services/employeeService";

function useEmployee(){
    const [data,setData] = useState([]);
    const [error,setError] = useState(null); // should i keep here null or empty object ? 

    useEffect(() => {
        async function getEmployees(){
            try {

            const d = await fetchAll();
            setData(d);
            
            }
            catch(err){
                setError(err); // i did not understand error handling flow..... 
            }
        }
        getEmployees();
    } , []);

    
    
   // error handling is done in hooks .......... study more , error handling here...

    return {data , error}; /// if we were only supposed to pass only data , then also curly braces ? 
}


export default useEmployee;