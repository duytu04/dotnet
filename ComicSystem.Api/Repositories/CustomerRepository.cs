using ComicSystem.Api.Data;
using ComicSystem.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace ComicSystem.Api.Repositories;

public class CustomerRepository : ICustomerRepository
{
    private readonly ComicSystemContext _context;

    public CustomerRepository(ComicSystemContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Customer>> GetAllAsync()
        => await _context.Customers.AsNoTracking().OrderBy(c => c.FullName).ToListAsync();

    public async Task<Customer?> FindByPhoneAsync(string phoneNumber)
        => await _context.Customers.FirstOrDefaultAsync(c => c.PhoneNumber == phoneNumber);

    public async Task<Customer?> GetByIdAsync(int id)
        => await _context.Customers.FindAsync(id);

    public async Task<Customer> AddAsync(Customer customer)
    {
        _context.Customers.Add(customer);
        await _context.SaveChangesAsync();
        return customer;
    }
}
