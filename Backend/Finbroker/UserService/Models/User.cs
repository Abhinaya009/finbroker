using System.ComponentModel.DataAnnotations;

namespace UserService.Models
{
    public class User
    {
        [Key]
       public int UserId { get; set; }
        [Required, MaxLength(100)]
       public string FullName { get; set; }
        [Required, EmailAddress, MaxLength(100)]
       public string Email { get; set; }
        [Required, MaxLength(15)]
       public string PhoneNumber { get; set; }
        [Required]
       public string PasswordHash { get; set; }

        [Required]
       public string Gender { get; set; }
       public bool IsActive { get; set; } = true;
       public DateTime CreatedAT { get; set; }= DateTime.Now;

    }
}
