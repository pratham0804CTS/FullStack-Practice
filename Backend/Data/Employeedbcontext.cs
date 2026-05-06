using System;
using Backend.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Internal;

namespace Backend.Data
{
    public class Employeedbcontext : DbContext
    {
        public Employeedbcontext(DbContextOptions<Employeedbcontext> options) : base(options)
        {
            
        }

        public DbSet<Employee> employees {get; set;}

    }

}