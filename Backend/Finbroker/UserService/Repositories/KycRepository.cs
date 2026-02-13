using UserService.Data;
using UserService.Models;
using UserService.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;
namespace UserService.Repositories
{
    public class KycRepository : IKycRepository
    {
        private readonly UserDbContext _context;

        public KycRepository(UserDbContext context)
        {
            _context = context;
        }

        public async Task<KycDocument?> GetByUserIdAsync(int userId)
        {
            return await _context.KycDocuments
                .FirstOrDefaultAsync(k => k.UserId == userId);
        }

        public async Task<List<KycDocument>> GetAllAsync()
        {
            return await _context.KycDocuments.ToListAsync();
        }

        public async Task AddAsync(KycDocument document)
        {
            await _context.KycDocuments.AddAsync(document);
        }

        public void Update(KycDocument document)
        {
            _context.KycDocuments.Update(document);
        }

        public async Task<bool> SaveChangesAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
    }

}
