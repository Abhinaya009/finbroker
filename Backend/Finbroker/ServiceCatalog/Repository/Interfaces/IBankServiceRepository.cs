using ServiceCatalog.Models;

namespace ServiceCatalog.Repositories.Interfaces
{
    public interface IBankServiceRepository
    {
        Task<List<BankService>> GetAllAsync();
        Task<BankService?> GetByIdAsync(int id);
        Task<List<BankService>> GetByBankIdAsync(int bankId);
        Task AddAsync(BankService bankService);
        void Update(BankService bankService);
        void Delete(BankService bankService);
        Task SaveChangesAsync();
    }
}
