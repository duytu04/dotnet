using System;
using System.Collections.Generic;

namespace ComicSystem.Api.Dtos;

public record RentalDto(
    int RentalId,
    int CustomerId,
    DateTime RentalDate,
    DateTime? ReturnDate,
    string Status,
    IReadOnlyCollection<RentalDetailDto> Details);

public record RentalDetailDto(
    int RentalDetailId,
    int RentalId,
    int ComicBookId,
    string ComicBookTitle,
    int Quantity,
    decimal PricePerDay);

public record RentalCreateDto(
    int CustomerId,
    DateTime RentalDate,
    DateTime? ReturnDate,
    string Status,
    IReadOnlyCollection<RentalDetailCreateDto> Details);

public record RentalDetailCreateDto(
    int ComicBookId,
    int Quantity,
    decimal PricePerDay);

public record RentalReportRowDto(
    string BookName,
    DateTime RentalDate,
    DateTime? ReturnDate,
    string CustomerName,
    int Quantity);

public record RentalReportFilterDto(DateTime StartDate, DateTime EndDate);
