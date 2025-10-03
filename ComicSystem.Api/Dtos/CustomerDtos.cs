using System;

namespace ComicSystem.Api.Dtos;

public record CustomerDto(int CustomerId, string FullName, string PhoneNumber, DateTime RegistrationDate);

public record CustomerCreateDto(string FullName, string PhoneNumber, DateTime RegistrationDate, string Password);

public record CustomerLoginDto(string PhoneNumber, string Password);
