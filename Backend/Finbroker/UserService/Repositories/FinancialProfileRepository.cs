using Microsoft.EntityFrameworkCore;
using UserService.Data;
using UserService.Models;
using UserService.Repositories.Interfaces;

namespace UserService.Repositories
{
    public class FinancialProfileRepository : IFinancialProfileRepository
    {
        private readonly UserDbContext _context;

        public FinancialProfileRepository(UserDbContext context)
        {
            _context = context;
        }

        public async Task<FinancialProfile?> GetByUserIdAsync(int userId)
        {
            return await _context.FinancialProfiles
                .FirstOrDefaultAsync(f => f.UserId == userId);
        }

        public async Task AddAsync(FinancialProfile profile)
        {
            await _context.FinancialProfiles.AddAsync(profile);
        }

        public void Update(FinancialProfile profile)
        {
            _context.FinancialProfiles.Update(profile);
        }

        public async Task<bool> SaveChangesAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
