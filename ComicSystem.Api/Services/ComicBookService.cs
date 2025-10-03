using AutoMapper;
using ComicSystem.Api.Dtos;
using ComicSystem.Api.Entities;
using ComicSystem.Api.Repositories;

namespace ComicSystem.Api.Services;

public class ComicBookService : IComicBookService
{
    private readonly IComicBookRepository _repository;
    private readonly IMapper _mapper;

    public ComicBookService(IComicBookRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<ComicBookDto>> GetAllAsync()
    {
        var books = await _repository.GetAllAsync();
        return _mapper.Map<IEnumerable<ComicBookDto>>(books);
    }

    public async Task<ComicBookDto?> GetByIdAsync(int id)
    {
        var book = await _repository.GetByIdAsync(id);
        return book is null ? null : _mapper.Map<ComicBookDto>(book);
    }

    public async Task<ComicBookDto> CreateAsync(ComicBookCreateDto dto)
    {
        var entity = _mapper.Map<ComicBook>(dto);
        var created = await _repository.AddAsync(entity);
        return _mapper.Map<ComicBookDto>(created);
    }

    public async Task<ComicBookDto?> UpdateAsync(int id, ComicBookUpdateDto dto)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing is null)
        {
            return null;
        }

        _mapper.Map(dto, existing);
        await _repository.UpdateAsync(existing);
        return _mapper.Map<ComicBookDto>(existing);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing is null)
        {
            return false;
        }

        await _repository.DeleteAsync(existing);
        return true;
    }
}
