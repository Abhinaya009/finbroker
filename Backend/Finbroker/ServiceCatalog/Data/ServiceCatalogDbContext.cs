using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Models;

namespace ServiceCatalog.Data
{
    public class ServiceCatalogDbContext : DbContext
    {
        public ServiceCatalogDbContext(DbContextOptions<ServiceCatalogDbContext> options)
            : base(options)
        {
        }

        public DbSet<ServiceCategory> ServiceCategories { get; set; }
        public DbSet<ServiceType> ServiceTypes { get; set; }
        public DbSet<BankService> BankServices { get; set; }
        public DbSet<ServiceApplication> ServiceApplications { get; set; }
    }
}
