using Microsoft.EntityFrameworkCore;
using ComplaintService.Models;

namespace ComplaintService.Data
{
    public class ComplaintDbContext : DbContext
    {
        public ComplaintDbContext(DbContextOptions<ComplaintDbContext> options)
            : base(options)
        {
        }

        public DbSet<Complaint> Complaints { get; set; }
    }
}
