import EmployeeTable from "../components/EmployeeTable";
import useEmployee from "../hooks/UseEmployee"
import { useNavigate } from "react-router-dom";
function EmployeeList(){

    const {data , error} = useEmployee();
    const navigate = useNavigate();
    
    function handleNavigate(){
        navigate("/employees/add")
    }
//  const employees = [
//   {
//     employeeId: 1,
//     fullName: "Prathamesh Jangle",
//     email: "prathameshjangle425@gmail.com",
//     department: "Information Technology",
//     designation: "Intern",
//     salary: 15000,
//     dateOfJoining: "2024-01-15"
//   },
//   {
//     employeeId: 2,
//     fullName: "Amit Sharma",
//     email: "amit.sharma@example.com",
//     department: "Human Resources",
//     designation: "HR Executive",
//     salary: 35000,
//     dateOfJoining: "2023-08-10"
//   },
//   {
//     employeeId: 3,
//     fullName: "Sneha Patil",
//     email: "sneha.patil@example.com",
//     department: "Finance",
//     designation: "Accountant",
//     salary: 42000,
//     dateOfJoining: "2022-11-05"
//   }
// ];

    if(error) return <p>{error.message}</p>

    return (

        <div>
            <h3>Employee Management</h3>
            <EmployeeTable employees = {data}/>
            <button onClick={handleNavigate}>Add Employee</button>
        </div>
    )
}

export default EmployeeList;