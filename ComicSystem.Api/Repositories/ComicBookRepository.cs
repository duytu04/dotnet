using ComicSystem.Api.Data;
using ComicSystem.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace ComicSystem.Api.Repositories;

public class ComicBookRepository : IComicBookRepository
{
    private readonly ComicSystemContext _context;

    public ComicBookRepository(ComicSystemContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<ComicBook>> GetAllAsync()
        => await _context.ComicBooks.AsNoTracking().OrderBy(b => b.Title).ToListAsync();

    public async Task<ComicBook?> GetByIdAsync(int id)
        => await _context.ComicBooks.FindAsync(id);

    public async Task<ComicBook> AddAsync(ComicBook comicBook)
    {
        _context.ComicBooks.Add(comicBook);
        await _context.SaveChangesAsync();
        return comicBook;
    }

    public async Task UpdateAsync(ComicBook comicBook)
    {
        _context.ComicBooks.Update(comicBook);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(ComicBook comicBook)
    {
        _context.ComicBooks.Remove(comicBook);
        await _context.SaveChangesAsync();
    }
}
