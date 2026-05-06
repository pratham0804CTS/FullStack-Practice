
using Backend.Dtos;
using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmployeeController : ControllerBase
    {
        private readonly IEmployeeService _employeeService;
        public EmployeeController(IEmployeeService employeeService)
        {
            this._employeeService = employeeService;
        }

        [HttpPost]
        public IActionResult Create(Employee emp)
        {   
            _employeeService.CreateEmployee(emp);
            return Ok("Employee Created");
        }


        [HttpGet]
        public ActionResult<List<Employee>> GetAll()
        {
           var liemp = _employeeService.GetAll();
            return Ok(liemp);
        }

        [HttpGet]
        [Route("{id:int}")] // here i should not put leading slash , as it will ignore the controller level route
        public ActionResult<Employee> GetById(int id) // when i pass it in route , do i have to write as fnction argument also ? ans is yes, only then asp would know , where to put this value coming from url otherwise it would give error , for more clarity we use [FromRoute] [FromBody]
        {
            Console.WriteLine($"this is id from controller{id}");  // i am getting id 
            var emp = _employeeService.GetEmployeeById(id);
            return Ok(emp);
        }


        [HttpPut("{id}")]
        // [Route("{id}")]   // for get and put , always write route in http lable itself , i dont know why
        public IActionResult Update([FromRoute] int id,[FromBody] EmployeeUpdateDto dto)
        {
            _employeeService.UpdateEmployee(dto,id);
            return Ok("Employee details Updated");
        }

        [HttpDelete]
        public IActionResult Delete(int id)
        {
            _employeeService.DeleteEmployee(id);
            return Ok("Employee Deleted");
        }



    }
}