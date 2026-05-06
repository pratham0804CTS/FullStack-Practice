using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Backend.Models
{
    public class Employee
    {
        public int EmployeeId {get; set;}
        public string? FullName {get; set;}
        public string? Email {get; set;}
        public string? Department{get; set;}
        public int Salary {get; set;}
        public DateTime Date {get; set;} // what should be type of date , and how to handle Dates in C#
    }
}