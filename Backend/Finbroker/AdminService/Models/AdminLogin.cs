using System.ComponentModel.DataAnnotations;

namespace AdminService.Models
{
    public class AdminLogin
    {
        [Required, EmailAddress]
        public string Email { get; set; } = null!;

        [Required]
        public string Password { get; set; } = null!;
    }
}
