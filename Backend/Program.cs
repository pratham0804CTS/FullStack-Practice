using Backend.Data;
using Backend.Repository;
using Backend.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddControllers();
builder.Services.AddDbContext<Employeedbcontext>(options => 
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnectionString"))
);

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", (policy) =>
    {
        policy.WithOrigins(
            "http://localhost:3000" ,
            "http://localhost:5173").AllowAnyHeader()
                                   .AllowAnyMethod();
    });
});
builder.Services.AddTransient<IEmployeeRepository,EmployeeRepository>();
builder.Services.AddTransient<IEmployeeService,EmployeeService>();
builder.Services.AddSwaggerGen();


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

// If CORS or authentication is placed after MapControllers(), the request will already be routed and processed, causing CORS failures or skipped authentication.
app.UseCors("ReactPolicy");
app.UseHttpsRedirection();
app.MapControllers();


app.Run();

