using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Backend.Dtos;
using Backend.Models;

namespace Backend.Services
{
    public interface IEmployeeService
    {
        public void CreateEmployee(Employee emp);
        public List<Employee> GetAll();

        public Employee GetEmployeeById(int id);

        public void UpdateEmployee(EmployeeUpdateDto dto,int id);

        public void DeleteEmployee(int id);
    }
}