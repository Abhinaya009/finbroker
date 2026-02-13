using System.ComponentModel.DataAnnotations;

namespace BankService.Models
{
    public class BankChangePasswordRequest
    {
        [Required]
        public string CurrentPassword { get; set; } = null!;

        [Required, MinLength(6)]
        public string NewPassword { get; set; } = null!;
    }
}
