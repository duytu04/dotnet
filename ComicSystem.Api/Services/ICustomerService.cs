using ComicSystem.Api.Dtos;

namespace ComicSystem.Api.Services;

public interface ICustomerService
{
    Task<IEnumerable<CustomerDto>> GetAllAsync();
    Task<CustomerDto> RegisterAsync(CustomerCreateDto dto);
    Task<CustomerDto?> GetByIdAsync(int id);
}
