using Microsoft.EntityFrameworkCore;
using UserService.Models;

namespace UserService.Data
{
    public class UserDbContext: DbContext
    {
        public UserDbContext(DbContextOptions<UserDbContext> options)
           : base(options)
        {
        }

        // Tables
        public DbSet<User> Users { get; set; }
        public DbSet<FinancialProfile> FinancialProfiles { get; set; }
        public DbSet<KycDocument> KycDocuments { get; set; }
        public DbSet<CreditScore> CreditScores { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<FinancialProfile>()
                .Property(f => f.AnnualIncome)
                .HasPrecision(18, 2); // or 18, 0 if no decimals needed
        }

    }
}
