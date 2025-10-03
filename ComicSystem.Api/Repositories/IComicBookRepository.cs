using ComicSystem.Api.Entities;

namespace ComicSystem.Api.Repositories;

public interface IComicBookRepository
{
    Task<IEnumerable<ComicBook>> GetAllAsync();
    Task<ComicBook?> GetByIdAsync(int id);
    Task<ComicBook> AddAsync(ComicBook comicBook);
    Task UpdateAsync(ComicBook comicBook);
    Task DeleteAsync(ComicBook comicBook);
}
