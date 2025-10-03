using ComicSystem.Api.Dtos;
using ComicSystem.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace ComicSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReportsController : ControllerBase
{
    private readonly IRentalService _rentalService;

    public ReportsController(IRentalService rentalService)
    {
        _rentalService = rentalService;
    }

    [HttpPost("rentals")]
    public async Task<ActionResult<IEnumerable<RentalReportRowDto>>> GetRentalReport([FromBody] RentalReportFilterDto filter)
    {
        if (filter.EndDate < filter.StartDate)
        {
            return BadRequest("End date must be after start date.");
        }

        var report = await _rentalService.GetReportAsync(filter);
        return Ok(report);
    }
}
