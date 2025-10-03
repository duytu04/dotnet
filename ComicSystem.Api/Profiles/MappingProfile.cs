using AutoMapper;
using ComicSystem.Api.Dtos;
using ComicSystem.Api.Entities;

namespace ComicSystem.Api.Profiles;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<ComicBook, ComicBookDto>().ReverseMap();
        CreateMap<ComicBookCreateDto, ComicBook>();
        CreateMap<ComicBookUpdateDto, ComicBook>();

        CreateMap<Customer, CustomerDto>();
        CreateMap<CustomerCreateDto, Customer>();

        CreateMap<Rental, RentalDto>()
            .ForMember(dest => dest.Details, opt => opt.MapFrom(src => src.Details));

        CreateMap<RentalDetail, RentalDetailDto>()
            .ForMember(dest => dest.ComicBookTitle, opt => opt.MapFrom(src => src.ComicBook != null ? src.ComicBook.Title : string.Empty));

        CreateMap<RentalCreateDto, Rental>();
        CreateMap<RentalDetailCreateDto, RentalDetail>();
    }
}
