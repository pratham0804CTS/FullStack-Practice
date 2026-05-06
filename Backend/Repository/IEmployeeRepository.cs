using System;
using Backend.Dtos;
using Backend.Models;

namespace Backend.Repository
{
    public interface IEmployeeRepository
    {   
        public void CreateEmployee(Employee emp);
        public List<Employee> GetAll();

        public Employee GetEmployeeById(int id);

        public void UpdateEmployee(EmployeeUpdateDto dto, int id);

        public void DeleteEmployee(int id);
       
    }
}