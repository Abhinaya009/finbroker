using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Data;
using ServiceCatalog.Models;
using ServiceCatalog.Repositories.Interfaces;

namespace ServiceCatalog.Repositories
{
    public class BankServiceRepository : IBankServiceRepository
    {
        private readonly ServiceCatalogDbContext _context;

        public BankServiceRepository(ServiceCatalogDbContext context)
        {
            _context = context;
        }

        public async Task<List<BankService>> GetAllAsync()
        {
            return await _context.BankServices.ToListAsync();
        }

        public async Task<BankService?> GetByIdAsync(int id)
        {
            return await _context.BankServices
                .FirstOrDefaultAsync(bs => bs.BankServiceId == id);
        }

        public async Task<List<BankService>> GetByBankIdAsync(int bankId)
        {
            return await _context.BankServices
                .Where(bs => bs.BankId == bankId)
                .ToListAsync();
        }

        public async Task AddAsync(BankService bankService)
        {
            await _context.BankServices.AddAsync(bankService);
        }

        public void Update(BankService bankService)
        {
            _context.BankServices.Update(bankService);
        }

        public void Delete(BankService bankService)
        {
            _context.BankServices.Remove(bankService);
        }

        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
