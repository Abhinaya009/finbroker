using System.ComponentModel.DataAnnotations;

namespace UserService.Models
{
    public class UserChangePasswordRequest
    {
        [Required]
        public string CurrentPassword { get; set; } = null!;

        [Required, MinLength(6)]
        public string NewPassword { get; set; } = null!;
    }
}
