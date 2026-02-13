using Microsoft.EntityFrameworkCore;
using BankService.Models;

namespace BankService.Data
{
    public class BankDbContext : DbContext
    {
        public BankDbContext(DbContextOptions<BankDbContext> options)
            : base(options)
        {
        }

        // Tables
        public DbSet<Bank> Banks { get; set; }
    }
}
