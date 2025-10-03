using AutoMapper;
using ComicSystem.Api.Dtos;
using ComicSystem.Api.Entities;
using ComicSystem.Api.Repositories;

namespace ComicSystem.Api.Services;

public class CustomerService : ICustomerService
{
    private readonly ICustomerRepository _repository;
    private readonly IMapper _mapper;

    public CustomerService(ICustomerRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<CustomerDto>> GetAllAsync()
    {
        var customers = await _repository.GetAllAsync();
        return _mapper.Map<IEnumerable<CustomerDto>>(customers);
    }

    public async Task<CustomerDto> RegisterAsync(CustomerCreateDto dto)
    {
        var existing = await _repository.FindByPhoneAsync(dto.PhoneNumber);
        if (existing is not null)
        {
            return _mapper.Map<CustomerDto>(existing);
        }

        var entity = _mapper.Map<Customer>(dto);
        var created = await _repository.AddAsync(entity);
        return _mapper.Map<CustomerDto>(created);
    }

    public async Task<CustomerDto?> GetByIdAsync(int id)
    {
        var customer = await _repository.GetByIdAsync(id);
        return customer is null ? null : _mapper.Map<CustomerDto>(customer);
    }
}
