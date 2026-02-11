using UserService.Models;

namespace UserService.Repositories.Interfaces
{
    public interface IUserRepository
    {
        Task<User?> GetByEmailAsync(string email);
        Task<User?> GetByIdAsync(int id);
        Task AddUserAsync(User user);
        void UpdateUser(User user);
        Task<List<User>> GetAllAsync();

        Task<bool> SaveChangesAsync();
    }
}
