using System;
using ComicSystem.Api.Dtos;
using ComicSystem.Api.Entities;

namespace ComicSystem.Api.Repositories;

public interface IRentalRepository
{
    Task<Rental?> GetByIdAsync(int id);
    Task<Rental> AddAsync(Rental rental);
    Task<IEnumerable<Rental>> GetAllAsync();
    Task UpdateAsync(Rental rental);
    Task<IEnumerable<RentalReportRowDto>> GetReportAsync(DateTime startDate, DateTime endDate);
}
