using BankService.Models;

namespace BankService.Repositories.Interfaces
{
    public interface IBankRepository
    {
        Task<Bank?> GetByIdAsync(int bankId);
        Task<Bank?> GetByEmailAsync(string email);

        Task AddAsync(Bank bank);
        void Update(Bank bank);
        Task<List<Bank>> GetAllAsync();
        Task<bool> SaveChangesAsync();
    }
}
