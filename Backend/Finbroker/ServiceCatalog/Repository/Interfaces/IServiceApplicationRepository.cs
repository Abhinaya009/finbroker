using ServiceCatalog.Models;

namespace ServiceCatalog.Repositories.Interfaces
{
    public interface IServiceApplicationRepository
    {
        Task<ServiceApplication?> GetByIdAsync(int id);
        Task<List<ServiceApplication>> GetByUserIdAsync(int userId);
        Task<List<ServiceApplication>> GetByBankIdAsync(int bankId);
        Task AddAsync(ServiceApplication application);
        void Update(ServiceApplication application);
        Task SaveChangesAsync();
    }
}
