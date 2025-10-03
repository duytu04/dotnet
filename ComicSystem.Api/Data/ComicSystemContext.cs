using ComicSystem.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace ComicSystem.Api.Data;

public class ComicSystemContext : DbContext
{
    public ComicSystemContext(DbContextOptions<ComicSystemContext> options) : base(options)
    {
    }

    public DbSet<ComicBook> ComicBooks => Set<ComicBook>();
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Rental> Rentals => Set<Rental>();
    public DbSet<RentalDetail> RentalDetails => Set<RentalDetail>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<ComicBook>(entity =>
        {
            entity.Property(e => e.Title).HasMaxLength(255).IsRequired();
            entity.Property(e => e.Author).HasMaxLength(255);
            entity.Property(e => e.PricePerDay).HasColumnType("decimal(10,2)");
        });

        modelBuilder.Entity<Customer>(entity =>
        {
            entity.Property(e => e.FullName).HasMaxLength(255).IsRequired();
            entity.Property(e => e.PhoneNumber).HasMaxLength(15);
            entity.Property(e => e.PasswordHash).HasMaxLength(512);
        });

        modelBuilder.Entity<Rental>(entity =>
        {
            entity.Property(e => e.Status).HasMaxLength(50);
            entity.HasOne(e => e.Customer)
                  .WithMany(c => c.Rentals)
                  .HasForeignKey(e => e.CustomerId);
        });

        modelBuilder.Entity<RentalDetail>(entity =>
        {
            entity.Property(e => e.PricePerDay).HasColumnType("decimal(10,2)");
            entity.HasOne(d => d.Rental)
                  .WithMany(r => r.Details)
                  .HasForeignKey(d => d.RentalId);

            entity.HasOne(d => d.ComicBook)
                  .WithMany(b => b.RentalDetails)
                  .HasForeignKey(d => d.ComicBookId);
        });
    }
}
