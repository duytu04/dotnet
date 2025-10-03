namespace ComicSystem.Api.Dtos;

public record ComicBookDto(int ComicBookId, string Title, string Author, decimal PricePerDay);

public record ComicBookCreateDto(string Title, string Author, decimal PricePerDay);

public record ComicBookUpdateDto(string Title, string Author, decimal PricePerDay);
