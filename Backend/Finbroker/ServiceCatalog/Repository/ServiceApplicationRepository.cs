using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Data;
using ServiceCatalog.Models;
using ServiceCatalog.Repositories.Interfaces;

namespace ServiceCatalog.Repositories
{
    public class ServiceApplicationRepository : IServiceApplicationRepository
    {
        private readonly ServiceCatalogDbContext _context;

        public ServiceApplicationRepository(ServiceCatalogDbContext context)
        {
            _context = context;
        }

        public async Task<ServiceApplication?> GetByIdAsync(int id)
        {
            return await _context.ServiceApplications
                .FirstOrDefaultAsync(a => a.ApplicationId == id);
        }

        public async Task<List<ServiceApplication>> GetByUserIdAsync(int userId)
        {
            return await _context.ServiceApplications
                .Where(a => a.UserId == userId)
                .ToListAsync();
        }

        public async Task<List<ServiceApplication>> GetByBankIdAsync(int bankId)
        {
            return await _context.ServiceApplications
                .Where(a => a.BankId == bankId)
                .ToListAsync();
        }

        public async Task AddAsync(ServiceApplication application)
        {
            await _context.ServiceApplications.AddAsync(application);
        }
        public void Update(ServiceApplication application)
        {
            _context.ServiceApplications.Update(application);
        }
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
