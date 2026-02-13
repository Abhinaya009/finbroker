using UserService.Models;
namespace UserService.Repositories.Interfaces
{
    public interface IKycRepository
    {
        Task<KycDocument?> GetByUserIdAsync(int userId);
        Task<List<KycDocument>> GetAllAsync();
        Task AddAsync(KycDocument document);
        void Update(KycDocument document);
        Task<bool> SaveChangesAsync();
    }
}

