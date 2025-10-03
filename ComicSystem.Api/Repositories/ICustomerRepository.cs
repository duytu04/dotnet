using ComicSystem.Api.Entities;

namespace ComicSystem.Api.Repositories;

public interface ICustomerRepository
{
    Task<IEnumerable<Customer>> GetAllAsync();
    Task<Customer?> FindByPhoneAsync(string phoneNumber);
    Task<Customer?> GetByIdAsync(int id);
    Task<Customer> AddAsync(Customer customer);
}
