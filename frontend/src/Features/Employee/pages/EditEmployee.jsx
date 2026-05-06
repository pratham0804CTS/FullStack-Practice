import {  useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditEmployee(){
    const {id} = useParams();
    const navigate = useNavigate();
    const [formData,setFormData] = useState({   
      fullName: "",
      email: "",
      department: "",
      salary: "",
      date: ""
    });
    
    const [error,setError] = useState({}); // in form validation , we always give empty object to it 
    const [apiError, setApiError] = useState(null); /// i dont kknow why another error state

   useEffect(() => {

      async function fetchEmployee(){
        try{
         const response = await fetch(`http://localhost:5293/api/Employee/${id}`);

         if(!response.ok){
            throw new Error("employee not found");
         }

        const result = await response.json();
        //  setFormData(result); 
//         Problems:

// salary becomes a number → input expects string
// date becomes ISO datetime → <input type="date"> breaks
// Extra fields like employeeId pollute state


// ✅ Correct way — map backend data to form shape
// Inside useEffect, replace setFormData(result) with:

         setFormData({
            fullName : result.fullName || "",
            email: result.email || "",
            department : result.department || "",
            salary : result.salary?.toString() || "",  // “If result.salary exists, convert it to string. If it does not exist, don’t crash — just return undefined.”
            date : result.date ? result.date.split("T")[0] : "" // did not understand this statment , also what is ? here 
         })

        }
        catch(error){
            setApiError(error);
        }
      }


      fetchEmployee();
   } , [id]) // if i put form data here , i am not able to edit the values , as it will call useEffect again and will refill the value from db ,,,,,, we should put id there 

//    User types → setFormData
// formData changes
// useEffect runs again
// Data refetched from DB
// User input overwritten
    function handleChange(e){
        const{name , value} = e.target;

        setFormData({
            ...formData , [name] : value
        });
    }

    function handleSubmit(e){
        e.preventDefault();
        
        const newError = {};
        if(!formData.fullName){
            newError.fullName = "name required";
        }
        if(!formData.email){
            newError.email = "email required";
        }
        if(!formData.department){
            newError.department = "department required";
        }
        if(!formData.salary){
            newError.salary = "salary required";
        }
        if(!formData.date){
            newError.date = "date required";
        }

        if(Object.keys(newError).length > 0){
            setError(newError);
            return;
        }
        

        // dont write the data u want to send in body , create the payload outside , and then put it 

        const payload = {
                    fullName : formData.fullName,
                    email: formData.email,
                    department : formData.department,
                    salary : Number(formData.salary),
                    date : formData.date 
        }

        
        // the mistake i did here is using hook inside funtion , useEffect depends on compnent lifecycle , not some submit button 
        // just write a normal async function and call it ,,,,, 
        // useEffect(() => {
          async function editemployee(){
            try{
                const response = await fetch(`http://localhost:5293/api/Employee/${id}` , {
                method : "PUT",
                headers : {"Content-Type": "application/json"},
                body : JSON.stringify(payload)
            });


              if(!response.ok){
                throw new Error("update unsuccessfull");
              }

            //   alert("record updated");
            navigate("/");

            }
            catch(error){
                setApiError(error);
            }


          }


          editemployee();
          
          

        // } , []);

        
        setError({})
        // setFormData({   // not required as we move to next page
        //     fullName: "",
        //     email: "",
        //     department: "",
        //     salary: "",
        //     date: ""
        // });

        
    }

   if (apiError) return <p>{apiError.message || apiError}</p>;


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="fullname" name="fullName" value={formData.fullName} onChange={handleChange}/>
                 {error.fullName && <p>{error.fullName}</p>}
                <input type="email" placeholder="email" name="email" value={formData.email} onChange={handleChange}/>
                {error.email && <p>{error.email}</p>}
                <input type="text" placeholder="department" name="department" value={formData.department} onChange={handleChange}/>
                {error.department && <p>{error.department}</p>}
                <input type="text" placeholder="salary" name="salary" value={formData.salary} onChange={handleChange}/>
                {error.salary && <p>{error.salary}</p>}
                <input type="date" placeholder="date" name="date" value={formData.date} onChange={handleChange}/>
                {error.date && <p>{error.date}</p>}

                <button type="submit">submit</button>
            </form>
        </div>
    )
}

export default EditEmployee;