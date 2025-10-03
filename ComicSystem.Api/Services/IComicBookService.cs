using ComicSystem.Api.Dtos;

namespace ComicSystem.Api.Services;

public interface IComicBookService
{
    Task<IEnumerable<ComicBookDto>> GetAllAsync();
    Task<ComicBookDto?> GetByIdAsync(int id);
    Task<ComicBookDto> CreateAsync(ComicBookCreateDto dto);
    Task<ComicBookDto?> UpdateAsync(int id, ComicBookUpdateDto dto);
    Task<bool> DeleteAsync(int id);
}
