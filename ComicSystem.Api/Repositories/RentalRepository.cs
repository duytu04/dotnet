using ComicSystem.Api.Data;
using ComicSystem.Api.Dtos;
using ComicSystem.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace ComicSystem.Api.Repositories;

public class RentalRepository : IRentalRepository
{
    private readonly ComicSystemContext _context;

    public RentalRepository(ComicSystemContext context)
    {
        _context = context;
    }

    public async Task<Rental?> GetByIdAsync(int id)
        => await _context.Rentals
            .Include(r => r.Customer)
            .Include(r => r.Details)
                .ThenInclude(d => d.ComicBook)
            .FirstOrDefaultAsync(r => r.RentalId == id);

    public async Task<IEnumerable<Rental>> GetAllAsync()
        => await _context.Rentals
            .Include(r => r.Customer)
            .Include(r => r.Details)
                .ThenInclude(d => d.ComicBook)
            .OrderByDescending(r => r.RentalDate)
            .ToListAsync();

    public async Task<Rental> AddAsync(Rental rental)
    {
        _context.Rentals.Add(rental);
        await _context.SaveChangesAsync();
        return rental;
    }

    public async Task UpdateAsync(Rental rental)
    {
        _context.Rentals.Update(rental);
        await _context.SaveChangesAsync();
    }

    public async Task<IEnumerable<RentalReportRowDto>> GetReportAsync(DateTime startDate, DateTime endDate)
    {
        return await _context.RentalDetails
            .AsNoTracking()
            .Include(detail => detail.ComicBook)
            .Include(detail => detail.Rental)
                .ThenInclude(rental => rental!.Customer)
            .Where(detail => detail.Rental != null &&
                             detail.Rental.RentalDate.Date >= startDate.Date &&
                             detail.Rental.RentalDate.Date <= endDate.Date)
            .Select(detail => new RentalReportRowDto(
                detail.ComicBook != null ? detail.ComicBook.Title : string.Empty,
                detail.Rental!.RentalDate,
                detail.Rental!.ReturnDate,
                detail.Rental.Customer != null ? detail.Rental.Customer.FullName : string.Empty,
                detail.Quantity))
            .ToListAsync();
    }
}
