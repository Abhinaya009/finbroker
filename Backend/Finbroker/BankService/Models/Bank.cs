using System.ComponentModel.DataAnnotations;

namespace BankService.Models
{
    public class Bank
    {
        [Key]
        public int BankId { get; set; }

        [Required, MaxLength(150)]
        public string Name { get; set; }

        [Required, MaxLength(100)]
        public string LicenseNumber { get; set; }

        [Required, EmailAddress, MaxLength(150)]
        public string ContactEmail { get; set; }

        [Required]
        public string PasswordHash { get; set; }

        // Admin approval flag
        public bool IsActive { get; set; } = false; //only after admin approves bank can login and get its token
        public string Status { get; set; } = "Pending";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
