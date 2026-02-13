using UserService.Models;

namespace UserService.Repositories.Interfaces
{
    public interface IFinancialProfileRepository
    {
        Task<FinancialProfile?> GetByUserIdAsync(int userId);
        Task AddAsync(FinancialProfile profile);
        void Update(FinancialProfile profile);
        Task<bool> SaveChangesAsync();
    }
}
