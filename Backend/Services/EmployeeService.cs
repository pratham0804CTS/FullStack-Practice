using System;
using Backend.Dtos;
using Backend.Models;
using Backend.Repository;


namespace Backend.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _employeeRepository;
        public EmployeeService(IEmployeeRepository employeeRepository)
        {
            this._employeeRepository = employeeRepository;
        }
        public void CreateEmployee(Employee emp)
        {
            _employeeRepository.CreateEmployee(emp);
        }
        public List<Employee> GetAll()
        {
            return _employeeRepository.GetAll();
        }

        public Employee GetEmployeeById(int id)
        {
            var emp = _employeeRepository.GetEmployeeById(id);
            return emp;
        }

        public void UpdateEmployee(EmployeeUpdateDto dto , int id)
        {
            _employeeRepository.UpdateEmployee(dto,id);
        }

        public void DeleteEmployee(int id)
        {
            _employeeRepository.DeleteEmployee(id);
        }
    }
}