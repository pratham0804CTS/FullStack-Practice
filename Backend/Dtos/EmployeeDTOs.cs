using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace Backend.Dtos
{
    public class EmployeeUpdateDto
    {
        public string? FullName{get; set;}
        public string? Email {get; set;}
        public string? Department  {get; set;}
        public int Salary {get; set;}
        public DateTime Date {get; set;}
    
    }


    public class EmployeeCreateDto
    {
        
    }
}