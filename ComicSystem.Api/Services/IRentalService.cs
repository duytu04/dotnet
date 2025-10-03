using System;
using ComicSystem.Api.Dtos;

namespace ComicSystem.Api.Services;

public interface IRentalService
{
    Task<IEnumerable<RentalDto>> GetAllAsync();
    Task<RentalDto?> GetByIdAsync(int id);
    Task<RentalDto> CreateAsync(RentalCreateDto dto);
    Task<RentalDto?> UpdateReturnDateAsync(int id, DateTime? returnDate, string status);
    Task<IEnumerable<RentalReportRowDto>> GetReportAsync(RentalReportFilterDto filter);
}
