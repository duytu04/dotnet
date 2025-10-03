using ComicSystem.Api.Dtos;
using ComicSystem.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace ComicSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly ICustomerService _service;

    public CustomersController(ICustomerService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CustomerDto>>> GetAll()
    {
        var customers = await _service.GetAllAsync();
        return Ok(customers);
    }

    [HttpPost("register")]
    public async Task<ActionResult<CustomerDto>> Register([FromBody] CustomerCreateDto dto)
    {
        var customer = await _service.RegisterAsync(dto);
        return Ok(customer);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<CustomerDto>> GetById(int id)
    {
        var customer = await _service.GetByIdAsync(id);
        if (customer is null)
        {
            return NotFound();
        }

        return Ok(customer);
    }
}
