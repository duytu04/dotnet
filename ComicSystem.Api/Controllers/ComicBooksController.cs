using ComicSystem.Api.Dtos;
using ComicSystem.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace ComicSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ComicBooksController : ControllerBase
{
    private readonly IComicBookService _service;

    public ComicBooksController(IComicBookService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ComicBookDto>>> GetAll()
    {
        var books = await _service.GetAllAsync();
        return Ok(books);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ComicBookDto>> GetById(int id)
    {
        var book = await _service.GetByIdAsync(id);
        if (book is null)
        {
            return NotFound();
        }

        return Ok(book);
    }

    [HttpPost]
    public async Task<ActionResult<ComicBookDto>> Create([FromBody] ComicBookCreateDto dto)
    {
        var created = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.ComicBookId }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ComicBookDto>> Update(int id, [FromBody] ComicBookUpdateDto dto)
    {
        var updated = await _service.UpdateAsync(id, dto);
        if (updated is null)
        {
            return NotFound();
        }

        return Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}
