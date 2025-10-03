using System.Collections.Generic;

namespace ComicSystem.Api.Entities;

public class ComicBook
{
    public int ComicBookId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public decimal PricePerDay { get; set; }

    public ICollection<RentalDetail> RentalDetails { get; set; } = new List<RentalDetail>();
}
