
using Backend.Data;
using Backend.Dtos;
using Backend.Models;


namespace Backend.Repository
{
    public class EmployeeRepository : IEmployeeRepository
    {  

        private readonly Employeedbcontext _employeedbcontext;
        public EmployeeRepository(Employeedbcontext employeedbcontext)
        {   
            this._employeedbcontext = employeedbcontext;
        }


        public void CreateEmployee(Employee emp)
        {
            _employeedbcontext.employees.Add(emp);
            _employeedbcontext.SaveChanges();
        }

        public List<Employee> GetAll()
        {
            return _employeedbcontext.employees.ToList();
        }

        public Employee GetEmployeeById(int id){

            var emp =_employeedbcontext.employees.FirstOrDefault(e => e.EmployeeId == id);
            
            if(emp != null) return emp;
            
            return null;
        }
        public void UpdateEmployee(EmployeeUpdateDto dto , int id)
        {   
            var emp = _employeedbcontext.employees.Find(id);

            if(emp != null){
                emp.FullName = dto.FullName;
                emp.Department = dto.Department;
                emp.Email = dto.Email;
                emp.Salary = dto.Salary;
                emp.Date = dto.Date;
              _employeedbcontext.SaveChanges();
            }
           
        }

        public void DeleteEmployee(int id)
        {
            var emp = _employeedbcontext.employees.FirstOrDefault(s => s.EmployeeId == id);
            if(emp != null){
              _employeedbcontext.employees.Remove(emp);
            }
           
            _employeedbcontext.SaveChanges();
        }

       
    }
}