using System;
using System.Collections.Generic;

namespace ComicSystem.Api.Entities;

public class Rental
{
    public int RentalId { get; set; }
    public int CustomerId { get; set; }
    public DateTime RentalDate { get; set; }
    public DateTime? ReturnDate { get; set; }
    public string Status { get; set; } = "Pending";

    public Customer? Customer { get; set; }
    public ICollection<RentalDetail> Details { get; set; } = new List<RentalDetail>();
}
