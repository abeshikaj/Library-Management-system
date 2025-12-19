using Microsoft.EntityFrameworkCore;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Data
{
    public class LibraryDbContext : DbContext
    {
        public LibraryDbContext(DbContextOptions<LibraryDbContext> options) : base(options)
        {
        }

        public DbSet<Book> Books { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure indexes for better search performance
            modelBuilder.Entity<Book>()
                .HasIndex(b => b.Author)
                .HasDatabaseName("IX_Books_Author");

            modelBuilder.Entity<Book>()
                .HasIndex(b => b.PublishYear)
                .HasDatabaseName("IX_Books_PublishYear");

            modelBuilder.Entity<Book>()
                .HasIndex(b => b.Name)
                .HasDatabaseName("IX_Books_Name");

            // Set default values
            modelBuilder.Entity<Book>()
                .Property(b => b.CreatedAt)
                .HasDefaultValueSql("GETDATE()");

            modelBuilder.Entity<Book>()
                .Property(b => b.UpdatedAt)
                .HasDefaultValueSql("GETDATE()");
        }
    }
}
