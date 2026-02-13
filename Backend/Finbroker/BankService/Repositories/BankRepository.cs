using BankService.Data;
using BankService.Models;
using BankService.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BankService.Repositories
{
    public class BankRepository : IBankRepository
    {
        private readonly BankDbContext _context;

        public BankRepository(BankDbContext context)
        {
            _context = context;
        }

        public async Task<Bank?> GetByIdAsync(int bankId)
        {
            return await _context.Banks.FindAsync(bankId);
        }

        public async Task<Bank?> GetByEmailAsync(string email)
        {
            return await _context.Banks
                .FirstOrDefaultAsync(b => b.ContactEmail == email);
        }

        public async Task AddAsync(Bank bank)
        {
            await _context.Banks.AddAsync(bank);
        }

        public void Update(Bank bank)
        {
            _context.Banks.Update(bank);
        }
        public async Task<List<Bank>> GetAllAsync()
        {
            return await _context.Banks.ToListAsync();
        }
        public async Task<bool> SaveChangesAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
