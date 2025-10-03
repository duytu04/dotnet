using AutoMapper;
using ComicSystem.Api.Dtos;
using ComicSystem.Api.Entities;
using ComicSystem.Api.Repositories;

namespace ComicSystem.Api.Services;

public class RentalService : IRentalService
{
    private readonly IRentalRepository _rentalRepository;
    private readonly IComicBookRepository _comicBookRepository;
    private readonly ICustomerRepository _customerRepository;
    private readonly IMapper _mapper;

    public RentalService(
        IRentalRepository rentalRepository,
        IComicBookRepository comicBookRepository,
        ICustomerRepository customerRepository,
        IMapper mapper)
    {
        _rentalRepository = rentalRepository;
        _comicBookRepository = comicBookRepository;
        _customerRepository = customerRepository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<RentalDto>> GetAllAsync()
    {
        var rentals = await _rentalRepository.GetAllAsync();
        return _mapper.Map<IEnumerable<RentalDto>>(rentals);
    }

    public async Task<RentalDto?> GetByIdAsync(int id)
    {
        var rental = await _rentalRepository.GetByIdAsync(id);
        return rental is null ? null : _mapper.Map<RentalDto>(rental);
    }

    public async Task<RentalDto> CreateAsync(RentalCreateDto dto)
    {
        var customer = await _customerRepository.GetByIdAsync(dto.CustomerId);
        if (customer is null)
        {
            throw new InvalidOperationException($"Customer {dto.CustomerId} not found");
        }

        foreach (var detail in dto.Details)
        {
            var book = await _comicBookRepository.GetByIdAsync(detail.ComicBookId);
            if (book is null)
            {
                throw new InvalidOperationException($"Comic book {detail.ComicBookId} not found");
            }
        }

        var rental = _mapper.Map<Rental>(dto);
        var created = await _rentalRepository.AddAsync(rental);
        return _mapper.Map<RentalDto>(created);
    }

    public async Task<RentalDto?> UpdateReturnDateAsync(int id, DateTime? returnDate, string status)
    {
        var rental = await _rentalRepository.GetByIdAsync(id);
        if (rental is null)
        {
            return null;
        }

        rental.ReturnDate = returnDate;
        rental.Status = status;
        await _rentalRepository.UpdateAsync(rental);
        return _mapper.Map<RentalDto>(rental);
    }

    public async Task<IEnumerable<RentalReportRowDto>> GetReportAsync(RentalReportFilterDto filter)
    {
        return await _rentalRepository.GetReportAsync(filter.StartDate, filter.EndDate);
    }
}
