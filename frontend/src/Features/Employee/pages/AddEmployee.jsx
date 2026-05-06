import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddEmployee(){

    // here we are not writing custom hook , because this states belongs to this form only , i won't be used furthur...
    const navigate = useNavigate();
    const [formData,setFormData] = useState({
        // employeeId, // what to write in place of int values (ans : usually backend gives the id , so u dont post it in body,)
        fullName : "",
        email : "",
        department : "",
        salary : "", // why string initialization .,,,,,, ans  salary and date stay strings while the user is typing
        date : ""                              //                                             ✔ they become “normal” types ONLY when submitting the form
                                        //                                     ✔ this keeps inputs stable and backend happy
    });


    const [error , setError] = useState({});
    
    function handleChange(e){
        const {name , value} = e.target;
        setFormData({...formData,[name] : value}); // what is this syntax ,i have not seen this before
    }

    function handleSubmit(e){
        e.preventDefault();

        let newError = {};
        if(!formData.fullName){
            newError.fullName = "full name is required"
        }

        if(!formData.email){
            newError.email = "email is required"
        }

        if(!formData.department){
            newError.department = "department is required"
        }

        if(!formData.salary){
            newError.salary = "salary is required"
        }

        if(!formData.date){
            newError.date="date is required"
        }
        

        if(Object.keys(newError).length > 0){
            setError(newError);
            return;
        }
        //  we dont need to do this step , Convert values only for API payload, not state , we just send the typed data to backend .... for rendering no need , so we keep the formdata as string only
        // setFormData({
        //     ...formData,
        //     salary : Number(formData.salary),
        //     date  : new Date(formData.date)    // while converting to date , we always use new keyword
        // })

        
            const payload = {

            fullName : formData.fullName,
            email : formData.email,
            department : formData.department,
            salary : Number(formData.salary), // why string initialization .,,,,,, ans  salary and date stay strings while the user is typing
            date : formData.date // do not use this here  , it gives date along with time .... instead in the input tag we pass type=date , thenpass it here as sstring 
            };

            async function sendData(){
                 try {
                const response = await fetch('http://localhost:5293/api/Employee' , {
                    method : "POST",
                    headers : {
                        "Content-Type" : "application/json"
                    },
                    body : JSON.stringify(payload)
                });

                if(!response.ok){
                    throw new Error("Failed to add employee");
                }

                navigate("/");
            }
            catch(err){
                alert(err.message);
            }
            }
           
            sendData();
        // console.log(formData);
        //  console.log(payload);// this is the place we need to call a post api

        setError({});

        setFormData({
            
            fullName: "",
            email: "",
            department: "",
            salary: "",
            date: ""

        })



    }

    // name in input tag should be same as the state variable name ,

    return (
        <div>
            <h2>Add Employee</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange}/>
                {error.fullName && <p>{error.fullName}</p>}
                <input type="text" name="email" value={formData.email} onChange={handleChange}/>
                {error.email && <p>{error.email}</p>}
                <input type="text" name="department" value={formData.department} onChange={handleChange}/>
                {error.department && <p>{error.department}</p>}
                <input type="text" name="salary" value={formData.salary} onChange={handleChange}/>
                {error.salary && <p>{error.salary}</p>}
                <input type="date" name="date" value={formData.date} onChange={handleChange}/>
                {error.date && <p>{error.date}</p>}
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}


export default AddEmployee;