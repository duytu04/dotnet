using System;
using ComicSystem.Api.Dtos;
using ComicSystem.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace ComicSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RentalsController : ControllerBase
{
    private readonly IRentalService _service;

    public RentalsController(IRentalService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<RentalDto>>> GetAll()
    {
        var rentals = await _service.GetAllAsync();
        return Ok(rentals);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<RentalDto>> GetById(int id)
    {
        var rental = await _service.GetByIdAsync(id);
        if (rental is null)
        {
            return NotFound();
        }

        return Ok(rental);
    }

    [HttpPost]
    public async Task<ActionResult<RentalDto>> Create([FromBody] RentalCreateDto dto)
    {
        var created = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.RentalId }, created);
    }

    [HttpPatch("{id:int}/return")]
    public async Task<ActionResult<RentalDto>> UpdateReturn(int id, [FromBody] RentalReturnUpdate request)
    {
        var updated = await _service.UpdateReturnDateAsync(id, request.ReturnDate, request.Status);
        if (updated is null)
        {
            return NotFound();
        }

        return Ok(updated);
    }
}

public record RentalReturnUpdate(DateTime? ReturnDate, string Status);
